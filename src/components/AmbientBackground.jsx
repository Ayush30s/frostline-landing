import { useEffect, useRef } from 'react'

/**
 * Ambient background layer for dark sections: slow-drifting cool blue-green
 * ("refrigeration") aurora blobs (CSS keyframes, GPU) plus an optional sparse
 * frost-particle canvas. Purely
 * decorative and pointer-transparent. Blobs freeze under reduced-motion (global
 * rule); the frost canvas is skipped entirely there and paused when off-screen.
 */
const BLOBS = [
  {
    width: '46vw',
    height: '46vw',
    left: '-8%',
    top: '-12%',
    background: 'radial-gradient(circle at 30% 30%, rgba(22,170,150,0.20), transparent 60%)',
    animation: 'ambDrift1 26s ease-in-out infinite',
  },
  {
    width: '52vw',
    height: '52vw',
    right: '-14%',
    top: '4%',
    background: 'radial-gradient(circle at 60% 40%, rgba(52,146,190,0.16), transparent 62%)',
    animation: 'ambDrift2 32s ease-in-out infinite',
  },
  {
    width: '40vw',
    height: '40vw',
    left: '22%',
    bottom: '-20%',
    background: 'radial-gradient(circle at 50% 50%, rgba(30,180,165,0.13), transparent 60%)',
    animation: 'ambDrift3 30s ease-in-out infinite',
  },
]

export default function AmbientBackground({ frost = false, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!frost) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let running = true
    let parts = []

    const build = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      dpr = Math.min(2, window.devicePixelRatio || 1)
      w = canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      h = canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      const count = Math.min(70, Math.floor((rect.width * rect.height) / 26000))
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.5 + 0.4) * dpr,
        s: (Math.random() * 0.35 + 0.12) * dpr,
        a: Math.random() * 0.4 + 0.15,
        ph: Math.random() * Math.PI * 2,
      }))
    }
    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#ffffff'
      for (const p of parts) {
        p.y += p.s
        p.x += Math.sin(p.y / (40 * dpr) + p.ph) * 0.25 * dpr
        if (p.y > h + 4) {
          p.y = -4
          p.x = Math.random() * w
        }
        ctx.globalAlpha = p.a
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, 6.2832)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }

    build()
    draw()
    const onResize = () => build()
    window.addEventListener('resize', onResize)

    // Pause the loop while the section is off-screen.
    const io = new IntersectionObserver(
      ([e]) => {
        running = e.isIntersecting
        if (running && !raf) raf = requestAnimationFrame(draw)
        else if (!running && raf) {
          cancelAnimationFrame(raf)
          raf = 0
        }
      },
      { threshold: 0 }
    )
    io.observe(canvas)

    return () => {
      running = false
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      io.disconnect()
    }
  }, [frost])

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {BLOBS.map((style, i) => (
        <div key={i} className="amb-blob" style={style} />
      ))}
      {frost && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />}
    </div>
  )
}
