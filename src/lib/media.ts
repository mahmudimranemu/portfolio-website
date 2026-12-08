// Images and videos you drop into the top-level images/ folder, matched by file name.
// images/<page>/<slot>.<ext>  →  media('<page>/<slot>')
// Vite picks up new files automatically (live in `pnpm dev`, on the next `pnpm build` otherwise).

const files = import.meta.glob('/images/**/*.{jpg,jpeg,png,webp,avif,gif,svg,mp4,webm,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export type MediaFile = { src: string; kind: 'image' | 'video' }

const bySlot = new Map<string, MediaFile>()
for (const [path, src] of Object.entries(files)) {
  const match = path.match(/^\/images\/(.+)\.(\w+)$/)
  if (!match) continue
  const slot = match[1].toLowerCase()
  const kind = /^(mp4|webm)$/i.test(match[2]) ? 'video' : 'image'
  // If both a video and an image share a name, the video wins (e.g. a hero loop with a still fallback).
  if (!bySlot.has(slot) || kind === 'video') bySlot.set(slot, { src, kind })
}

export function media(slot: string): MediaFile | undefined {
  return bySlot.get(slot.toLowerCase())
}

/** Folder for a page path: "/" → "home", "/masjid-islamic-centre" → "masjid-islamic-centre". */
export function pageFolder(path: string): string {
  return path === '/' ? 'home' : path.replace(/^\/+|\/+$/g, '')
}

/** Pixel size to export at for a slot, and the shape of the box it fills on the page. */
export type SlotSize = { width: number; height: number; ratio: string }

// One table for every slot, so the placeholder text and the folder READMEs say the same thing.
// Exact slots first; "*" matches one folder name.
const slotSizes: Record<string, SlotSize> = {
  'about/portrait': { width: 1200, height: 1500, ratio: '4:5' },
  'real-estate/hero-render': { width: 2000, height: 1500, ratio: '4:3' },
  'real-estate/interior': { width: 1200, height: 900, ratio: '4:3' },
  'real-estate/view': { width: 1200, height: 900, ratio: '4:3' },
  'real-estate/reel-frame': { width: 1080, height: 1350, ratio: '4:5' },
  'real-estate/render': { width: 1920, height: 1080, ratio: '16:9' },
  '*/hero': { width: 1920, height: 1080, ratio: '16:9' },
  '*/tile': { width: 1200, height: 900, ratio: '4:3' },
  'work/*/cover': { width: 1600, height: 1200, ratio: '4:3' },
  'bd/logos/*': { width: 600, height: 300, ratio: '2:1' },
}

const slotPatterns = Object.entries(slotSizes)
  .filter(([key]) => key.includes('*'))
  .map(([key, size]) => ({ test: new RegExp(`^${key.replace(/\*/g, '[^/]+')}$`), size }))

export function sizeFor(slot: string): SlotSize | undefined {
  const key = slot.toLowerCase()
  return slotSizes[key] ?? slotPatterns.find((p) => p.test.test(key))?.size
}
