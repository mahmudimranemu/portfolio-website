import { useEffect, useMemo, useRef, useState } from 'react'
import { clientBySlug, clientHref, clients, type Client } from '../../content/clients'
import { industries, industryBySlug, type IndustrySlug } from '../../content/industries'
import { MQ, gsap } from '../../lib/motion'
import { Draft } from '../ui/Draft'
import { Media } from '../ui/Media'
import { PathLink } from '../ui/PathLink'
import { Reveal } from '../ui/Reveal'
import { cx } from '../ui/cx'

/** Client card: name (text, no logo until approved), industry, country, one deliverable line, link. */
export function ClientCard({ client, line }: { client: Client; line?: string }) {
  const href = clientHref(client)
  const industry = industryBySlug(client.industry)
  return (
    <article className="flex h-full flex-col p-6 xl:p-7">
      <Media slot={`work/${client.slug}/cover`} label={`${client.name}: ${client.line}`} fallback="none" className="-mx-6 -mt-6 mb-6 aspect-[4/3] w-[calc(100%+3rem)] max-w-none xl:-mx-7 xl:-mt-7 xl:w-[calc(100%+3.5rem)]" />
      <p className="label flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
        {industry.name} · {client.country}
        <Draft show={!!client.countryUnconfirmed} />
      </p>
      <h3 className="display mt-8 text-2xl [overflow-wrap:anywhere]">{client.name}</h3>
      <p className="mt-3 text-base leading-relaxed text-muted">{line ?? client.line}</p>
      {href && (
        <PathLink to={href} className="label mt-auto inline-flex items-center gap-2 pt-8 text-fg transition-opacity hover:opacity-70">
          {client.caseStudy ? 'View case study' : 'Read the summary'} <span aria-hidden="true">→</span>
        </PathLink>
      )}
    </article>
  )
}

/** Placeholder card for a client not yet named or confirmed. */
export function PendingCard({ name }: { name: string }) {
  return (
    <article className="flex h-full flex-col p-6 md:p-8">
      <Draft>Client to confirm</Draft>
      <h3 className="display mt-8 text-2xl text-muted md:text-3xl">{name}</h3>
    </article>
  )
}

export function CardGrid({ children, count, className }: { children: React.ReactNode; count: number; className?: string }) {
  return (
    <ul className={cx('grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3', className)}>
      {children}
      <Fillers count={count} columns={{ sm: 2, lg: 3 }} />
    </ul>
  )
}

/** Blank cells that complete the last row, so the grid lines never leave a grey gap. */
function Fillers({ count, columns }: { count: number; columns: { sm: number; lg: number } }) {
  const sm = (columns.sm - (count % columns.sm)) % columns.sm
  const lg = (columns.lg - (count % columns.lg)) % columns.lg
  return (
    <>
      {Array.from({ length: Math.max(sm, lg) }, (_, i) => (
        <li
          key={i}
          aria-hidden="true"
          className={cx('hidden bg-bg', i < sm && 'sm:block', i < lg ? 'lg:block' : 'lg:hidden')}
        />
      ))}
    </>
  )
}

/** Industries that get a filter tab: published, with at least two named clients (empty-tab rule). */
export function workTabs(): Array<{ key: 'all' | IndustrySlug; label: string }> {
  const tabs = industries
    .filter((i) => i.published && clients.filter((c) => c.industry === i.slug).length >= 2)
    .map((i) => ({ key: i.slug, label: i.name }))
  return [{ key: 'all', label: 'All' }, ...tabs]
}

type GridProps = {
  /** Order for the "All" tab. Defaults to every client in proof-strength order. */
  allOrder?: string[]
  limit?: number
  /** Keep the selected tab in the address (?industry=…), for the My Clients page. */
  syncUrl?: boolean
}

/** Clients grid with industry filter tabs. Pre-rendered with "All"; the address can preselect a tab. */
export function WorkGrid({ allOrder, limit, syncUrl = false }: GridProps) {
  const tabs = useMemo(workTabs, [])
  const [tab, setTab] = useState<'all' | IndustrySlug>('all')
  const list = useRef<HTMLUListElement>(null)

  // Read ?industry= after hydration, so the pre-rendered HTML (All) and the first client render match.
  useEffect(() => {
    if (!syncUrl) return
    const wanted = new URLSearchParams(window.location.search).get('industry')
    if (wanted && tabs.some((t) => t.key === wanted)) setTab(wanted as IndustrySlug)
  }, [syncUrl, tabs])

  const choose = (key: 'all' | IndustrySlug) => {
    setTab(key)
    if (syncUrl) {
      const url = new URL(window.location.href)
      if (key === 'all') url.searchParams.delete('industry')
      else url.searchParams.set('industry', key)
      window.history.replaceState(window.history.state, '', url)
    }
  }

  // Calm fade when the filter changes.
  useEffect(() => {
    if (!list.current || !window.matchMedia(MQ.motion).matches) return
    gsap.fromTo(list.current.children, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.04, ease: 'power2.out' })
  }, [tab])

  const shown = useMemo(() => {
    const items =
      tab === 'all'
        ? allOrder
          ? allOrder.map((slug) => clientBySlug(slug)).filter((c): c is Client => !!c)
          : clients
        : clients.filter((c) => c.industry === tab)
    return limit ? items.slice(0, limit) : items
  }, [tab, allOrder, limit])

  return (
    <div>
      <Reveal>
        <div role="group" aria-label="Filter by industry" className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={tab === t.key}
              onClick={() => choose(t.key)}
              className={cx(
                'min-h-10 cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors',
                tab === t.key ? 'border-fg bg-fg text-bg' : 'border-line text-fg hover:border-fg',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </Reveal>
      <Reveal className="mt-8">
        <ul ref={list} className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((client) => (
            <li key={client.slug} className="bg-bg">
              <ClientCard client={client} />
            </li>
          ))}
          <Fillers count={shown.length} columns={{ sm: 2, lg: 4 }} />
        </ul>
      </Reveal>
    </div>
  )
}
