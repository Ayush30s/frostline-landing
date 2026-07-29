import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Cube from './Cube'

const ITEMS = [
  'We do what we promise',
  'The cold chain never breaks',
  'Our quote is your invoice',
  'Logged every 30 seconds',
  'No surprises. Period',
]

export default function Ticker() {
  const loop = [...ITEMS, ...ITEMS] // two identical halves → seamless wrap
  const innerRef = useRef(null)
  const [half, setHalf] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (innerRef.current) setHalf(innerRef.current.scrollWidth / 2)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // Position is driven by scroll: it advances only while you scroll, and
  // wraps within one half-width so the loop stays seamless.
  const { scrollY } = useScroll()
  const x = useTransform(scrollY, (v) => (half ? -(((v * 0.7) % half)) : 0))

  return (
    <div className="overflow-hidden border-y border-black bg-green-500 py-4">
      <motion.div ref={innerRef} style={{ x }} className="flex w-max items-center whitespace-nowrap">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 text-white">
            <span className="font-display text-xl font-black uppercase tracking-tight md:text-2xl">{t}</span>
            <Cube className="h-4 w-4 shrink-0 text-white/60" strokeWidth={9} />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
