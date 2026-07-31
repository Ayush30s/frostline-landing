import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Cube from './Cube'

/**
 * Premium intro loader: brand mark + counter fill, then a split-panel reveal
 * (top half up, bottom half down) that unveils the hero. Runs once on load.
 * Under prefers-reduced-motion it simply doesn't render.
 */
export default function Loader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDone(true)
      return
    }
    document.documentElement.classList.add('is-loading')

    let raf = 0
    let start = 0
    const DUR = 1500
    const step = (t) => {
      if (!start) start = t
      const p = Math.min(1, (t - start) / DUR)
      const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(step)
      else raf = requestAnimationFrame(() => setTimeout(() => setDone(true), 320))
    }
    raf = requestAnimationFrame(step)
    // Failsafe: never trap the page if rAF is throttled/paused (backgrounded tab).
    const failsafe = setTimeout(() => setDone(true), 2600)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      clearTimeout(failsafe)
      document.documentElement.classList.remove('is-loading')
    }
  }, [])

  useEffect(() => {
    if (done) document.documentElement.classList.remove('is-loading')
  }, [done])

  const panelTween = { duration: 0.9, ease: [0.76, 0, 0.24, 1] }

  return (
    <AnimatePresence>
      {!done && (
        <motion.div key="loader" className="fixed inset-0 z-[100]">
          {/* Split panels part on exit to reveal the page */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-black"
            exit={{ y: '-100%', transition: panelTween }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-black"
            exit={{ y: '100%', transition: panelTween }}
          />

          {/* Centre content fades before the panels split */}
          <motion.div
            className="absolute inset-0 z-[1] grid place-items-center"
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3"
              >
                <Cube className="h-8 w-8 text-white" accent />
                <span className="font-display text-2xl font-black tracking-tight text-white">FROSTLINE</span>
              </motion.div>
              <div className="mt-8 h-px w-56 overflow-hidden bg-white/15">
                <motion.div className="h-full bg-green-500" style={{ width: `${count}%` }} />
              </div>
              <div className="mt-4 font-display text-sm font-semibold tabular-nums text-white/40">{count}%</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
