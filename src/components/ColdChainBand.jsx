import { motion } from 'framer-motion'
import Media from './Media'

/**
 * A full-bleed cinematic breather: a real cold-storage aisle, with a short line
 * overlaid — a visual pause between the data and sustainability sections.
 */
export default function ColdChainBand() {
  return (
    <section className="relative bg-black">
      <Media
        src="/images/cold-storage-aisle.jpg"
        ratio="21 / 9"
        overlay="left"
        parallax={0.14}
        alt="A cold-storage warehouse aisle lined with tall racks under bright light"
        className="min-h-[46vh]"
        sizes="100vw"
      >
        <div className="container-x flex h-full w-full items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg"
          >
            <p className="eyebrow text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Inside the chain
            </p>
            <h2 className="display mt-5 text-[clamp(1.8rem,4vw,3rem)] text-white">
              Racked, logged, kept exactly cold.
            </h2>
          </motion.div>
        </div>
      </Media>
    </section>
  )
}
