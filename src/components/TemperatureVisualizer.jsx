import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { IceCream, Fish, Snowflake, Croissant } from 'lucide-react'
import GiantWord from './GiantWord'
import SectionHead from './SectionHead'

gsap.registerPlugin(ScrollTrigger)

// Cool neutral tonal ramp (cold = dark, warm = light) — brand black→white, no tan.
const ZONES = [
  { label: 'Ice cream', range: '−25 → −20°C', temp: '−22°C', icon: IceCream, tone: '#1b1b1b' },
  { label: 'Frozen seafood', range: '−20 → −10°C', temp: '−16°C', icon: Fish, tone: '#484848' },
  { label: 'Frozen foods', range: '−10 → 0°C', temp: '−5°C', icon: Snowflake, tone: '#8c8c8c' },
  { label: 'Bakery / pharma', range: '0 → +5°C', temp: '+3°C', icon: Croissant, tone: '#cccccc' },
]

const TICKS = ['−25°C', '−20', '−10', '0', '+5°C']

export default function TemperatureVisualizer() {
  const sectionRef = useRef(null)
  const barRef = useRef(null)
  const [active, setActive] = useState(0)

  // Indicator position + active zone are driven by scroll through the section.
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
    <section ref={sectionRef} className="section-pad relative overflow-clip bg-white text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img src="/images/frost-landscape.jpg" alt="" className="h-full w-full object-cover opacity-[0.07]" />
      </div>
      <GiantWord
        text="PRECISION"
        anim="blur"
        className="bottom-[-6%] right-[-5%] text-[clamp(180px,26vw,440px)] text-black/[0.03]"
      />
      <div className="container-x relative z-10 max-w-5xl">
        <SectionHead label="Temperature control" title="Every degree, accounted for.">
          From −25°C ice cream to +5°C pharma, Frostline transporters hold the exact window your cargo demands —
          and log it every 30 seconds. Scroll to sweep the scale.
        </SectionHead>

        {/* Readout row — the current setpoint updates as you scroll */}
        <div className="mt-14 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-ink/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0a7a66]" /> Current setpoint
            </p>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="relative inline-block overflow-hidden">
                <motion.span
                  key={active}
                  initial={{ y: '0.5em', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-display text-6xl font-semibold tabular-nums leading-none text-ink md:text-7xl"
                >
                  {zone.temp}
                </motion.span>
              </span>
              <motion.span
                key={`${active}-label`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-base font-medium text-ink/50"
              >
                {zone.label}
              </motion.span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink/40">Logged every</p>
            <p className="mt-2 font-display text-4xl font-semibold tabular-nums leading-none text-ink">
              30<span className="text-xl text-ink/45">s</span>
            </p>
          </div>
        </div>

        {/* Thermometer */}
        <div className="relative mt-8">
          {/* bar */}
          <div
            ref={barRef}
            className="relative flex h-16 origin-left overflow-hidden rounded-xl border border-black/[0.06]"
          >
            {ZONES.map((z, i) => (
              <div key={i} className="relative flex-1" style={{ background: z.tone }}>
                {/* active zone lights green */}
                <motion.div
                  className="absolute inset-0 bg-[#0a7a66]"
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
                {i > 0 && <span className="absolute inset-y-0 left-0 w-px bg-white/15" />}
              </div>
            ))}
          </div>

          {/* indicator — white blade, reads on any tone */}
          <motion.div className="pointer-events-none absolute -top-2 -bottom-2 z-10 w-0" style={{ left: indicatorLeft }}>
            <div className="mx-auto h-full w-0.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.28)]" />
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#0a7a66] shadow-[0_0_0_2px_#fff]" />
          </motion.div>

          {/* scale ticks */}
          <div className="mt-3 flex justify-between text-[11px] font-medium tabular-nums text-ink/40">
            {TICKS.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        {/* Zone legend — highlights the zone the indicator is currently in */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {ZONES.map((z, i) => (
            <motion.div
              key={z.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-xl border p-5 transition-colors duration-300 ${
                active === i ? 'border-[#0a7a66] bg-[#0a7a66] text-white' : 'border-black/[0.07] bg-white text-ink'
              }`}
            >
              <z.icon className={`h-6 w-6 ${active === i ? 'text-white' : 'text-ink/70'}`} strokeWidth={1.75} />
              <p className={`mt-4 text-base font-semibold tracking-tight ${active === i ? 'text-white' : 'text-ink'}`}>
                {z.label}
              </p>
              <p className={`mt-1 text-xs font-medium tabular-nums ${active === i ? 'text-white/80' : 'text-ink/45'}`}>
                {z.range}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
