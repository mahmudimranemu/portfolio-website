import { useState, type FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { Closing, Problems, Solutions, Steps } from '../components/blocks/Blocks'
import { HeroActions, HeroParagraph, PageHero } from '../components/blocks/PageHero'
import { Button, buttonClass } from '../components/ui/Button'
import { CounterList } from '../components/ui/Counter'
import { Draft } from '../components/ui/Draft'
import { Media } from '../components/ui/Media'
import { media } from '../lib/media'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { cx } from '../components/ui/cx'
import { realEstate as re } from '../content/realEstate'
import { mailtoUrl, whatsappUrl } from '../content/site'
import type { LeadContext } from '../lib/lead'
import { submitLead } from '../lib/submitLead'
import { pageTitle, seo } from '../lib/seo'

// Real estate page. Uses the Plotworks home page copy while Plotworks is in development.
export const Route = createFileRoute('/real-estate')({
  head: () => seo({ title: pageTitle(re.title), description: re.description, path: '/real-estate' }),
  component: RealEstatePage,
})

function RealEstatePage() {
  const { hero, system, problems, journey, closing } = re

  return (
    <>
      <PageHero full media="real-estate/hero" eyebrow={hero.eyebrow} headline={hero.headline} strip={hero.proof} next="images">
        <HeroParagraph>{hero.paragraph}</HeroParagraph>
        <HeroActions>
          <Button href="#audit">{hero.primary}</Button>
          <Button href="#services" variant="ghost">
            {hero.secondary}
          </Button>
        </HeroActions>
      </PageHero>

      <Section id="images" tone="light" innerClassName="py-12 md:py-16">
        <Reveal className="grid gap-4 md:grid-cols-[2fr_1fr] md:grid-rows-2">
          <Media slot="real-estate/hero-render" label={hero.images[0]} className="aspect-[4/3] w-full md:row-span-2 md:aspect-auto md:h-full" />
          <Media slot="real-estate/interior" label={hero.images[1]} className="aspect-[4/3] w-full" />
          <Media slot="real-estate/view" label={hero.images[2]} className="aspect-[4/3] w-full" />
        </Reveal>
        <Draft show={!media('real-estate/hero-render')} className="mt-5">
          Replace these slots with real renders and photos before launch
        </Draft>
      </Section>

      <Solutions
        index="01"
        label={system.label}
        headline={system.headline}
        intro={system.intro}
        items={system.parts}
        itemLabel={(i) => `Plot ${'ABCDE'[i]}`}
      />

      <Problems index="02" label={problems.label} headline={problems.headline} items={problems.items} />

      <Steps id="journey" index="03" label={journey.label} headline={journey.headline} items={journey.steps} />
      <JourneyScreens />

      <Services />
      <Plans />
      <Audit />
      <ProjectSteps />
      <Proof />
      <Behind />

      <Closing headline={closing.headline} text={closing.text} />
    </>
  )
}

/** Three illustrative screens for the journey: the ad, the property page, the CRM lead. Example data only. */
function JourneyScreens() {
  const { screens } = re.journey
  const rowList = (rows: string[][]) => (
    <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 py-2.5">
          <dt className="text-muted">{k}</dt>
          <dd className="font-mono">{v}</dd>
        </div>
      ))}
    </dl>
  )
  return (
    <Section tone="light" innerClassName="py-16 md:py-24">
      <Draft>{screens.note}</Draft>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Reveal className="border border-line p-5">
          <p className="label text-muted">01 · {screens.ad.sponsor}</p>
          <Media slot="real-estate/reel-frame" label={screens.ad.image} className="mt-4 aspect-[4/5] w-full" />
          <p className="mt-4 text-base">{screens.ad.text}</p>
          <span className={buttonClass('primary', 'pointer-events-none mt-4 min-h-10 px-4 py-2 text-[0.8125rem]')}>{screens.ad.cta}</span>
        </Reveal>
        <Reveal delay={0.08} className="border border-line p-5">
          <p className="label text-muted">02 · Property page</p>
          <Media slot="real-estate/render" label={screens.page.image} className="mt-4 aspect-video w-full" />
          <p className="display mt-4 text-2xl">{screens.page.name}</p>
          {rowList(screens.page.rows)}
          <span className={buttonClass('primary', 'pointer-events-none mt-4 min-h-10 w-full px-4 py-2 text-[0.8125rem]')}>{screens.page.cta}</span>
        </Reveal>
        <Reveal delay={0.16} className="border border-fg p-5">
          <p className="label text-muted">03 · {screens.crm.title}</p>
          <p className="display mt-4 text-2xl">{screens.crm.name}</p>
          {rowList(screens.crm.rows)}
        </Reveal>
      </div>
    </Section>
  )
}

function Services() {
  const { services } = re
  return (
    <Section id="services" tone="light">
      <SectionHeading index="04" label={services.label}>
        {services.headline}
      </SectionHeading>
      <Reveal className="mt-8 flex max-w-3xl flex-wrap items-center gap-3">
        <p className="text-lg leading-relaxed text-muted">{services.note}</p>
        <Draft show={services.pricesAreDraft}>Draft prices</Draft>
      </Reveal>

      <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
        {services.groups.map((group) => (
          <div key={group.name} className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <Reveal>
              <h3 className="display text-3xl md:text-4xl">{group.name}</h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">{group.intro}</p>
            </Reveal>
            <Reveal className="border-b border-fg">
              {group.items.map((item) => (
                <div key={item.name} className="grid gap-2 border-t border-fg py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <div>
                    <h4 className="text-lg font-medium">{item.name}</h4>
                    <p className="mt-1 max-w-xl text-base leading-relaxed text-muted">{item.text}</p>
                  </div>
                  <p className="font-mono text-lg tracking-tight whitespace-nowrap sm:text-right">{item.price}</p>
                </div>
              ))}
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Plans() {
  const { plans } = re
  return (
    <Section id="plans">
      <SectionHeading index="05" label={plans.label}>
        {plans.headline}
      </SectionHeading>
      <Reveal>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{plans.intro}</p>
      </Reveal>
      <ol className="mt-14 grid gap-px border border-line bg-line md:mt-20 lg:grid-cols-3">
        {plans.items.map((plan, i) => (
          <li key={plan.name} className={cx('bg-bg', plan.badge && 'tone-light text-fg')}>
            <Reveal delay={i * 0.08} className="flex h-full flex-col p-6 md:p-9">
              <div className="flex items-baseline justify-between gap-4">
                <p className="label text-muted">Plan {String(i + 1).padStart(2, '0')}</p>
                {plan.badge && <p className="label rounded-full border border-fg px-2.5 py-1">{plan.badge}</p>}
              </div>
              <h3 className="display mt-8 text-4xl md:text-5xl">{plan.name}</h3>
              <p className="mt-6 font-mono text-2xl tracking-tight md:text-[1.75rem]">
                {plan.price} <span className="text-base text-muted">{plan.per}</span>
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">{plan.text}</p>
              <ul className="mt-8 space-y-3 border-t border-line pt-6 text-base leading-snug">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[0.6em] block h-px w-3 shrink-0 bg-fg" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
      <p className="label mt-6 text-muted">{plans.footnote}</p>
    </Section>
  )
}

const inputClass =
  'mt-2 block w-full rounded-none border-0 border-b border-line bg-transparent py-3 text-lg text-fg outline-none transition-colors focus:border-fg'

const auditContext: LeadContext = { industry: 'real-estate', page: '/real-estate', cta: 'Request my audit', intent: 'audit' }

/**
 * Free enquiry audit. Emailed to Gmail by the server, recorded as real estate. Without a server it
 * falls back to the visitor's email app or WhatsApp with the request written out.
 */
function Audit() {
  const { audit } = re
  const [values, setValues] = useState({ name: '', whatsapp: '', email: '', listing: '', advertise: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const set = (key: keyof typeof values) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value }))

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value
    const body = (Object.keys(audit.fields) as Array<keyof typeof values>)
      .filter((k) => values[k].trim())
      .map((k) => `${audit.fields[k]}: ${values[k].trim()}`)
      .join('\n')
    if (via === 'whatsapp') {
      window.open(whatsappUrl(`${audit.prefill}\n${body}`), '_blank', 'noopener')
      return
    }
    setState('sending')
    const lead = {
      name: values.name,
      contactMethod: 'whatsapp' as const,
      whatsapp: values.whatsapp,
      email: values.email,
      businessType: 'Real estate',
      website: values.listing,
      need: `Free enquiry audit of ${values.listing}`,
      notes: values.advertise ? `Advertises on: ${values.advertise}` : '',
    }
    if (await submitLead(lead, auditContext)) return setState('sent')
    setState('failed')
    window.location.href = mailtoUrl(`Free enquiry audit: ${values.name}`, `${audit.prefill}\n\n${body}`)
  }

  const fields = [
    { key: 'name', type: 'text', autoComplete: 'name', required: true },
    { key: 'whatsapp', type: 'tel', autoComplete: 'tel', required: true },
    { key: 'email', type: 'email', autoComplete: 'email', required: true },
    { key: 'listing', type: 'url', autoComplete: 'url', required: true },
    { key: 'advertise', type: 'text', autoComplete: 'off', required: false },
  ] as const

  return (
    <Section id="audit" tone="light">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading index="06" label={audit.label}>
            {audit.headline}
          </SectionHeading>
          <Reveal>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">{audit.intro}</p>
            <ul className="mt-8 space-y-3 text-base">
              {audit.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-[0.6em] block h-px w-3 shrink-0 bg-fg" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal>
          {state === 'sent' ? (
            <div role="status" className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="display text-3xl md:text-4xl">Audit requested.</p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Thanks, {values.name.split(' ')[0]}. You will get your one-page review within three working days.
              </p>
            </div>
          ) : (
          <form onSubmit={onSubmit} className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            {fields.map((f) => (
              <label key={f.key} className="mt-6 block first:mt-0">
                <span className="label text-muted">
                  {audit.fields[f.key]}
                  {f.required ? ' *' : ''}
                </span>
                <input
                  required={f.required}
                  name={f.key}
                  type={f.type}
                  autoComplete={f.autoComplete}
                  value={values[f.key]}
                  onChange={set(f.key)}
                  className={inputClass}
                />
              </label>
            ))}
            <label className="mt-8 flex gap-3 text-sm leading-relaxed text-muted">
              <input required type="checkbox" name="consent" className="mt-1 size-4 shrink-0 accent-current" />
              <span>
                {audit.consent}{' '}
                <Link to="/privacy" className="underline underline-offset-4 hover:text-fg">
                  Privacy policy
                </Link>
              </span>
            </label>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="submit" value="send" disabled={state === 'sending'} className={buttonClass('primary', 'cursor-pointer disabled:opacity-50')}>
                {state === 'sending' ? 'Sending…' : audit.submit}
              </button>
              <button type="submit" value="whatsapp" className={buttonClass('ghost', 'cursor-pointer')}>
                {audit.submitWhatsapp}
              </button>
            </div>
            {state === 'failed' && (
              <p className="mt-4 text-sm text-muted" role="status">
                Couldn't send it from the site, so your email app has opened with the request ready to send.
              </p>
            )}
          </form>
          )}
        </Reveal>
      </div>
    </Section>
  )
}

function ProjectSteps() {
  const { process } = re
  return (
    <Section id="project">
      <SectionHeading index="07" label={process.label}>
        {process.headline}
      </SectionHeading>
      <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 md:mt-20 lg:grid-cols-5">
        {process.steps.map((step, i) => (
          <li key={step.title} className="bg-bg">
            <Reveal delay={i * 0.06} className="h-full p-6 md:p-7">
              <p className="label text-muted">Step {i + 1}</p>
              <h3 className="display mt-8 text-2xl md:text-3xl">{step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{step.text}</p>
            </Reveal>
          </li>
        ))}
        {/* Completes the last row on two-column screens. */}
        <li className="hidden bg-bg sm:block lg:hidden" aria-hidden="true" />
      </ol>
    </Section>
  )
}

function Proof() {
  const { proof } = re
  const { campaign } = proof
  return (
    <Section id="proof" tone="light">
      <SectionHeading index="08" label={proof.label}>
        {proof.headline}
      </SectionHeading>
      <Reveal>
        <p className="mt-8 max-w-3xl text-xl leading-snug md:text-2xl">{proof.intro}</p>
      </Reveal>

      <div className="mt-16 border-t border-fg pt-8 md:mt-24">
        <p className="label flex flex-wrap items-center gap-3 text-muted">
          {campaign.label}
          <Draft show={!campaign.confirmed}>Draft figures — confirm with Rafiq before publishing</Draft>
        </p>
        <CounterList
          className="mt-8"
          tag="Draft"
          items={campaign.stats.map((s) => ({ ...s, sample: !campaign.confirmed }))}
        />
        <Reveal className="mt-10 max-w-3xl">
          <p className="text-lg leading-relaxed">
            {campaign.quality} <Draft show={!campaign.confirmed} className="ml-1">Confirm with Rafiq</Draft>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{campaign.source}</p>
        </Reveal>
      </div>

      <Reveal className="mt-16 md:mt-24">
        <ul className="grid gap-px border border-fg bg-fg sm:grid-cols-2 lg:grid-cols-3">
          {proof.built.map((b) => (
            <li key={b.tag} className="bg-bg p-6 md:p-8">
              <p className="label text-muted">{b.tag}</p>
              <p className="mt-4 text-lg leading-snug">{b.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12 border-l border-fg pl-6 md:pl-10">
        <p className="max-w-3xl text-base leading-relaxed text-muted md:text-lg">{proof.how}</p>
      </Reveal>
    </Section>
  )
}

function Behind() {
  const { behind } = re
  return (
    <Section id="behind">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          <Media slot="about/portrait" label="Portrait of Mahmud Imran" className="aspect-[4/5] w-full max-w-md" />
        </Reveal>
        <div>
          <SectionHeading index="09" label={behind.label}>
            {behind.name}
          </SectionHeading>
          <Reveal className="mt-10 space-y-6 text-lg leading-relaxed md:text-2xl md:leading-snug">
            {behind.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
