import { useEffect, useRef, useState } from 'react'
import { cn } from '../lib/utils'

/**
 * GiantWord — oversized editorial background typography, one per section.
 *
 * Decorative only (aria-hidden), non-interactive, always layered behind content.
 * Entrance is scroll-triggered: an IntersectionObserver adds `.gw-in` when the
 * word enters the viewport, and the `anim` prop selects the CSS entrance variant
 * (up | left | right | scale | blur | diag | mask | vertical).
 *
 * Size / colour / position / rotation are supplied via `className` so every
 * section can look different while sharing one system.
 */
export default function GiantWord({ text, anim = 'up', parallax, className, style }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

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

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('gw', `gw-${anim}`, inView && 'gw-in', className)}
      style={style}
      {...(parallax != null ? { 'data-parallax': String(parallax) } : {})}
    >
      {text}
    </div>
  )
}
