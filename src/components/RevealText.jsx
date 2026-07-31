import { Fragment } from 'react'
import { motion } from 'framer-motion'

/**
 * Split-text reveal. `by="word"` (default) rises each word in; `by="char"`
 * cascades character by character while keeping whole words unbreakable across
 * line wraps. Reveals on scroll-into-view. Accessible — the full string is
 * exposed via aria-label and the animated fragments are aria-hidden. Layout-safe
 * (no clipping) so it works with tight display leading, and it honours
 * prefers-reduced-motion via the app-level MotionConfig.
 */
const wordParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.03 } },
}
const wordVar = {
  hidden: { opacity: 0, y: '0.5em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

// char mode: parent staggers words, each word staggers its characters.
const charParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.03 } },
}
const charWord = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025 } },
}
const charVar = {
  hidden: { opacity: 0, y: '0.45em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
}

export default function RevealText({ text, as: Tag = 'span', className = '', amount = 0.5, by = 'word' }) {
  const words = String(text).split(' ')
  const isChar = by === 'char'

  return (
    <Tag className={className}>
      <motion.span
        variants={isChar ? charParent : wordParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount }}
        aria-label={text}
        className="inline"
      >
        {isChar
          ? words.map((w, wi) => (
              <Fragment key={wi}>
                <motion.span variants={charWord} aria-hidden="true" className="inline-block whitespace-nowrap">
                  {[...w].map((c, ci) => (
                    <motion.span key={ci} variants={charVar} className="inline-block">
                      {c}
                    </motion.span>
                  ))}
                </motion.span>
                {wi < words.length - 1 ? ' ' : ''}
              </Fragment>
            ))
          : words.map((w, i) => (
              <motion.span key={i} variants={wordVar} aria-hidden="true" className="inline-block whitespace-pre">
                {w}
                {i < words.length - 1 ? ' ' : ''}
              </motion.span>
            ))}
      </motion.span>
    </Tag>
  )
}
