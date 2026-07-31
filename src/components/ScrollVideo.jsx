import { useEffect, useRef, useState } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'

/**
 * Scroll-scrubbed video. The section is pinned while the video's currentTime is
 * driven by scroll progress (eased in a rAF for smooth playback in both
 * directions). Falls back to a static poster frame on touch devices, reduced
 * motion, or a load error — where per-frame seeking is unreliable or unwanted.
 */
export default function ScrollVideo({ src, poster, heightVh = 200, overlay = null, children }) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const targetRef = useRef(0)
  const [dur, setDur] = useState(0)
  const [mode, setMode] = useState('video') // 'video' | 'static'

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarse || reduce) setMode('static')
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (mode !== 'video' || !dur) return
    targetRef.current = Math.min(dur, Math.max(0, p * dur))
  })

  // Ease currentTime toward the scroll target (smooths both scrub directions).
  useEffect(() => {
    if (mode !== 'video' || !dur) return
    let raf = 0
    const tick = () => {
      const v = videoRef.current
      if (v) {
        const cur = v.currentTime
        const diff = targetRef.current - cur
        if (Math.abs(diff) > 0.012) {
          try {
            v.currentTime = cur + diff * 0.2
          } catch (e) {
            /* seeking may throw before the buffer is ready — ignore */
          }
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [mode, dur])

  if (mode === 'static') {
    return (
      <section className="relative overflow-hidden bg-black">
        <div className="min-h-[56vh] w-full bg-cover bg-center" style={{ backgroundImage: `url(${poster})` }} />
        {overlay}
        <div className="absolute inset-0">{children}</div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} style={{ height: `${heightVh}vh` }} className="relative bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 0)}
          onError={() => setMode('static')}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {overlay}
        <div className="absolute inset-0">{children}</div>
      </div>
    </section>
  )
}
