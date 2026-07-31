import { motion } from 'framer-motion'
import ScrollVideo from './ScrollVideo'
import DrawRoute from './DrawRoute'

// Scroll-scrubbed cold-cargo montage (built from the brand imagery).
const SRC = '/videos/showcase.mp4'
const POSTER = '/images/top-view-background-with-frozen-foods_641503-19470.avif'

export default function Showcase() {
  return (
    <ScrollVideo
      src={SRC}
      poster={POSTER}
      heightVh={200}
      overlay={<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/25" />}
    >
      <div className="container-x relative z-10 flex h-full w-full flex-col justify-end pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow text-white/40">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> The fleet
          </p>
          <h2 className="display mt-6 max-w-3xl text-[clamp(2rem,5vw,4rem)] text-white">
            From first pickup to signed delivery.
          </h2>
          <p className="mt-6 max-w-xl text-lg font-light text-white/70">
            Every reefer in the network is inspected, tracked and temperature-logged — one unbroken chain, dock to
            door.
          </p>
          <DrawRoute className="mt-10 max-w-2xl text-white" />
        </motion.div>
      </div>
    </ScrollVideo>
  )
}
