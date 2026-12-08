import { Fragment, useRef } from 'react'
import { islamic, islamicWhatsappUrl } from '../../content/islamic'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { Button } from '../ui/Button'
import { PatternField } from './GeometricPattern'

// Same structure and motion as the home hero: words rise one by one, the background
// comes in behind, then the subheading, buttons and strip follow.
export function IslamicHero() {
  const root = useRef<HTMLElement>(null)
  const { hero, flags } = islamic

  useMotion(root, (mm) => {
    mm.add(MQ.motion, () => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .fromTo(
          '[data-hero-word]',
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: 0.07 },
          0.1,
        )
        .fromTo(
          '[data-hero-rise]',
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' },
          0.75,
        )
    })
  })

  return (
    <section ref={root} id="top" className="tone-dark relative flex min-h-svh flex-col overflow-hidden bg-bg text-fg">
      <div className="absolute inset-0">
        <PatternField className="h-full w-full text-grey-600" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/30" aria-hidden="true" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-40 pb-10 md:px-10 md:pb-14">
        {flags.showBismillah && (
          <p data-hero-rise data-prehide="" lang="ar" dir="rtl" className="mb-6 w-fit font-arabic text-2xl leading-loose text-muted md:text-3xl">
            {hero.bismillah}
          </p>
        )}
        <p data-hero-rise data-prehide="" className="label text-muted">
          {hero.eyebrow}
        </p>

        <h1 className="display mt-6 max-w-6xl text-[clamp(2.5rem,7.6vw,7rem)]">
          {hero.headline.split(' ').map((word, i) => (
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

        <p data-hero-rise data-prehide="" className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {hero.subheading}
        </p>

        <div data-hero-rise data-prehide="" className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href={islamicWhatsappUrl()} target="_blank" rel="noopener noreferrer">
            {hero.primaryCta}
          </Button>
          <Button href="#work" variant="ghost">
            {hero.secondaryCta}
          </Button>
        </div>

        <div
          data-hero-rise
          data-prehide=""
          className="mt-14 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between"
        >
          <ul className="label flex flex-wrap gap-x-8 gap-y-2 text-muted">
            {hero.strip.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <a href="#audience" className="label hidden items-center gap-3 text-muted md:flex">
            Scroll
            <span className="block h-8 w-px bg-fg motion-safe:animate-[cue_2s_ease-in-out_infinite]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
