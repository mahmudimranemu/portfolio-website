import { cx } from './cx'
import { Placeholder } from './Placeholder'

export function PhoneMockup({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cx('mx-auto w-full max-w-[15rem] rounded-[2.25rem] border border-line bg-bg p-2', className)}>
      <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-line" aria-hidden="true" />
      <Placeholder label={label} className="aspect-[9/18] w-full rounded-[1.6rem]" />
    </div>
  )
}
