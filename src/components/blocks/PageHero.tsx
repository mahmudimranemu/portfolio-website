import { Fragment, useRef, type ReactNode } from 'react'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { media as findMedia } from '../../lib/media'
import { PatternField } from '../ui/GeometricPattern'
import { Media } from '../ui/Media'
import { cx } from '../ui/cx'

type Props = {
  eyebrow: ReactNode
  headline: string
  /** Paragraph, buttons and anything else under the headline. Rises in after the words. */
  children?: ReactNode
  /** Bottom strip (proof line or similar), shown above a thin rule with the scroll cue. */
  strip?: string[]
  /** Next section's id for the scroll cue. */
  next?: string
  pattern?: boolean
  full?: boolean
  /** Shorter hero for inner pages (About, Work, Contact…), with the page content right under it. */
  compact?: boolean
  /**
   * Background image or video loop: one slot or a list tried in order, e.g. ["about/hero"].
   * Falls back to the home hero (images/home/hero.*), so one upload gives every page a background.
   * Pages without any uploaded image keep the plain light hero.
   */
  media?: string | string[]
}

/** Shared background for every hero that has no image of its own. */
export const DEFAULT_HERO = 'home/hero'

// The site-wide hero: headline words rise one by one, then everything under them follows.
// Content is fully visible without JS and under reduced motion.
export function PageHero({ eyebrow, headline, children, strip, next, pattern = false, full = false, compact = false, media }: Props) {
  const background = [...(Array.isArray(media) ? media : media ? [media] : []), DEFAULT_HERO].find((slot) => findMedia(slot))
  const root = useRef<HTMLElement>(null)

  useMotion(root, (mm) => {
    mm.add(MQ.motion, () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      if (background) tl.fromTo('[data-hero-bg]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.2, ease: 'power1.out' }, 0.2)
      tl.fromTo('[data-hero-word]', { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: 0.07 }, 0.1)
        .fromTo(
          '[data-hero-rise]',
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' },
          0.7,
        )
    })
  })

  return (
    <section
      ref={root}
      className={cx(background ? 'tone-dark' : 'tone-light', 'relative flex flex-col overflow-hidden bg-bg text-fg', full ? 'min-h-svh' : compact ? 'min-h-[64svh]' : 'min-h-[88svh]')}
    >
      {background ? (
        <div data-hero-bg data-prehide="" className="absolute inset-0">
          <Media slot={background} label="" eager className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40" aria-hidden="true" />
        </div>
      ) : pattern && (
        <div className="absolute inset-0">
          <PatternField className="h-full w-full text-grey-400" />
          <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/80 to-paper/30" aria-hidden="true" />
        </div>
      )}

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-36 pb-10 md:px-10 md:pb-14">
        <div data-hero-rise data-prehide="" className="label text-muted">
          {eyebrow}
        </div>

        <h1 className={cx('display mt-6 max-w-6xl', compact ? 'text-[clamp(2.5rem,7vw,6rem)]' : 'text-[clamp(2.5rem,7.6vw,7rem)]')}>
          {headline.split(' ').map((word, i) => (
            // The space sits outside the clipping wrapper so it is never collapsed.
            <Fragment key={i}>
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span data-hero-word data-prehide="" className="inline-block">
                  {word}
                </span>
              </span>{' '}
            </Fragment>
          ))}
        </h1>

        {children}

        {strip && (
          <div
            data-hero-rise
            data-prehide=""
            className="mt-14 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between"
          >
            <ul className="label flex flex-wrap gap-x-8 gap-y-2 text-muted">
              {strip.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {next && (
              <a href={`#${next}`} className="label hidden items-center gap-3 text-muted md:flex">
                Scroll
                <span className="block h-8 w-px bg-fg motion-safe:animate-[cue_2s_ease-in-out_infinite]" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/** Paragraph under the headline: one bold sentence or three, 40 words at most. */
export function HeroParagraph({ children }: { children: ReactNode }) {
  return (
    <p data-hero-rise data-prehide="" className="mt-8 max-w-2xl text-lg leading-relaxed font-medium md:text-xl">
      {children}
    </p>
  )
}

export function HeroActions({ children }: { children: ReactNode }) {
  return (
    <div data-hero-rise data-prehide="" className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
      {children}
    </div>
  )
}
