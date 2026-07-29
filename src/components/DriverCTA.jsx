import { motion } from 'framer-motion'
import { DollarSign, Route, Clock, ArrowRight } from 'lucide-react'
import Cube from './Cube'
import GiantWord from './GiantWord'

const PERKS = [
  { icon: DollarSign, title: 'Name your price per km', desc: 'You set the rate. We bring the cold cargo that fits your van.' },
  { icon: Route, title: 'Drive the routes you know', desc: 'Pick your lanes. Accept only the jobs you actually want.' },
  { icon: Clock, title: 'Get paid in 24 hours', desc: 'Fast, guaranteed payouts the day after your delivery clears.' },
]

export default function DriverCTA() {
  return (
    <section id="drivers" className="section-pad relative overflow-clip bg-white text-ink">
      <GiantWord
        text="FRESH"
        anim="right"
        parallax="0.12"
        className="right-[-3%] top-[6%] text-[clamp(220px,40vw,560px)] text-black/[0.045]"
      />
      <div className="container-x relative z-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div data-reveal>
            <p className="eyebrow text-ink/40">
              <Cube className="h-4 w-4 text-green-500" strokeWidth={9} /> Drive with us
            </p>
            <h2 className="display mt-5 text-[clamp(2rem,4.8vw,3.6rem)]">
              Got a freezer van?<br /> Put it to work.
            </h2>
          </div>
          <p data-reveal="right" className="max-w-md text-lg text-ink/60">
            Join a network of verified cold-chain drivers. Fill your empty return trips, drive your own lanes, and
            get paid fast. No middlemen games — just work.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {PERKS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-xl border border-ink/10 bg-white p-7 transition-colors duration-300 hover:border-green-500 hover:bg-green-500"
            >
              <p.icon className="h-6 w-6 text-ink transition-colors duration-300 group-hover:text-white" strokeWidth={1.75} />
              <h3 className="mt-10 text-lg font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-white">
                {p.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65 transition-colors duration-300 group-hover:text-white/85">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <a href="#quote" className="btn btn-ink">
            Drive with Frostline <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
