import type { ReactNode } from 'react'
import { cx } from './cx'
import { Reveal } from './Reveal'

type Props = { index?: string; label: string; children: ReactNode; className?: string; as?: 'h1' | 'h2' }

export function SectionHeading({ index, label, children, className, as: Tag = 'h2' }: Props) {
  return (
    <Reveal className={cx('max-w-5xl', className)}>
      <p className="label text-muted">
        {index && <span className="mr-3">{index}</span>}
        {label}
      </p>
      <Tag className="display mt-5 text-[clamp(2.125rem,5.6vw,4.75rem)]">{children}</Tag>
    </Reveal>
  )
}
