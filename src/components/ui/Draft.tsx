import { site } from '../../content/site'
import { cx } from './cx'

/** Visible tag for content that is not yet confirmed. Hidden when flags.showDraftMarkers is off. */
export function Draft({ show = true, className, children = 'To confirm' }: { show?: boolean; className?: string; children?: string }) {
  if (!show || !site.flags.showDraftMarkers) return null
  return (
    <span
      data-draft
      className={cx(
        'label inline-block border border-dashed border-current px-1.5 py-0.5 align-middle text-[0.625rem] opacity-80',
        className,
      )}
    >
      {children}
    </span>
  )
}
