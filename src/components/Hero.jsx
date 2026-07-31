import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import AnimatedButton from './AnimatedButton'
import AmbientBackground from './AmbientBackground'

const PREDICATES = ['owns the whole cold chain.', 'sets its own laws.', 'never breaks temperature.']

const container = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.3 } } }
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

// Headline entrance: the two fixed lines cascade in character by character
// (words kept unbreakable), nested inside the hero's mount timeline —
// line → word → character staggers.
const headline = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const heroLine = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const heroWord = { hidden: {}, show: { transition: { staggerChildren: 0.022 } } }
const charV = {
  hidden: { opacity: 0, y: '0.55em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

function CharLine({ text }) {
  const words = text.split(' ')
  return (
    <motion.span variants={heroLine} className="block" aria-label={text}>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <motion.span variants={heroWord} aria-hidden="true" className="inline-block whitespace-nowrap">
            {[...word].map((c, ci) => (
              <motion.span key={ci} variants={charV} className="inline-block">
                {c}
              </motion.span>
            ))}
          </motion.span>
          {wi < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </motion.span>
  )
}

export default function Hero() {
  const [i, setI] = useState(0)
  const markRef = useRef(null)

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % PREDICATES.length), 3200)
    return () => clearInterval(id)
  }, [])

  // Subtle mouse-parallax on the oversized wordmark (depth cue). Sits on its own
  // wrapper so it never fights the GSAP scroll-parallax or the intro animation.
  useEffect(() => {
    const el = markRef.current
    if (!el) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    let raf = 0
    let cx = 0
    let cy = 0
    let tx = 0
    let ty = 0
    const loop = () => {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`
      raf = Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1 ? requestAnimationFrame(loop) : 0
    }
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 26
      ty = (e.clientY / window.innerHeight - 0.5) * 26
      if (!raf) raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
      el.style.transform = ''
    }
  }, [])

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-black">
      {/* Dim cinematic photo backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img src="/images/fleet-truck.jpg" alt="" className="h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black" />
      </div>

      {/* Ambient aurora + drifting frost */}
      <AmbientBackground frost className="z-0" />

      {/* Oversized background wordmark — faint atmosphere only, cropped, slow parallax */}
      <div
        aria-hidden="true"
        data-parallax="0.08"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <div ref={markRef} className="will-change-transform">
          <span className="hero-mark">FROSTLINE</span>
        </div>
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

        <motion.h1 variants={headline} className="display mt-10 text-[clamp(2.6rem,6vw,5rem)] text-white">
          <CharLine text="Whoever's smart" />
          <CharLine text="picks a carrier that" />
          <motion.span variants={item} className="block h-[1.06em] overflow-hidden">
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
          </motion.span>
        </motion.h1>

        <motion.p variants={item} className="mt-10 max-w-xl text-lg font-light leading-relaxed text-white/55">
          Verified reefer transport for businesses and individuals — temperature logged every 30 seconds, end to
          end.
        </motion.p>

        <motion.div variants={item} className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          <AnimatedButton as="a" href="#quote" variant="green">
            Get a quote <ArrowRight className="h-4 w-4" />
          </AnimatedButton>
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
