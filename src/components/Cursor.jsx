import { useEffect, useRef } from 'react'

/**
 * A subtle trailing cursor ring (the native cursor stays visible). It lerps
 * toward the pointer, grows over interactive elements, and shrinks on press.
 * Rendered once at the app root. No-op on touch / reduced-motion.
 */
export default function Cursor() {
  const ringRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const ring = ringRef.current
    if (!ring) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0
    let seen = false

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`
      raf = Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1 ? requestAnimationFrame(loop) : 0
    }
    const ensure = () => {
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (!seen) {
        seen = true
        ring.style.opacity = '1'
      }
      ensure()
    }
    const interactive = 'a, button, input, textarea, select, label, [data-cursor], [role="button"]'
    const onOver = (e) => {
      if (e.target.closest?.(interactive)) ring.classList.add('is-active')
    }
    const onOut = (e) => {
      if (e.target.closest?.(interactive)) ring.classList.remove('is-active')
    }
    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')
    const onLeaveDoc = () => {
      ring.style.opacity = '0'
    }
    const onEnterDoc = () => {
      if (seen) ring.style.opacity = '1'
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mouseout', onOut, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeaveDoc)
    document.addEventListener('mouseenter', onEnterDoc)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mouseout', onOut)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeaveDoc)
      document.removeEventListener('mouseenter', onEnterDoc)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" style={{ opacity: 0 }} />
}
