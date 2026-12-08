import { useRef } from 'react'
import { site } from '../../content/site'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function Problem() {
  const list = useRef<HTMLDivElement>(null)
  const { problem } = site

  useMotion(list, (mm) => {
    mm.add(MQ.motion, () => {
      const el = list.current
      if (!el) return
      const dot = el.querySelector<HTMLElement>('[data-lead]')
      const rows = Array.from(el.querySelectorAll<HTMLElement>('[data-leak]'))
      if (!dot) return

      const light = (progress: number) => {
        const y = progress * el.offsetHeight
        for (const row of rows) {
          row.dataset.active = String(y >= row.offsetTop + row.offsetHeight / 2)
        }
      }

      gsap.set(dot, { autoAlpha: 1 })
      gsap.to(dot, {
        y: () => el.offsetHeight - dot.offsetHeight,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 62%',
          end: 'bottom 55%',
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => light(self.progress),
        },
      })

      return () => rows.forEach((row) => delete row.dataset.active)
    })
  })

  return (
    <Section id="problem" tone="light">
      <SectionHeading index="01" label="The problem">
        {problem.headline}
      </SectionHeading>

      <div ref={list} className="relative mt-14 md:mt-20">
        {/* The pipe: two walls, with the "lead" dot travelling down it as you scroll. */}
        <div className="absolute inset-y-0 left-2 w-3.5 border-x border-fg md:left-5" aria-hidden="true">
          <span data-lead className="invisible absolute left-1/2 top-0 -ml-1 size-2 rounded-full bg-fg" />
        </div>

        <ol className="space-y-5 md:space-y-6">
          {problem.leaks.map((leak, i) => (
            <li key={leak.title} data-leak className="group grid grid-cols-[2.75rem_1fr] items-center md:grid-cols-[6rem_1fr]">
              {/* Leak: a gap in the pipe wall with drops escaping towards the card. */}
              <svg
                viewBox="0 0 56 24"
                className="relative ml-[1.3125rem] h-6 w-[calc(100%-1.3125rem)] overflow-visible text-fg md:ml-[2.0625rem] md:w-[calc(100%-2.0625rem)]"
                preserveAspectRatio="xMinYMid meet"
                fill="none"
                aria-hidden="true"
              >
                <rect x="-1.5" y="6" width="3" height="12" className="fill-bg" />
                <path d="M0 6h4M0 18h4" stroke="currentColor" />
                <g className="opacity-25 transition-all duration-500 group-data-[active=true]:translate-x-1.5 group-data-[active=true]:opacity-100">
                  <circle cx="9" cy="12" r="2" fill="currentColor" />
                  <circle cx="17" cy="14" r="1.5" fill="currentColor" />
                  <circle cx="24" cy="17" r="1" fill="currentColor" />
                </g>
              </svg>

              <article className="border border-line p-6 transition-colors duration-500 group-data-[active=true]:border-fg group-data-[active=true]:bg-fg group-data-[active=true]:text-bg md:flex md:items-baseline md:gap-10 md:p-9">
                <span className="label opacity-60">Leak {String(i + 1).padStart(2, '0')}</span>
                <div className="mt-3 md:mt-0">
                  <h3 className="display text-2xl md:text-4xl">{leak.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed opacity-70 md:text-lg">{leak.text}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
