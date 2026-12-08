import type { ReactNode, Ref } from 'react'
import { cx } from './cx'

type Props = {
  id?: string
  tone?: 'dark' | 'light'
  className?: string
  innerClassName?: string
  ref?: Ref<HTMLElement>
  children: ReactNode
}

export function Section({ id, tone = 'light', className, innerClassName, ref, children }: Props) {
  return (
    <section
      id={id}
      ref={ref}
      className={cx(`tone-${tone}`, 'scroll-mt-16 border-t border-line bg-bg text-fg', className)}
    >
      <div className={cx('mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36', innerClassName)}>{children}</div>
    </section>
  )
}
