import { useEffect, useRef } from 'react'

/**
 * 3D tilt: the element rotates toward the cursor (with a slight lift) while
 * hovered, easing back to flat on leave. Transform-only, rAF-lerped, disabled
 * for touch devices and prefers-reduced-motion.
 *
 * @param {{ max?: number, scale?: number }} opts  max tilt in deg, hover scale
 * @returns a ref to attach to the target element
 */
export default function useTilt({ max = 7, scale = 1.02 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    let raf = 0
    let crx = 0
    let cry = 0
    let cs = 1
    let trx = 0
    let try_ = 0
    let ts = 1

    const tick = () => {
      crx += (trx - crx) * 0.15
      cry += (try_ - cry) * 0.15
      cs += (ts - cs) * 0.15
      el.style.transform = `perspective(900px) rotateX(${crx.toFixed(2)}deg) rotateY(${cry.toFixed(
        2
      )}deg) scale(${cs.toFixed(3)})`
      if (Math.abs(trx - crx) > 0.03 || Math.abs(try_ - cry) > 0.03 || Math.abs(ts - cs) > 0.002) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
        if (ts === 1) el.style.transform = ''
      }
    }
    const ensure = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      trx = -py * max * 2
      try_ = px * max * 2
      ts = scale
      ensure()
    }
    const onEnter = () => {
      el.style.willChange = 'transform'
    }
    const onLeave = () => {
      trx = 0
      try_ = 0
      ts = 1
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
  }, [max, scale])

  return ref
}
