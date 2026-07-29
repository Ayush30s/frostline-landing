import { useEffect, useRef, useState } from 'react'

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

/**
 * Animate a number from 0 to `target` using requestAnimationFrame + easeOutExpo.
 * The animation only runs once, and only after `start` becomes true
 * (wire `start` up to an IntersectionObserver so it fires in-viewport).
 */
export function useCountUp(target, duration = 2000, start = false) {
  const [value, setValue] = useState(0)
  const frame = useRef(0)
  const hasRun = useRef(false)

  useEffect(() => {
    if (!start || hasRun.current) return
    hasRun.current = true

    let startTime = null
    const tick = (now) => {
      if (startTime === null) startTime = now
      const progress = Math.min((now - startTime) / duration, 1)
      setValue(target * easeOutExpo(progress))
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }

    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [start, target, duration])

  return value
}

export default useCountUp
