import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useCountUp } from '../hooks/useCountUp'
import AmbientBackground from './AmbientBackground'

const STATS = [
  { value: 500, decimals: 0, suffix: '+', label: 'Verified transporters' },
  { value: 50, decimals: 0, suffix: 'K+', label: 'Cold deliveries' },
  { value: 99.8, decimals: 1, suffix: '%', label: 'Temp compliance' },
  { value: 4.9, decimals: 1, suffix: '', label: 'Average rating' },
]

function Stat({ value, decimals, suffix, label, start, index }) {
  const n = useCountUp(value, 2000, start)
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-xl border border-white/10 bg-[#0d0d0d] p-6 transition-colors duration-300 hover:border-green-500 hover:bg-green-500 md:p-7"
    >
      <p className="font-display text-4xl font-semibold leading-none tracking-tight text-white md:text-6xl">
        {n.toFixed(decimals)}
        <span className="text-white/25 transition-colors duration-300 group-hover:text-white/60">{suffix}</span>
      </p>
      <p className="mt-4 text-sm font-medium text-white/40 transition-colors duration-300 group-hover:text-white/85">
        {label}
      </p>
    </motion.div>
  )
}

export default function StatsBar() {
  const ref = useRef(null)
  const [start, setStart] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden bg-black py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img src="/images/fleet-truck.jpg" alt="" className="h-full w-full object-cover opacity-[0.12]" />
        <div className="absolute inset-0 bg-black/70" />
      </div>
      <AmbientBackground />
      <div className="container-x relative z-10">
        <p className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-white/40">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Facts &amp; figures
        </p>
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Stat key={s.label} {...s} start={start} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
