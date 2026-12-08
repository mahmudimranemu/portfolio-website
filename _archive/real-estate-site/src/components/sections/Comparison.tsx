import { useRef } from 'react'
import { site } from '../../content/site'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { Draft } from '../ui/Draft'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { cx } from '../ui/cx'

const ME = 2

export function Comparison() {
  const wrap = useRef<HTMLDivElement>(null)
  const { comparison } = site

  useMotion(wrap, (mm) => {
    // "Me" column lifts and outlines itself once the table is in view.
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        '[data-me-outline]',
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: wrap.current, start: 'top 60%', once: true } },
      )
    })
  })

  return (
    <Section id="compare">
      <SectionHeading index="05" label="Three ways to get this done">
        {comparison.headline}
      </SectionHeading>

      {/* Desktop: one table, the "Me" column lifted and outlined. */}
      <Reveal className="mt-20 hidden lg:block">
        <div ref={wrap} className="relative">
          <div
            data-me-outline
            className="pointer-events-none absolute -bottom-4 -top-4 right-0 w-[26%] border border-fg bg-fg/[0.05]"
            aria-hidden="true"
          />
          <table className="relative w-full table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[22%]" />
              <col className="w-[26%]" />
              <col className="w-[26%]" />
              <col className="w-[26%]" />
            </colgroup>
            <thead>
              <tr>
                <td />
                {comparison.columns.map((name, c) => (
                  <th key={name} scope="col" className={cx('px-6 pb-6 pt-2 align-bottom', c === ME ? 'display text-4xl' : 'label font-normal text-muted')}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.label} className="border-t border-line">
                  <th scope="row" className="label py-6 pr-6 align-top font-normal text-muted">
                    {row.label}
                  </th>
                  {row.values.map((value, c) => (
                    <td key={c} className={cx('px-6 py-6 align-top text-base leading-snug', c === ME ? 'font-medium text-fg' : 'text-muted')}>
                      {value} <Draft show={row.unconfirmedIndex === c} className="ml-1" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      {/* Phones: one card per option, "Me" first. */}
      <div className="mt-14 space-y-5 lg:hidden">
        {[ME, 0, 1].map((c) => (
          <Reveal key={c} className={cx('border p-6', c === ME ? 'border-fg bg-fg/[0.05]' : 'border-line')}>
            <h3 className={c === ME ? 'display text-4xl' : 'label text-muted'}>{comparison.columns[c]}</h3>
            <dl className="mt-5">
              {comparison.rows.map((row) => (
                <div key={row.label} className="border-t border-line py-3.5">
                  <dt className="label text-muted">{row.label}</dt>
                  <dd className={cx('mt-1.5 text-base leading-snug', c === ME ? 'font-medium' : 'text-muted')}>
                    {row.values[c]} <Draft show={row.unconfirmedIndex === c} className="ml-1" />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 lg:mt-20">
        <p className="display max-w-4xl text-2xl md:text-4xl">{comparison.footnote}</p>
      </Reveal>

      <Reveal className="mt-10 border-t border-line pt-6">
        <p className="label text-muted">Agency prices: sources</p>
        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
          {comparison.sources.map((src) => (
            <li key={src.url}>
              <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 transition-colors hover:text-fg">
                {src.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
