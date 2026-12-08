import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

declare global {
  interface Window {
    /** Set once client-side motion has initialised; read by the failsafe in the head script. */
    __motion?: boolean
  }
}

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

const NO_REDUCE = '(prefers-reduced-motion: no-preference)'

/** Media queries shared by every animation. All of them are off under reduced motion. */
export const MQ = {
  motion: NO_REDUCE,
  /** Pinning needs width for the horizontal flow and height for the pinned content to fit. */
  pin: `(min-width: 1024px) and (min-height: 800px) and ${NO_REDUCE}`,
  noPin: `(not ((min-width: 1024px) and (min-height: 800px))) and ${NO_REDUCE}`,
  finePointer: `(hover: hover) and (pointer: fine) and ${NO_REDUCE}`,
} as const

/**
 * Runs `setup` client-side with a gsap.matchMedia scoped to `scope`.
 * Everything created inside is reverted on unmount or when a query stops matching,
 * so content returns to its plain, fully visible state.
 */
export function useMotion(scope: RefObject<Element | null>, setup: (mm: gsap.MatchMedia) => void) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia(scope)
      setup(mm)
      return () => mm.revert()
    },
    { scope },
  )
}

/** Inline head script: enables pre-hiding of above-the-fold elements, with a failsafe if JS never boots. */
export const motionBootScript = `(function(){var d=document.documentElement;if(window.matchMedia('${NO_REDUCE}').matches){d.classList.add('motion');setTimeout(function(){if(!window.__motion)d.classList.remove('motion')},4000)}})()`

export { gsap, ScrollTrigger }
