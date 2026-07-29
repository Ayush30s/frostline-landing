import Media from './Media'

// Realistic reefer-truck photo (free-licensed Unsplash).
const SRC = 'https://images.unsplash.com/photo-1601467995997-ac1ae9a8fff4?auto=format&fit=crop&q=80&w=1900'

export default function Showcase() {
  return (
    <section className="relative bg-black">
      <Media
        src={SRC}
        sizes="100vw"
        ratio="16 / 9"
        overlay="bottom"
        alt="Cold-chain delivery — a truck of fresh and frozen goods under the aurora"
        className="min-h-[52vh]"
      >
        <div className="container-x flex h-full w-full flex-col justify-end pb-14 md:pb-20">
          <div data-reveal>
            <p className="eyebrow text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> The fleet
            </p>
            <h2 className="display mt-5 max-w-3xl text-[clamp(2rem,5vw,4rem)] text-white">
              From first pickup to signed delivery.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/70">
              Every reefer in the network is inspected, tracked and temperature-logged — one unbroken chain, dock
              to door.
            </p>
          </div>
        </div>
      </Media>
    </section>
  )
}
