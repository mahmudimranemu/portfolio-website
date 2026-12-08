import { clientHref, type Client } from '../../content/clients'
import { media } from '../../lib/media'
import { Draft } from '../ui/Draft'
import { PathLink } from '../ui/PathLink'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { cx } from '../ui/cx'

/**
 * Logo wall: one cell per client. Shows images/<folder>/<slug>.svg|png once uploaded
 * (only after the client approves logo use); until then, the client's name as a wordmark.
 */
export function LogoWall({ id, label, clients, note, folder = 'bd/logos' }: { id?: string; label: string; clients: Client[]; note?: string; folder?: string }) {
  const sm = (3 - (clients.length % 3)) % 3
  const lg = (4 - (clients.length % 4)) % 4
  const base = (2 - (clients.length % 2)) % 2

  return (
    <Section id={id} innerClassName="py-14 md:py-20">
      <Reveal>
        <p className="label text-muted">{label}</p>
      </Reveal>
      <Reveal className="mt-8">
        <ul className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
          {clients.map((client) => (
            <li key={client.slug} className="bg-bg">
              <LogoCell client={client} slot={`${folder}/${client.slug}`} />
            </li>
          ))}
          {/* Blank cells close the last row at each breakpoint. */}
          {Array.from({ length: Math.max(base, sm, lg) }, (_, i) => (
            <li
              key={`fill-${i}`}
              aria-hidden="true"
              className={cx('bg-bg', i < base ? 'block' : 'hidden', i < sm ? 'sm:block' : 'sm:hidden', i < lg ? 'lg:block' : 'lg:hidden')}
            />
          ))}
        </ul>
      </Reveal>
      {note && (
        <Reveal>
          <p className="label mt-6 text-muted">{note}</p>
        </Reveal>
      )}
    </Section>
  )
}

function LogoCell({ client, slot }: { client: Client; slot: string }) {
  const logo = media(slot)
  const href = clientHref(client)
  const body = (
    <div className="flex aspect-[3/2] flex-col items-center justify-center gap-3 p-5 text-center">
      <div className="flex h-14 items-center justify-center">
        {logo && logo.kind === 'image' ? (
          <img
            src={logo.src}
            alt={client.name}
            loading="lazy"
            className="max-h-12 w-auto max-w-[80%] object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : (
          <span className="display text-xl [overflow-wrap:anywhere] md:text-2xl">{client.name}</span>
        )}
      </div>
      <span className="label flex flex-wrap items-center justify-center gap-2 text-muted">
        {client.delivered[0]}
        <Draft show={!!client.countryUnconfirmed} />
      </span>
    </div>
  )

  if (!href) return body
  return (
    <PathLink to={href} className="group block transition-colors hover:bg-fg/[0.04]" aria-label={`${client.name}: ${client.line}`}>
      {body}
    </PathLink>
  )
}
