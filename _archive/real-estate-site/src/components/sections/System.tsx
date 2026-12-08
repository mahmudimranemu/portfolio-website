import { useRef } from 'react'
import { site } from '../../content/site'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { Placeholder } from '../ui/Placeholder'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function System() {
  const root = useRef<HTMLElement>(null)
  const { system } = site

  useMotion(root, (mm) => {
    // Desktop: the section pins while the five steps fill in along a drawing line.
    mm.add(MQ.pin, () => {
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=1800', pin: true, scrub: 0.6 },
      })
      tl.fromTo('[data-line]', { scaleX: 0 }, { scaleX: 1, duration: steps.length }, 0)
      steps.forEach((step, i) => {
        tl.fromTo(step, { opacity: 0.22 }, { opacity: 1, duration: 0.6 }, i)
        tl.fromTo(step.querySelector('[data-node]'), { scale: 0.3 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, i)
      })
      tl.fromTo('[data-plus]', { opacity: 0 }, { opacity: 1, duration: 0.5 }, steps.length - 0.4)
      tl.to({}, { duration: 0.4 })
    })

    // Phones and short screens: no pin, each step simply rises in.
    mm.add(MQ.noPin, () => {
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
        gsap.fromTo(
          step,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 88%', once: true } },
        )
      })
    })
  })

  return (
    <Section
      id="system"
      tone="light"
      ref={root}
      innerClassName="lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-24"
    >
      <SectionHeading index="02" label="The system">
        {system.headline}
      </SectionHeading>

      <div className="relative mt-14 lg:mt-16">
        <div className="absolute left-0 right-0 top-[5px] hidden h-px bg-line lg:block" aria-hidden="true">
          <div data-line className="h-full origin-left bg-fg" />
        </div>

        <ol className="grid gap-12 lg:grid-cols-5 lg:gap-6">
          {system.steps.map((step, i) => (
            <li key={step.name} data-step className="relative border-l border-fg pl-5 lg:border-l-0 lg:pl-0">
              <span data-node className="hidden size-[11px] rounded-full bg-fg lg:block" aria-hidden="true" />
              <p className="label text-muted lg:mt-6">Step {String(i + 1).padStart(2, '0')}</p>
              <h3 className="display mt-2 text-3xl lg:text-[2rem]">{step.name}</h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-muted lg:min-h-[4.5rem] lg:text-[0.9375rem]">
                {step.text}
              </p>
              <Placeholder label={`${step.name} screen`} className="mt-5 aspect-[16/10] w-full lg:aspect-[4/3]" />
            </li>
          ))}
        </ol>
      </div>

      <p data-plus className="mt-12 border-t border-line pt-6 text-base text-muted md:text-lg">
        {system.plus}
      </p>
    </Section>
  )
}
