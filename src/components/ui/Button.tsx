import { useRef, type ComponentProps, type MouseEvent } from 'react'
import { createLink } from '@tanstack/react-router'
import { askEmu } from '../../lib/askEmu'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { cx } from './cx'

type Variant = 'primary' | 'ghost'

export function buttonClass(variant: Variant = 'primary', className?: string) {
  return cx(
    'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 will-change-transform',
    variant === 'primary' && 'bg-fg text-bg hover:bg-fg/85',
    variant === 'ghost' && 'border border-line text-fg hover:border-fg',
    className,
  )
}

type Props = ComponentProps<'a'> & { variant?: Variant }

/** Anchor styled as a button, with a gentle magnetic hover on desktop pointers. */
export function Button({ variant = 'primary', className, children, ref, ...rest }: Props) {
  const local = useRef<HTMLAnchorElement | null>(null)

  useMotion(local, (mm) => {
    mm.add(MQ.finePointer, () => {
      const el = local.current
      if (!el) return
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * 0.25)
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35)
      }
      const leave = () => {
        xTo(0)
        yTo(0)
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    })
  })

  return (
    <a
      {...rest}
      ref={(node) => {
        local.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      className={buttonClass(variant, className)}
    >
      {children}
    </a>
  )
}

/** Same button, for typed in-app routes. */
export const ButtonLink = createLink(Button)

/**
 * Click handler for "Book A Call": opens the Ask Emu chat instead of navigating. A modified click
 * (new tab, etc.) and visitors without JavaScript still reach the /contact page.
 */
export function openBookCall(cta: string) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    askEmu.open({ intent: 'book', cta })
  }
}

/** "Book a call" button: links to /contact, opens Ask Emu on a normal click. */
export function BookCallButton({ label = 'Book a call', variant = 'primary', className }: { label?: string; variant?: Variant; className?: string }) {
  return (
    <ButtonLink to="/contact" variant={variant} className={className} onClick={openBookCall(label)}>
      {label}
    </ButtonLink>
  )
}
