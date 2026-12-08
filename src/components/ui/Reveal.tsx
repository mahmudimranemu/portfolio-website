import { useRef, type ReactNode } from 'react'
import { MQ, gsap, useMotion } from '../../lib/motion'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  /** For content visible on first paint: animates on load instead of on scroll, with no flash. */
  eager?: boolean
}

/** Shared rise + fade. Content is plain and visible without JS or under reduced motion. */
export function Reveal({ children, className, delay = 0, eager = false }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useMotion(ref, (mm) => {
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        ref.current,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: eager ? undefined : { trigger: ref.current, start: 'top 90%', once: true },
        },
      )
    })
  })

  return (
    <div ref={ref} className={className} data-prehide={eager ? '' : undefined}>
      {children}
    </div>
  )
}
