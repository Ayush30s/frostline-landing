import { useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

/**
 * CircularCTA — a premium, agency-style call-to-action.
 *
 * A rounded accent square (with an ↗ arrow) sits inside a ring of infinitely
 * rotating circular SVG text. Everything is GPU-driven (transform / opacity):
 *
 *  - rotation runs off a per-frame motion value, so it NEVER restarts and its
 *    speed eases smoothly between idle and hover (no jump, no jitter)
 *  - magnetic cursor attraction (spring-damped translate toward the pointer)
 *  - center button lifts + brightens + glows on hover; the arrow nudges ↗
 *  - fully reusable: customise `text`, `href`, `accent`, `size`, `ariaLabel`
 *  - accessible: semantic <a> with an aria-label; the ring + arrow are decorative
 *  - honours prefers-reduced-motion (freezes rotation + magnetism)
 */
const IDLE_SPEED = 0.0225 // deg/ms  ≈ 16s per full turn
const HOVER_SPEED = 0.039 // deg/ms  ≈ 9s per full turn

export default function CircularCTA({
  text = "Let's work together • Start your project • ",
  href = '#quote',
  ariaLabel = 'Start your project',
  accent = '#008150',
  size = 'clamp(120px, 15vw, 210px)',
  className = '',
}) {
  const wrapRef = useRef(null)
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  // ---- seamless, speed-easing rotation ----
  const rotate = useMotionValue(0)
  const speed = useRef(reduce ? 0 : IDLE_SPEED)
  const target = useRef(reduce ? 0 : IDLE_SPEED)
  useAnimationFrame((_, delta) => {
    if (reduce) return
    speed.current += (target.current - speed.current) * Math.min(1, delta / 220)
    let next = rotate.get() + speed.current * delta
    if (next >= 360) next -= 360
    rotate.set(next)
  })

  // ---- magnetic cursor attraction ----
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 150, damping: 15, mass: 0.4 })
  const y = useSpring(my, { stiffness: 150, damping: 15, mass: 0.4 })

  const handleMove = (e) => {
    if (reduce) return
    const r = wrapRef.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.28)
    my.set((e.clientY - (r.top + r.height / 2)) * 0.28)
  }
  const handleEnter = () => {
    setHovered(true)
    target.current = HOVER_SPEED
  }
  const handleLeave = () => {
    setHovered(false)
    target.current = IDLE_SPEED
    mx.set(0)
    my.set(0)
  }

  // ---- circular text geometry (generated dynamically) ----
  const FONT = 5.2
  const R = 40
  const C = 2 * Math.PI * R
  const path = `M 50,50 m -${R},0 a ${R},${R} 0 1,1 ${2 * R},0 a ${R},${R} 0 1,1 -${2 * R},0`
  const repeats = Math.max(1, Math.floor((C * 0.98) / (text.length * FONT * 0.62)))
  const ring = text.repeat(repeats)

  return (
    <motion.a
      ref={wrapRef}
      href={href}
      aria-label={ariaLabel}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onMouseMove={handleMove}
      style={{ x, y, '--cta': size, width: 'var(--cta)', height: 'var(--cta)' }}
      className={`group relative grid cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-4 focus-visible:ring-offset-black ${className}`}
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
    >
      {/* background glow */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{ background: `radial-gradient(circle, ${accent}55, transparent 70%)` }}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1.2 : 0.75 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      />

      {/* rotating circular text */}
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ rotate }}>
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <path id="cta-ring-path" d={path} fill="none" />
          </defs>
          <text
            fill="#ffffff"
            style={{ fontFamily: '"Hanken Grotesk", sans-serif', fontSize: `${FONT}px`, fontWeight: 500, letterSpacing: '0.08em' }}
          >
            <textPath href="#cta-ring-path" startOffset="0" textLength={C} lengthAdjust="spacing">
              {ring}
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* center button */}
      <motion.span
        aria-hidden="true"
        className="relative z-10 grid place-items-center rounded-2xl"
        style={{ width: 'calc(var(--cta) * 0.4)', height: 'calc(var(--cta) * 0.4)', background: accent }}
        animate={{
          scale: hovered ? 1.08 : 1,
          filter: hovered ? 'brightness(1.12)' : 'brightness(1)',
          boxShadow: hovered ? `0 20px 45px -14px ${accent}` : '0 0px 0px 0 rgba(0,0,0,0)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      >
        <motion.span
          className="grid place-items-center"
          animate={{ x: hovered ? 2 : 0, y: hovered ? -2 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 14 }}
        >
          <ArrowUpRight
            className="text-white"
            strokeWidth={2.25}
            style={{ width: 'calc(var(--cta) * 0.16)', height: 'calc(var(--cta) * 0.16)' }}
          />
        </motion.span>
      </motion.span>
    </motion.a>
  )
}
