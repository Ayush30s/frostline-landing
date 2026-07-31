import Cube from './Cube'
import CircularCTA from './CircularCTA'
import AmbientBackground from './AmbientBackground'

/**
 * A prominent mid-page conversion beat built around the rotating CircularCTA,
 * over the ambient aurora background.
 */
export default function StartCTA() {
  return (
    <section className="relative overflow-hidden bg-black py-28 md:py-40">
      <AmbientBackground />
      <div className="container-x relative z-10 flex flex-col items-center gap-12 text-center">
        <div>
          <p className="eyebrow justify-center text-white/40">
            <Cube className="h-4 w-4 text-green-400" strokeWidth={9} /> Let&apos;s move
          </p>
          <h2 className="display mt-5 text-[clamp(2rem,5vw,3.8rem)] text-white">
            Your cold chain, <span className="text-green-500">handled.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg font-light leading-relaxed text-white/60">
            From first pickup to signed delivery — a transparent quote in 24 hours, and a carrier that treats your
            load like its own.
          </p>
        </div>
        <CircularCTA text="Start your project • Let's work together • " href="#quote" ariaLabel="Start your project" />
      </div>
    </section>
  )
}
