import type { Industry } from '../../content/industries'
import { media, pageFolder } from '../../lib/media'
import { Media } from '../ui/Media'
import { PathLink } from '../ui/PathLink'
import { cx } from '../ui/cx'

type Props = {
  name: string
  line: string
  to: string
  tag?: string
  index?: number
  size?: 'menu' | 'card'
  onNavigate?: () => void
  /** Media slot for a 4:3 image of real client work, e.g. "masjid-islamic-centre/tile". */
  image?: string
  /** Service names shown over the image on hover or keyboard focus (home cards). On touch screens they show as a line under the card. */
  services?: string[]
}

/**
 * Industry tile: a 4:3 block on top, then the name and one line; the whole tile is the link.
 * Shows images/<page>/tile.* once uploaded (real client work only, never a stock photo);
 * until then, a plain block with the name.
 */
export function IndustryTile({ name, line, to, tag, index, size = 'menu', onNavigate, image, services }: Props) {
  const hasImage = Boolean(image && media(image))
  const hasServices = Boolean(services?.length)
  return (
    <PathLink to={to} onClick={onNavigate} className="group block h-full">
      <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-line bg-fg/[0.05] p-4 transition-colors duration-300 group-hover:border-fg group-hover:bg-fg/[0.1] md:p-5">
        {hasImage && image && (
          <>
            <Media slot={image} label={name} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
            <div className="tone-dark absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" aria-hidden="true" />
          </>
        )}
        <div className={cx('relative flex items-start justify-between gap-3', hasImage && 'tone-dark text-fg')}>
          {index !== undefined && <span className="label text-muted">{String(index).padStart(2, '0')}</span>}
          {tag && <span className="label ml-auto border border-current px-1.5 py-0.5 text-[0.625rem]">{tag}</span>}
        </div>
        <span className={cx('display relative', size === 'card' ? 'text-3xl md:text-4xl' : 'text-2xl', hasImage && 'text-paper')}>{name}</span>
        {hasServices && (
          // Decorative duplicate of the line under the card, so screen readers hear the list once.
          <div
            aria-hidden="true"
            className="tone-dark pointer-events-none absolute inset-0 flex flex-col justify-end bg-ink p-5 text-paper opacity-0 transition-[opacity,translate] duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:translate-y-2 motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0 [@media(hover:none)]:hidden md:p-6"
          >
            <p className="label text-muted">Services</p>
            <ul className="mt-3 divide-y divide-line text-sm">
              {services!.map((service) => (
                <li key={service} className="py-1.5">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <p className={cx('mt-3 leading-relaxed text-muted transition-colors group-hover:text-fg', size === 'card' ? 'text-base' : 'text-sm')}>
        {line}
        <span className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
          →
        </span>
      </p>
      {hasServices && (
        <p className="mt-2 text-sm leading-relaxed text-muted [@media(hover:hover)]:sr-only">
          <span className="sr-only">Services: </span>
          {services!.join(', ')}
        </p>
      )}
    </PathLink>
  )
}

export function tileProps(industry: Industry, i: number) {
  return { name: industry.name, to: industry.path, tag: industry.tag, index: i + 1, image: `${pageFolder(industry.path)}/tile` }
}
