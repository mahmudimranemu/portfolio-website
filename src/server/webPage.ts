import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'

// Server-only. Reads a public web page a visitor shared in Ask Emu, so the assistant can talk about
// their actual business. Only public http(s) pages: private, local and cloud-metadata addresses are
// refused, redirects are re-checked, and the download is capped in size and time.

const MAX_BYTES = 1_000_000
const MAX_TEXT = 3500
const MAX_REDIRECTS = 3
const CACHE_MS = 60 * 60 * 1000

export type PageResult = { ok: true; url: string; text: string } | { ok: false; error: string }

const cache = new Map<string, { at: number; result: PageResult }>()

function privateV4(ip: string): boolean {
  const [a, b] = ip.split('.').map(Number)
  return (
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) || // carrier-grade NAT
    (a === 169 && b === 254) || // link-local, cloud metadata
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0) ||
    (a === 198 && (b === 18 || b === 19))
  )
}

function privateAddress(ip: string): boolean {
  if (isIP(ip) === 4) return privateV4(ip)
  const v6 = ip.toLowerCase()
  const mapped = v6.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/)
  if (mapped) return privateV4(mapped[1])
  return v6 === '::' || v6 === '::1' || /^f[cd]/.test(v6) || /^fe[89ab]/.test(v6) || v6.startsWith('ff') || v6.startsWith('64:ff9b')
}

async function publicUrl(raw: string): Promise<URL | null> {
  let url: URL
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
  } catch {
    return null
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
  if (url.username || url.password || (url.port && url.port !== '80' && url.port !== '443')) return null
  const host = url.hostname.replace(/^\[|\]$/g, '')
  if (!host.includes('.') && !isIP(host)) return null
  try {
    const addresses = isIP(host) ? [{ address: host }] : await lookup(host, { all: true })
    if (!addresses.length || addresses.some((a) => privateAddress(a.address))) return null
  } catch {
    return null
  }
  return url
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const decode = (s: string) =>
  s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e: string) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
      return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : ''
    }
    return entities[e.toLowerCase()] ?? m
  })
const strip = (s: string) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

/** Title, description, headings and the start of the visible text. */
function summarise(html: string): string {
  const meta = (name: string) =>
    html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`, 'i'))?.[1] ??
    html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${name}["']`, 'i'))?.[1]
  const title = strip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '')
  const description = decode(meta('description') ?? meta('og:description') ?? '').trim()
  const body = html
    .replace(/<(script|style|noscript|svg|template|iframe)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
  const headings = [...body.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)]
    .map((m) => strip(m[1]))
    .filter(Boolean)
    .slice(0, 15)
  const parts = [
    title && `Title: ${title}`,
    description && `Description: ${description}`,
    headings.length && `Headings: ${headings.join(' | ')}`,
    `Text: ${strip(body)}`,
  ].filter(Boolean)
  return parts.join('\n').slice(0, MAX_TEXT)
}

export async function readWebPage(raw: string): Promise<PageResult> {
  const key = raw.trim().toLowerCase()
  const hit = cache.get(key)
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.result
  const result = await fetchPage(raw.trim())
  cache.set(key, { at: Date.now(), result })
  return result
}

async function fetchPage(raw: string): Promise<PageResult> {
  let url = await publicUrl(raw)
  for (let hop = 0; url && hop <= MAX_REDIRECTS; hop++) {
    let res: Response
    try {
      res = await fetch(url, {
        redirect: 'manual',
        headers: { 'user-agent': 'Mozilla/5.0 (compatible; AskEmu/1.0; +https://mahmudimranemu.com)', accept: 'text/html,text/plain' },
        signal: AbortSignal.timeout(8000),
      })
    } catch {
      return { ok: false, error: 'The page could not be reached.' }
    }
    if (res.status >= 300 && res.status < 400) {
      const next = res.headers.get('location')
      url = next ? await publicUrl(new URL(next, url).href) : null
      continue
    }
    if (!res.ok) return { ok: false, error: `The page returned an error (${res.status}).` }
    if (!/text\/(html|plain)|application\/xhtml/i.test(res.headers.get('content-type') ?? '')) {
      return { ok: false, error: 'That link is not a web page.' }
    }
    const text = summarise(await readCapped(res))
    return text ? { ok: true, url: url.href, text } : { ok: false, error: 'The page has no readable text (it may need JavaScript).' }
  }
  return { ok: false, error: 'That is not a public web address.' }
}

async function readCapped(res: Response): Promise<string> {
  const reader = res.body?.getReader()
  if (!reader) return ''
  const chunks: Uint8Array[] = []
  let size = 0
  while (size < MAX_BYTES) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
    size += value.length
  }
  void reader.cancel().catch(() => {})
  return new TextDecoder().decode(Buffer.concat(chunks).subarray(0, MAX_BYTES))
}
