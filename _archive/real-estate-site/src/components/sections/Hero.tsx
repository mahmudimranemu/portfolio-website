import { useRef } from 'react'
import { site } from '../../content/site'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { Button } from '../ui/Button'
import { Placeholder } from '../ui/Placeholder'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const { hero } = site

  useMotion(root, (mm) => {
    mm.add(MQ.motion, () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo('[data-hero-video]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.2, ease: 'power1.out' }, 0.3)
        .fromTo(
          '[data-hero-word]',
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: 0.09 },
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
    <section ref={root} className="tone-dark relative flex min-h-svh flex-col overflow-hidden bg-bg text-fg">
      {/* Background video goes here: muted, looping, playsInline. */}
      <div data-hero-video data-prehide="" className="absolute inset-0">
        <Placeholder
          kind="video"
          label={hero.videoPlaceholder}
          quiet
          className="h-full w-full items-start justify-items-end border-0 pt-24 pr-2 max-sm:[&>div]:hidden md:pr-8"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/30" aria-hidden="true" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-40 pb-10 md:px-10 md:pb-14">
        <p data-hero-rise data-prehide="" className="label text-muted">
          {site.tagline}
        </p>

        <h1 className="display mt-6 text-[clamp(2.5rem,9.2vw,8.25rem)]">
          {hero.headline.map((line) => (
            <span key={line} className="block">
              {line.split(' ').map((word, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <span data-hero-word data-prehide="" className="inline-block">
                    {word}
                  </span>
                  {' '}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p data-hero-rise data-prehide="" className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {hero.subheading}
        </p>

        <div data-hero-rise data-prehide="" className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="#contact">{hero.primaryCta}</Button>
          <Button href="#system" variant="ghost">
            {hero.secondaryCta}
          </Button>
        </div>

        <div
          data-hero-rise
          data-prehide=""
          className="mt-14 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between"
        >
          <ul className="label flex flex-wrap gap-x-8 gap-y-2 text-muted">
            {hero.proof.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <a href="#problem" className="label hidden items-center gap-3 text-muted md:flex">
            Scroll
            <span className="block h-8 w-px bg-fg motion-safe:animate-[cue_2s_ease-in-out_infinite]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
