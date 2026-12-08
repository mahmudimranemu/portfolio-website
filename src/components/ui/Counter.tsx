import { useRef } from 'react'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { cx } from './cx'
import { Draft } from './Draft'
import { Reveal } from './Reveal'

/** Counts up from 0 when scrolled into view. The final value is in the HTML from the start. */
const format = (v: number, decimals: number) =>
  v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

export function Counter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
}: {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useMotion(ref, (mm) => {
    mm.add(MQ.motion, () => {
      const el = ref.current
      if (!el) return
      const state = { v: 0 }
      el.textContent = format(0, decimals)
      gsap.to(state, {
        v: value,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          el.textContent = format(state.v, decimals)
        },
      })
      return () => {
        el.textContent = format(value, decimals)
      }
    })
  })

  return (
    <span className={className}>
      {prefix}
      <span ref={ref}>{format(value, decimals)}</span>
      {suffix}
    </span>
  )
}

type Stat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string; sample?: boolean }

/** Row of large counters with their labels. Sample figures carry a visible "Sample" tag. */
export function CounterList({ items, className, tag = 'Sample' }: { items: ReadonlyArray<Stat>; className?: string; tag?: string }) {
  return (
    <dl className={cx('grid gap-10 md:grid-cols-2 md:gap-6', items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4', className)}>
      {items.map((c) => (
        <Reveal key={c.label} className="flex flex-col-reverse justify-end border-t border-line pt-5">
          <dt className="mt-2 max-w-[30ch] text-sm leading-relaxed text-muted">
            {c.label} <Draft show={!!c.sample} className="ml-1">{tag}</Draft>
          </dt>
          <dd className="display whitespace-nowrap font-mono text-6xl tabular-nums md:text-7xl">
            <Counter value={c.value} prefix={c.prefix} suffix={c.suffix} decimals={c.decimals} />
          </dd>
        </Reveal>
      ))}
    </dl>
  )
}
