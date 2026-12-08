import type { CSSProperties } from 'react'
import { siClaude, siElevenlabs, siGooglegemini, siMake, siMistralai, siN8n, siNotion, siPerplexity, siZapier } from 'simple-icons'
import { site } from '../../content/site'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { cx } from '../ui/cx'

// Monochrome marks from simple-icons. Tools without a mark there (e.g. ChatGPT) show as a name only.
const marks: Record<string, string | undefined> = {
  Claude: siClaude.path,
  Gemini: siGooglegemini.path,
  Perplexity: siPerplexity.path,
  ElevenLabs: siElevenlabs.path,
  Zapier: siZapier.path,
  Make: siMake.path,
  n8n: siN8n.path,
  Notion: siNotion.path,
  Mistral: siMistralai.path,
}

function Connector({ live, broken, index }: { live: boolean; broken?: boolean; index: number }) {
  if (broken) {
    return (
      <div className="flex flex-col items-center gap-1 py-1 text-muted" aria-hidden="true">
        <span className="flow-line !h-2.5" data-flow="idle" />
        <span className="font-mono text-sm leading-none">×</span>
        <span className="flow-line !h-2.5" data-flow="idle" />
      </div>
    )
  }
  return (
    <span
      className="flow-line mx-auto block"
      data-flow={live ? 'live' : 'idle'}
      style={{ '--flow-delay': `${index * 0.22}s` } as CSSProperties}
      aria-hidden="true"
    />
  )
}

export function Stack() {
  const { stack } = site
  const { today, withMe } = stack

  return (
    <Section id="stack">
      <SectionHeading index="04" label="Ten tools or one system">
        {stack.headline}
      </SectionHeading>
      <Reveal className="mt-8 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">
        <p>{stack.intro}</p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-2 lg:gap-8">
        {/* Today: grey, dashed, still. */}
        <Reveal className="border border-dashed border-line p-6 text-muted md:p-10">
          <p className="label">{today.label}</p>
          <h3 className="display mt-3 text-2xl md:text-3xl">{today.title}</h3>

          <ol className="mx-auto mt-10 max-w-sm">
            {today.steps.map((step, i) => (
              <li key={step.title}>
                <div className="border border-line px-5 py-4 text-center">
                  <p className="text-base font-medium">{step.title}</p>
                  {step.text && <p className="label mt-1.5 opacity-80">{step.text}</p>}
                  {step.tools && (
                    <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
                      {today.tools.map((tool) => (
                        <li key={tool} className="flex items-center gap-1.5 border border-line px-2 py-1.5 text-xs">
                          {marks[tool] && (
                            <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-current" aria-hidden="true">
                              <path d={marks[tool]} />
                            </svg>
                          )}
                          {tool}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {i < today.steps.length - 1 && <Connector live={false} broken={step.broken} index={i} />}
              </li>
            ))}
          </ol>
        </Reveal>

        {/* With me: highlighted, lines running. */}
        <Reveal delay={0.1} className="tone-light border border-fg bg-bg p-6 text-fg md:p-10">
          <div className="flex items-start justify-between gap-4">
            <p className="label text-muted">{withMe.label}</p>
            <p className="label flex items-center gap-2">
              <span className="block size-2 rounded-full bg-fg motion-safe:animate-[live-pulse_1.6s_ease-in-out_infinite]" aria-hidden="true" />
              {withMe.live}
            </p>
          </div>
          <h3 className="display mt-3 text-2xl md:text-3xl">{withMe.title}</h3>

          <ol className="mx-auto mt-10 max-w-sm">
            {withMe.steps.map((step, i) => {
              const last = i === withMe.steps.length - 1
              return (
                <li key={step.title}>
                  <div className={cx('border border-fg px-5 py-4 text-center', last && 'bg-fg text-bg')}>
                    <p className={cx('text-base font-medium', last && 'display text-2xl')}>{step.title}</p>
                    {step.text && <p className="label mt-1.5 text-muted">{step.text}</p>}
                  </div>
                  {!last && <Connector live index={i} />}
                </li>
              )
            })}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}
