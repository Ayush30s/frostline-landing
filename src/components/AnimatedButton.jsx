import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { cn } from '../lib/utils'

/**
 * AnimatedButton — one premium interaction for every CTA in the app.
 *
 *  hover : scale 1.04 + lift 2px (spring) · brighter border + stronger glow (250ms)
 *  tap   : scale 0.97 (120ms)
 *  glow  : soft coloured glow (box-shadow) that intensifies on hover, plus a
 *          radial glow that follows the cursor inside the button
 *  shine : a white gradient sweeps left→right on hover (~700ms), clipped
 *  magnet: content eases toward the cursor (max ~4px)
 *  text  : letter-spacing opens + rises 1px on hover
 *
 * Transform/opacity only (GPU, no layout shift). Fully disabled under
 * prefers-reduced-motion; keyboard focus ring preserved. Render as a <button>
 * (default) or <a> via `as`; extra props (href, type, onClick…) pass through.
 */
const VARIANT = {
  green: 'bg-green-500 text-white border-green-300/40 hover:border-green-200/70',
  ink: 'bg-ink text-white border-white/15 hover:border-white/40',
  white: 'bg-white text-ink border-black/10 hover:border-black/30',
  outline: 'bg-transparent text-white border-white/25 hover:border-white/55',
}
const GLOW = {
  green: 'rgba(0,168,103,0.55)',
  ink: 'rgba(255,255,255,0.20)',
  white: 'rgba(255,255,255,0.55)',
  outline: 'rgba(0,168,103,0.45)',
}
const spring = { type: 'spring', stiffness: 420, damping: 24, mass: 0.6 }

export default function AnimatedButton({ as = 'button', variant = 'green', className, children, ...rest }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const MotionTag = motion[as] || motion.button

  // magnetic content translate (max ~4px)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const cx = useSpring(mx, { stiffness: 300, damping: 18, mass: 0.4 })
  const cy = useSpring(my, { stiffness: 300, damping: 18, mass: 0.4 })

  // cursor-following glow position (%)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glow = useTransform(
    [gx, gy],
    ([x, y]) => `radial-gradient(150px circle at ${x}% ${y}%, ${GLOW[variant]}, transparent 62%)`
  )

  const onMove = (e) => {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    mx.set((px - 0.5) * 8)
    my.set((py - 0.5) * 8)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
    gx.set(50)
    gy.set(50)
  }

  return (
    <MotionTag
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ '--glow': GLOW[variant] }}
      className={cn(
        'anim-btn group relative inline-flex cursor-pointer select-none items-center justify-center gap-2 overflow-hidden rounded-full border px-7 py-3 text-sm font-semibold',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
        VARIANT[variant],
        className
      )}
      whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
      whileTap={reduce ? undefined : { scale: 0.97, transition: { duration: 0.12 } }}
      transition={spring}
      {...rest}
    >
      {/* cursor-following glow */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glow }}
        />
      )}
      {/* shine sweep */}
      {!reduce && <span aria-hidden="true" className="anim-btn-shine pointer-events-none absolute inset-0" />}
      {/* content — magnetic + text micro-motion */}
      <motion.span
        style={reduce ? undefined : { x: cx, y: cy }}
        className="relative z-10 inline-flex items-center gap-2"
      >
        <span className="anim-btn-text inline-flex items-center gap-2">{children}</span>
      </motion.span>
    </MotionTag>
  )
}
