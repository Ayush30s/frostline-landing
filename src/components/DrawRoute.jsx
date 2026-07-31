import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * A delivery route that draws itself as the section scrolls through view:
 * the pickup pin scales in, a green line strokes across (scroll-linked
 * pathLength), and the drop-off pin lands as it completes.
 */
export default function DrawRoute({ className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  const startPin = useTransform(scrollYProgress, [0, 0.08], [0, 1])
  const endPin = useTransform(scrollYProgress, [0.9, 1], [0, 1])

  const d = 'M8,40 C 300,0 500,80 700,40 T 1192,40'

  return (
    <div ref={ref} className={className}>
      <svg viewBox="0 0 1200 80" fill="none" className="w-full" aria-hidden="true">
        {/* faint dashed base track */}
        <path d={d} stroke="currentColor" strokeOpacity="0.14" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
        {/* the drawn route */}
        <motion.path
          d={d}
          stroke="#00A867"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        {/* pickup */}
        <motion.circle cx="8" cy="40" r="7" fill="#00A867" style={{ scale: startPin }} transformOrigin="8px 40px" />
        {/* drop-off */}
        <motion.circle cx="1192" cy="40" r="7" fill="#00A867" style={{ scale: endPin }} transformOrigin="1192px 40px" />
        <motion.circle
          cx="1192"
          cy="40"
          r="13"
          fill="none"
          stroke="#00A867"
          strokeWidth="2"
          style={{ scale: endPin, opacity: endPin }}
          transformOrigin="1192px 40px"
        />
      </svg>
    </div>
  )
}
