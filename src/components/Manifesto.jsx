import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Cube from './Cube'
import AmbientBackground from './AmbientBackground'

const LAWS = [
  {
    t: 'We do what we promise.',
    hi: 'promise.',
    b: 'Our word is our law. We understand cold-chain logistics inside out, so we never make promises we can’t keep.',
  },
  {
    t: 'Treat every load like our own.',
    hi: 'like our own.',
    b: 'Seafood or wedding cake, vaccines or ice cream — handled the way we’d want ours handled. Careful. Respectful. Every time.',
  },
  {
    t: 'What we do, we do right. Always.',
    hi: 'right. Always.',
    b: 'Half a cold chain is no cold chain. Say yes to a route and it happens right — to our standard, not the minimum.',
  },
  {
    t: 'Every shipment is unique.',
    hi: 'unique.',
    b: 'Different cargo, different window, different rules. We build the run around yours, not the other way round.',
  },
  {
    t: 'Our quote is your invoice.',
    hi: 'your invoice.',
    b: 'Surprise charges don’t exist at Frostline. We know exactly where we start, so we know exactly how we finish.',
  },
  {
    t: 'The cold chain never breaks.',
    hi: 'never breaks.',
    b: 'Temperature logged every 30 seconds, end to end. If a degree slips, you’ll know before we do.',
  },
  {
    t: 'We own the whole chain.',
    hi: 'the whole chain.',
    b: 'Pickup to signed proof of delivery: our people, our reefers, our responsibility. No hand-offs, no finger-pointing.',
  },
  {
    t: 'On time, or we answer for it.',
    hi: 'answer for it.',
    b: 'A late cold load is a lost cold load. We plan for traffic, weather and the dock — so “on time” isn’t luck.',
  },
]

// A single law panel. Green on odd cards; white on even cards — and a white card
// darkens to near-black (the moving "spotlight") when `dark` is true.
function LawCard({ law, i, dark }) {
  const isGreen = i % 2 === 0
  const variant = isGreen ? 'green' : dark ? 'dark' : 'white'

  const bg =
    variant === 'green' ? 'bg-green-500' : variant === 'dark' ? 'bg-[#0e0e0e]' : 'bg-white'
  const titleColor = variant === 'white' ? 'text-ink' : 'text-white'
  const bodyColor =
    variant === 'green' ? 'text-white/80' : variant === 'dark' ? 'text-white/65' : 'text-ink/55'
  const numColor = variant === 'white' ? 'text-ink/15' : 'text-white/25'
  const showArrow = variant === 'green' || variant === 'dark'
  const arrowBtn = variant === 'dark' ? 'bg-green-500 text-white' : 'bg-black/15 text-white'
  const hiCls = variant === 'white' ? 'text-green-600' : 'text-white'

  const hiIdx = law.hi ? law.t.lastIndexOf(law.hi) : -1
  const pre = hiIdx >= 0 ? law.t.slice(0, hiIdx) : law.t
  const hiText = hiIdx >= 0 ? law.hi : ''

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-2xl p-8 [transition:background-color_.5s_cubic-bezier(.22,1,.36,1),color_.5s_cubic-bezier(.22,1,.36,1)] md:p-9 ${bg}`}
    >
      <div>
        <h3
          className={`font-display text-[1.6rem] font-semibold leading-[1.15] tracking-tight transition-colors duration-500 md:text-[2rem] ${titleColor}`}
        >
          {pre}
          {hiText && <span className={`transition-colors duration-500 ${hiCls}`}>{hiText}</span>}
        </h3>
        <p className={`mt-5 text-[15px] font-light leading-relaxed transition-colors duration-500 ${bodyColor}`}>
          {law.b}
        </p>
      </div>
      <div className="mt-8 flex items-end justify-between">
        <span
          className={`grid h-11 w-11 place-items-center rounded-full transition-all duration-500 ${
            showArrow ? `${arrowBtn} opacity-100` : 'opacity-0'
          }`}
        >
          <ArrowUpRight className="h-5 w-5" strokeWidth={1.9} />
        </span>
        <span className={`font-display text-3xl font-semibold tracking-tight transition-colors duration-500 ${numColor}`}>
          #{i + 1}
        </span>
      </div>
    </div>
  )
}

export default function Manifesto() {
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const cardsRef = useRef([])
  const darkRef = useRef(-1)

  const [dist, setDist] = useState(0)
  const [dark, setDark] = useState(-1)
  const [pinned, setPinned] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true
  )

  // Enable the pinned horizontal scroll only on desktop with motion allowed.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setPinned(desktop.matches && !reduce.matches)
    on()
    desktop.addEventListener('change', on)
    reduce.addEventListener('change', on)
    return () => {
      desktop.removeEventListener('change', on)
      reduce.removeEventListener('change', on)
    }
  }, [])

  // Measure how far the track must travel (its overflow past the viewport).
  useEffect(() => {
    if (!pinned) {
      setDist(0)
      return
    }
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      setDist(Math.max(0, track.scrollWidth - window.innerWidth))
    }
    measure()
    const t = setTimeout(measure, 400) // re-measure once fonts/layout settle
    window.addEventListener('resize', measure)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bgX = useTransform(scrollYProgress, [0, 1], ['0%', '-16%'])

  // Moving spotlight: whichever white (even-index) card is closest to the
  // viewport centre gets the dark "in focus" treatment.
  useMotionValueEvent(scrollYProgress, 'change', () => {
    if (!pinned) return
    const mid = window.innerWidth / 2
    let best = -1
    let bd = Infinity
    cardsRef.current.forEach((el, i) => {
      if (!el || i % 2 === 0) return
      const r = el.getBoundingClientRect()
      const c = r.left + r.width / 2
      const d = Math.abs(c - mid)
      if (d < bd) {
        bd = d
        best = i
      }
    })
    const idx = bd < window.innerWidth * 0.2 ? best : -1
    if (idx !== darkRef.current) {
      darkRef.current = idx
      setDark(idx)
    }
  })

  return (
    <section id="laws" className="relative bg-black">
      {/* Intro — scrolls away normally before the band pins */}
      <div className="container-x pt-24 md:pt-40">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow text-white/40">
              <Cube className="h-4 w-4 text-green-500" strokeWidth={9} /> The manifesto
            </p>
            <h2 className="display mt-5 text-[clamp(2.2rem,5vw,4rem)] text-white">
              We move by
              <br />
              our own laws.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-2xl font-semibold leading-snug text-white/75 md:text-3xl lg:pl-10"
          >
            Sounds hard, maybe. It keeps us sharp. We do what we promise.{' '}
            <span className="text-green-500">Period.</span>
          </motion.p>
        </div>
      </div>

      {pinned ? (
        // Desktop: pin the band and scroll the cards right → left.
        <div
          ref={pinRef}
          style={{ height: dist ? `calc(100vh + ${dist}px)` : '100vh' }}
          className="relative mt-16"
        >
          <div className="sticky top-0 flex h-screen items-center overflow-hidden">
            <AmbientBackground frost />
            <motion.span
              style={{ x: bgX }}
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[38vw] font-black leading-none tracking-tighter text-white/[0.03]"
            >
              8&nbsp;LAWS
            </motion.span>

            <motion.div ref={trackRef} style={{ x }} className="relative z-10 flex items-center gap-6 pl-[6vw] pr-[6vw]">
              {LAWS.map((law, i) => (
                <div
                  key={i}
                  id={`law-${i + 1}`}
                  ref={(el) => (cardsRef.current[i] = el)}
                  className="h-[60vh] max-h-[540px] min-h-[420px] w-[360px] shrink-0 lg:w-[400px]"
                >
                  <LawCard law={law} i={i} dark={i === dark} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      ) : (
        // Mobile / reduced-motion: a simple vertical stack of the same cards.
        <div className="container-x mt-14 grid gap-5 pb-24">
          {LAWS.map((law, i) => (
            <div key={i} id={`law-${i + 1}`} className="min-h-[300px]">
              <LawCard law={law} i={i} dark={false} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
