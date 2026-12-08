import { useRef } from 'react'
import { MQ, gsap, useMotion } from '../../lib/motion'
import { cx } from './cx'

// One 100 × 100 tile of an eight-point star lattice (two interlaced squares, with
// arms reaching to the tile edges and corners so neighbouring tiles join up).
const S = 26 // half side of each square
const R = +(S * Math.SQRT2).toFixed(2) // distance from centre to a star point
const a = 50 - S
const b = 50 + S
const lo = +(50 - R).toFixed(2)
const hi = +(50 + R).toFixed(2)
const TILE = [
  `M${a} ${a}H${b}V${b}H${a}Z`,
  `M50 ${lo}L${hi} 50L50 ${hi}L${lo} 50Z`,
  `M50 0V${lo}M50 ${hi}V100M0 50H${lo}M${hi} 50H100`,
  `M0 0L${a} ${a}M100 0L${b} ${a}M100 100L${b} ${b}M0 100L${a} ${b}`,
].join('')

const COLS = 12
const ROWS = 8

/**
 * Hero background: the pattern draws itself in line by line on load, where the home page fades in its video.
 * Without JS or under reduced motion it is simply shown, fully drawn.
 */
export function PatternField({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useMotion(ref, (mm) => {
    mm.add(MQ.motion, () => {
      gsap.set(ref.current, { autoAlpha: 1 })
      gsap.fromTo(
        '[data-tile]',
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 2.4,
          ease: 'power2.inOut',
          stagger: { each: 0.035, grid: [ROWS, COLS], from: 'end' },
          delay: 0.3,
        },
      )
    })
  })

  const tiles = []
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      tiles.push(
        <path key={`${x}-${y}`} data-tile d={TILE} transform={`translate(${x * 100} ${y * 100})`} pathLength={1} strokeDasharray={1} />,
      )
    }
  }

  return (
    <div ref={ref} data-prehide="" className={cx('pointer-events-none', className)} aria-hidden="true">
      <svg
        viewBox={`0 0 ${COLS * 100} ${ROWS * 100}`}
        preserveAspectRatio="xMaxYMid slice"
        className="h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeLinejoin="round"
      >
        {tiles}
      </svg>
    </div>
  )
}
