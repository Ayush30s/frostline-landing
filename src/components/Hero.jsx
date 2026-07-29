import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'

const PREDICATES = ['owns the whole cold chain.', 'sets its own laws.', 'never breaks temperature.']

const container = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.3 } } }
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % PREDICATES.length), 3200)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-black">
      {/* Oversized background wordmark — faint atmosphere only, cropped, slow parallax */}
      <div
        aria-hidden="true"
        data-parallax="0.08"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <span className="hero-mark">FROSTLINE</span>
      </div>

      {/* Foreground — one clear hierarchy, generous whitespace */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-x relative z-10 mx-auto flex max-w-4xl flex-col items-center py-32 text-center"
      >
        <motion.div
          variants={item}
          className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-white/45"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          Cold-chain logistics
        </motion.div>

        <h1 className="display mt-10 text-[clamp(2.6rem,6vw,5rem)] text-white">
          <motion.span variants={item} className="block">
            Whoever&apos;s smart
          </motion.span>
          <motion.span variants={item} className="block">
            picks a carrier that
          </motion.span>
          <span className="block h-[1.06em] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={i}
                className="block"
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {PREDICATES[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <motion.p variants={item} className="mt-10 max-w-xl text-lg font-light leading-relaxed text-white/55">
          Verified reefer transport for businesses and individuals — temperature logged every 30 seconds, end to
          end.
        </motion.p>

        <motion.div variants={item} className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          <a href="#quote" className="btn btn-green">
            Get a quote <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#laws" className="link-quiet">
            See the 8 laws <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </motion.div>

      {/* Minimal scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown className="h-5 w-5 text-white/30" />
      </motion.div>
    </section>
  )
}
