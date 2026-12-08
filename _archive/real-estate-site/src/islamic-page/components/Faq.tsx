import { islamic } from '../../content/islamic'
import { Draft } from '../ui/Draft'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function IslamicFaq() {
  const { faq } = islamic

  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <SectionHeading index="08" label={faq.label}>
          {faq.headline}
        </SectionHeading>

        <Reveal className="self-start border-b border-line">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-medium leading-snug md:text-xl">
                <span>
                  {item.q} <Draft show={item.unconfirmed} className="ml-2" />
                </span>
                <span
                  className="mt-1 block shrink-0 font-mono text-xl leading-none transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-base leading-relaxed text-muted md:text-lg">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
