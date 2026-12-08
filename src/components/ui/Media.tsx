import { media, sizeFor, type SlotSize } from '../../lib/media'
import { cx } from './cx'
import { Placeholder } from './Placeholder'

type Props = {
  /** "<page folder>/<file name without extension>", e.g. "real-estate/hero-render". */
  slot: string
  label: string
  className?: string
  kind?: 'image' | 'video'
  /** What to show when no file has been uploaded for this slot yet. */
  fallback?: 'placeholder' | 'none'
  /** Above-the-fold media loads straight away instead of lazily. */
  eager?: boolean
  /** Export size shown on the placeholder. Defaults to the slot's entry in slotSizes (src/lib/media.ts). */
  size?: SlotSize
}

/** An uploaded image or video from images/<slot>.*, or a labelled placeholder until one exists. */
export function Media({ slot, label, className, kind = 'image', fallback = 'placeholder', eager = false, size }: Props) {
  const file = media(slot)
  if (!file) {
    if (fallback === 'none') return null
    return <Placeholder kind={kind} label={label} hint={`images/${slot}.jpg`} size={size ?? sizeFor(slot)} className={className} />
  }
  if (file.kind === 'video') {
    return (
      <video
        src={file.src}
        autoPlay
        muted
        loop
        playsInline
        preload={eager ? 'auto' : 'metadata'}
        aria-label={label}
        className={cx('object-cover', className)}
      />
    )
  }
  return (
    <img
      src={file.src}
      alt={label}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={cx('object-cover', className)}
    />
  )
}
