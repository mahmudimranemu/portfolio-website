import type { SlotSize } from '../../lib/media'
import { cx } from './cx'

type Props = { kind?: 'image' | 'video'; label: string; className?: string; quiet?: boolean; hint?: string; size?: SlotSize }

/** Grey box standing in for real media. Replace with <img> / <video> when the asset exists. */
export function Placeholder({ kind = 'image', label, className, quiet = false, hint, size }: Props) {
  const sizeText = size && `${size.width} × ${size.height} px · ${size.ratio}`
  return (
    <div
      role="img"
      aria-label={`Placeholder for ${kind}: ${label}${sizeText ? ` (${sizeText})` : ''}`}
      data-placeholder={kind}
      className={cx(
        'relative grid place-items-center overflow-hidden border border-dashed border-line bg-fg/[0.04] text-muted',
        className,
      )}
    >
      <div className={cx('flex flex-col items-center gap-3 p-4 text-center', quiet && 'opacity-60')}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
          {kind === 'video' ? (
            <>
              <circle cx="14" cy="14" r="12.5" />
              <path d="M11.5 9.5v9l7-4.5-7-4.5Z" />
            </>
          ) : (
            <>
              <rect x="2.5" y="4.5" width="23" height="19" />
              <circle cx="9.5" cy="11" r="2" />
              <path d="m2.5 20 7-6 5 4 4-3 7 5.5" />
            </>
          )}
        </svg>
        <span className="label max-w-[26ch]">
          Placeholder · {label}
        </span>
        {sizeText && <span className="font-mono text-[0.6875rem] normal-case">{sizeText}</span>}
        {hint && <span className="font-mono text-[0.625rem] normal-case opacity-70">{hint}</span>}
      </div>
    </div>
  )
}
