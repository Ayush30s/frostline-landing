import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { IceCream, Fish, Snowflake, Croissant } from 'lucide-react'
import GiantWord from './GiantWord'

gsap.registerPlugin(ScrollTrigger)

const ZONES = [
  { label: 'Ice cream', range: '-25 → -20°C', temp: '-22°C', icon: IceCream, tone: '#141414' },
  { label: 'Frozen seafood', range: '-20 → -10°C', temp: '-16°C', icon: Fish, tone: '#4b4b48' },
  { label: 'Frozen foods', range: '-10 → 0°C', temp: '-5°C', icon: Snowflake, tone: '#9b978d' },
  { label: 'Bakery / pharma', range: '0 → +5°C', temp: '+3°C', icon: Croissant, tone: '#d6d6d6' },
]

export default function TemperatureVisualizer() {
  const sectionRef = useRef(null)
  const barRef = useRef(null)
  const [active, setActive] = useState(0)

  // Indicator position is driven by how far you've scrolled through the section.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const indicatorLeft = useTransform(scrollYProgress, [0.25, 0.75], ['6%', '94%'])
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const p = Math.min(1, Math.max(0, (v - 0.25) / 0.5))
    setActive(Math.min(ZONES.length - 1, Math.floor(p * ZONES.length)))
  })

  // Bar grows in once, on enter.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const zone = ZONES[active]

  return (
    <section ref={sectionRef} className="section-pad relative overflow-clip bg-bone text-ink">
      <GiantWord
        text="PRECISION"
        anim="blur"
        className="bottom-[-6%] right-[-5%] text-[clamp(180px,26vw,440px)] text-black/[0.04]"
      />
      <div className="container-x relative z-10 max-w-5xl">
        <div className="max-w-2xl">
          <p className="eyebrow text-ink/40">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Temperature control
          </p>
          <h2 className="display mt-5 text-[clamp(2rem,4.6vw,3.4rem)]">Every degree, accounted for.</h2>
          <p className="mt-5 text-lg text-ink/60">
            From -25°C ice cream to +5°C pharma, Frostline transporters hold the exact window your cargo demands —
            and log it every 30 seconds. Scroll to sweep the scale.
          </p>
        </div>

        {/* Thermometer */}
        <div className="relative mt-16">
          {/* readout that rides the indicator */}
          <motion.div className="absolute -top-14 z-20" style={{ left: indicatorLeft }}>
            <div className="-translate-x-1/2 whitespace-nowrap rounded-md bg-green-500 px-3 py-1.5 text-sm font-semibold text-white shadow-soft">
              {zone.temp}
            </div>
          </motion.div>

          {/* bar */}
          <div ref={barRef} className="flex h-14 origin-left overflow-hidden rounded-lg">
            {ZONES.map((z, i) => (
              <div key={i} className="flex-1" style={{ background: z.tone }} />
            ))}
          </div>

          {/* indicator */}
          <motion.div className="absolute -top-2 -bottom-2 z-10 w-0" style={{ left: indicatorLeft }}>
            <div className="mx-auto h-full w-1.5 -translate-x-1/2 bg-green-500 shadow-[0_0_0_2px_#141414]" />
          </motion.div>
        </div>

        {/* Zone legend — highlights the zone the indicator is currently in */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {ZONES.map((z, i) => (
            <div
              key={z.label}
              className={`rounded-xl border p-5 transition-colors duration-300 ${
                active === i ? 'border-green-500 bg-green-500 text-white' : 'border-black/[0.07] bg-white text-ink'
              }`}
            >
              <z.icon className={`h-6 w-6 ${active === i ? 'text-white' : 'text-ink/70'}`} strokeWidth={1.75} />
              <p className={`mt-4 text-base font-semibold tracking-tight ${active === i ? 'text-white' : 'text-ink'}`}>
                {z.label}
              </p>
              <p className={`mt-1 text-xs font-medium ${active === i ? 'text-white/80' : 'text-ink/45'}`}>{z.range}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
