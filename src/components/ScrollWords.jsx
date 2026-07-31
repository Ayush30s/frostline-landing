import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

/**
 * The famous scroll text-reveal: a statement whose words sit dim and light up
 * one by one, scrubbed to scroll position. Each word also brightens + turns
 * accent on hover. Reduced-motion users get the full, static text.
 */
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <span className="mr-[0.28em] inline-block" aria-hidden="true">
      <motion.span
        style={{ opacity }}
        className="inline-block cursor-default transition-[color,opacity] duration-200 hover:!opacity-100 hover:text-green-500"
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function ScrollWords({ text, as: Tag = 'p', className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = String(text).split(' ')

  if (reduce) {
    return <Tag className={className}>{text}</Tag>
  }

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {w}
          </Word>
        )
      })}
    </Tag>
  )
}
