import { useEffect, useRef } from 'react'

/**
 * Magnetic hover: while the cursor is over the element, it eases toward the
 * pointer, then springs back on leave. Transform-only (GPU), rAF-lerped, and
 * fully disabled for touch devices and prefers-reduced-motion.
 *
 * @param {{ strength?: number }} opts  strength 0–1 (how far it pulls)
 * @returns a ref to attach to the target element
 */
export default function useMagnetic({ strength = 0.35 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    let raf = 0
    let curX = 0
    let curY = 0
    let tgtX = 0
    let tgtY = 0

    const tick = () => {
      curX += (tgtX - curX) * 0.2
      curY += (tgtY - curY) * 0.2
      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`
      if (Math.abs(tgtX - curX) > 0.1 || Math.abs(tgtY - curY) > 0.1) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
        if (tgtX === 0 && tgtY === 0) el.style.transform = ''
      }
    }
    const ensure = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      tgtX = (e.clientX - (r.left + r.width / 2)) * strength
      tgtY = (e.clientY - (r.top + r.height / 2)) * strength
      ensure()
    }
    const onEnter = () => {
      el.style.willChange = 'transform'
    }
    const onLeave = () => {
      tgtX = 0
      tgtY = 0
      ensure()
      el.style.willChange = ''
    }

    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
      el.style.transform = ''
      el.style.willChange = ''
    }
  }, [strength])

  return ref
}
