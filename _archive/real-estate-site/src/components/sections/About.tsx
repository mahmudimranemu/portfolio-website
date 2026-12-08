import { site } from '../../content/site'
import { Placeholder } from '../ui/Placeholder'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  const { about } = site

  return (
    <Section id="about">
      <SectionHeading index="07" label="About">
        {about.headline}
      </SectionHeading>

      <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          <Placeholder label={about.portraitPlaceholder} className="aspect-[4/5] w-full max-w-md" />
        </Reveal>

        <div>
          <Reveal className="space-y-6 text-lg leading-relaxed md:text-2xl md:leading-snug">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal className="mt-12 border-l border-fg pl-6">
            <p className="label text-muted">How I build</p>
            <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">{about.howIBuild}</p>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-16 md:mt-24">
        <p className="label text-muted">Worked with</p>
        <ul className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {about.names.map((name) => (
            <li
              key={name}
              className="display bg-bg px-6 py-8 text-2xl sm:last:odd:col-span-2 md:py-10 lg:px-6 lg:text-lg lg:last:odd:col-span-1"
            >
              {name}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
