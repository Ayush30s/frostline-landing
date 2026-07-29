import { motion } from 'framer-motion'
import Cube from './Cube'
import GiantWord from './GiantWord'

// Masked lines that rise up from the bottom, staggered by their parent on scroll.
// The parent (untransformed) is what's observed, so the reveal always fires.
const riseParent = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } } }
const riseChild = {
  hidden: { y: '120%' },
  show: { y: '0%', transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

function RiseLine({ children, className = '' }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span variants={riseChild} className={`block ${className}`}>
        {children}
      </motion.span>
    </span>
  )
}

const LAWS = [
  {
    t: 'We do what we promise.',
    b: 'Our word is our law. We understand cold-chain logistics inside out, so we never make promises we can’t keep.',
  },
  {
    t: 'Treat every load like our own.',
    b: 'Seafood or wedding cake, vaccines or ice cream — handled the way we’d want ours handled. Careful. Respectful. Every time.',
  },
  {
    t: 'What we do, we do right. Always.',
    b: 'Half a cold chain is no cold chain. Say yes to a route and it happens right — to our standard, not the minimum.',
  },
  {
    t: 'Every shipment is unique.',
    b: 'Different cargo, different window, different rules. We build the run around yours, not the other way round.',
  },
  {
    t: 'Our quote is your invoice.',
    b: 'Surprise charges don’t exist at Frostline. We know exactly where we start, so we know exactly how we finish.',
  },
  {
    t: 'The cold chain never breaks.',
    b: 'Temperature logged every 30 seconds, end to end. If a degree slips, you’ll know before we do.',
  },
  {
    t: 'We own the whole chain.',
    b: 'Pickup to signed proof of delivery: our people, our reefers, our responsibility. No hand-offs, no finger-pointing.',
  },
  {
    t: 'On time, or we answer for it.',
    b: 'A late cold load is a lost cold load. We plan for traffic, weather and the dock — so “on time” isn’t luck.',
  },
]

export default function Manifesto() {
  return (
    <section id="laws" className="section-pad relative overflow-clip bg-black">
      <GiantWord
        text="LAWS"
        anim="mask"
        className="right-[-2%] top-[3%] text-[clamp(200px,30vw,460px)] text-[#101010]"
      />
      <div className="container-x relative z-10">
        {/* Header — lines rise up from the bottom into place on scroll */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow text-white/40">
              <Cube className="h-4 w-4 text-green-500" strokeWidth={9} /> The manifesto
            </p>
            <motion.h2
              className="display mt-5 text-[clamp(2.2rem,5vw,4rem)] text-white"
              variants={riseParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              <RiseLine>We move by</RiseLine>
              <RiseLine>our own laws.</RiseLine>
            </motion.h2>
          </div>
          <motion.div
            className="relative lg:pl-10"
            variants={riseParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="font-display text-2xl font-semibold leading-snug text-white/75 md:text-3xl">
              <RiseLine>Sounds hard, maybe.</RiseLine>
              <RiseLine>It keeps us sharp.</RiseLine>
              <RiseLine className="text-white">We do what we promise.</RiseLine>
              <RiseLine className="mt-2 text-green-500">Period.</RiseLine>
            </p>
          </motion.div>
        </div>

        {/* The 8 laws — sticky cards that stack up as you scroll */}
        <div className="relative mt-20">
          {LAWS.map((law, i) => (
            <div
              key={i}
              id={`law-${i + 1}`}
              className="sticky"
              style={{ top: '80px', zIndex: i + 1 }}
            >
              <div className="my-4 overflow-hidden rounded-xl border border-white/[0.07] bg-[#0b0b0b]">
                <div className="grid min-h-0 grid-cols-[auto_1fr] items-center gap-5 p-7 md:min-h-[11rem] md:grid-cols-[9rem_1fr] md:gap-8 md:p-10">
                  <div className="font-display text-5xl font-semibold leading-none tracking-tight text-white/[0.14] md:text-8xl">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-white md:text-4xl">
                      {law.t}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-white/55 md:text-lg">
                      {law.b}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
