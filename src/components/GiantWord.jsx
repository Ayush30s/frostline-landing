import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { cn } from '../lib/utils'

/**
 * GiantWord — oversized editorial background typography, one per section.
 *
 * Decorative only (aria-hidden), non-interactive, always layered behind content.
 * Two motions:
 *   - Entrance: an IntersectionObserver adds `.gw-in`; `anim` picks the CSS
 *     variant (up | left | right | scale | blur | diag | mask | vertical). Those
 *     variants animate the individual `translate`/`scale`/`filter`/`clip-path`
 *     properties, so they compose cleanly with…
 *   - Drift: a scroll-linked horizontal `x` (via `transform`) that moves the word
 *     across its section as you scroll. `parallax` scales the amount per section.
 *
 * Size / colour / position / rotation are supplied via `className`.
 */
export default function GiantWord({ text, anim = 'up', parallax, className, style }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Scroll-linked horizontal drift. Amount scales with `parallax` (default ~10%).
  const amount = parallax != null ? parseFloat(parallax) * 40 : 10
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : [`${amount}%`, `${-amount}%`])

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={cn('gw', `gw-${anim}`, inView && 'gw-in', className)}
      style={{ x, ...style }}
    >
      {text}
    </motion.div>
  )
}
