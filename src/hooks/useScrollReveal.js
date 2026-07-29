import { useEffect, useRef, useState } from 'react'

/**
 * Reveal-on-scroll hook backed by IntersectionObserver.
 * Returns [ref, inView] — attach ref to the element you want to observe.
 *
 * Default behaviour: fires once, when ~15% of the element is visible.
 */
export function useScrollReveal({ threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.unobserve(el)
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}

export default useScrollReveal
