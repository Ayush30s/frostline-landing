import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import GiantWord from './GiantWord'
import SectionHead from './SectionHead'

const TESTIMONIALS = [
  {
    quote:
      'We moved 12 tonnes of frozen tuna across the country and never lost a single degree. The temperature logs closed our compliance audit in an afternoon.',
    name: 'Elena Kristoffersen',
    company: 'Nordic Seafoods Co.',
    initials: 'EK',
    avatar: '/images/avatar-elena.jpg',
  },
  {
    quote:
      'One melted delivery ruins a wedding. Frostline gave us verified drivers and live tracking — our cakes arrive pristine, every single time.',
    name: 'Marcus Lindqvist',
    company: 'Frost & Flour Bakery',
    initials: 'ML',
    avatar: '/images/avatar-marcus.jpg',
  },
  {
    quote:
      'Cold-chain pharma has zero tolerance for error. The 30-second logging and automatic documentation are exactly what our regulators want to see.',
    name: 'Dr. Amara Osei',
    company: 'Meridian Pharma Logistics',
    initials: 'AO',
    avatar: '/images/avatar-amara.jpg',
  },
]

// word-by-word "stream of data" reveal
const stream = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } } }
const wordVar = {
  hidden: { opacity: 0, y: 10, filter: 'blur(5px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Testimonials() {
  return (
    <section className="section-pad relative overflow-clip bg-black">
      <GiantWord
        text="TRUSTED"
        anim="scale"
        className="left-[-2%] top-[8%] text-[clamp(180px,26vw,420px)] text-[#121212]"
      />
      <div className="container-x relative z-10">
        <SectionHead label="Proof" title="The cold chain, unbroken." dark />

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-3">
          {TESTIMONIALS.map((t) => {
            const words = t.quote.split(' ')
            return (
              <figure key={t.name} className="flex flex-col border-t border-white/10 pt-8">
                {/* stars slide in from the left */}
                <motion.div
                  className="mb-5 flex gap-1"
                  initial={{ opacity: 0, x: -45 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-green-500 text-green-500" />
                  ))}
                </motion.div>

                {/* quote streams in word by word */}
                <blockquote className="flex-1 font-display text-lg font-bold leading-snug text-white">
                  <motion.span
                    variants={stream}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-40px' }}
                    aria-label={`“${t.quote}”`}
                  >
                    <span aria-hidden="true">
                      “
                      {words.map((w, wi) => (
                        <motion.span key={wi} variants={wordVar} className="inline-block">
                          {w}
                          {' '}
                        </motion.span>
                      ))}
                      ”
                    </span>
                  </motion.span>
                </blockquote>

                {/* name rises from the bottom */}
                <motion.figcaption
                  className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5"
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={t.avatar}
                    alt={t.name}
                    loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-full border border-white/15 object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="mt-0.5 text-xs font-light text-white/45">{t.company}</p>
                  </div>
                </motion.figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
