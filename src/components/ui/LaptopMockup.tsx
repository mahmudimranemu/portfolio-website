import { cx } from './cx'
import { Placeholder } from './Placeholder'

export function LaptopMockup({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cx('mx-auto w-full max-w-4xl', className)}>
      <div className="rounded-t-2xl border border-line bg-bg p-2 md:p-3">
        <div className="mx-auto mb-2 size-1.5 rounded-full bg-line md:mb-3" aria-hidden="true" />
        <Placeholder kind="video" label={label} className="aspect-[16/10] w-full" />
      </div>
      <div className="relative -mx-[4%] h-3 rounded-b-xl border border-t-0 border-line bg-bg md:h-4" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-1 w-1/6 -translate-x-1/2 rounded-b bg-line" />
      </div>
    </div>
  )
}
