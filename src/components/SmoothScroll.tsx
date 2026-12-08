import { useEffect } from 'react'
import Lenis from 'lenis'
import { MQ, ScrollTrigger, gsap } from '../lib/motion'

/** Lenis smooth scrolling, driven by the GSAP ticker. Skipped under reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    window.__motion = true
    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    if (!window.matchMedia(MQ.motion).matches) return

    const lenis = new Lenis({ anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return null
}
