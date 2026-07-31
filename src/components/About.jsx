import { Check } from 'lucide-react'
import Media from './Media'
import GiantWord from './GiantWord'

// Free-licensed Unsplash photo (commercial use OK). Swap the id anytime.
const SRC = '/images/360_F_1894282841_Lck7ZDdDkMpaRrScBnXjV9SusoZU6PxA.jpg'

const POINTS = [
  'Multi-zone industrial freezers, -25°C to +5°C',
  'Every pallet temperature-logged in real time',
  'Government-inspected, food- and pharma-grade',
]

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-clip bg-white text-ink">
      <GiantWord
        text="RELIABILITY"
        anim="left"
        parallax="0.12"
        className="right-[-3%] top-1/2 -translate-y-1/2 text-[clamp(200px,30vw,440px)] text-black/[0.04]"
      />
      <div className="container-x relative z-10 grid items-center gap-16 lg:grid-cols-2">
        <Media
          src={SRC}
          sizes="(max-width: 1024px) 100vw, 50vw"
          ratio="16 / 10"
          alt="Frostline temperature-controlled cold-storage facility with frozen product on a conveyor"
          reveal
          className="rounded-xl"
        />

        <div data-reveal="right">
          <p className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-ink/40">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> The facilities
          </p>
          <h2 className="display mt-6 text-[clamp(2rem,4.4vw,3.2rem)]">Cold storage, done right.</h2>
          <p className="mt-6 text-lg font-light leading-relaxed text-ink/60">
            Between the pickups and the drop-offs, your goods rest in clean, organised, temperature-controlled
            space — monitored around the clock, never left to chance.
          </p>
          <ul className="mt-10 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] text-ink/80">
                <Check className="h-5 w-5 shrink-0 text-green-500" strokeWidth={2} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x relative z-10 mt-16">
        <Media
          src="/images/warehouse.jpg"
          ratio="21 / 9"
          overlay="bottom"
          reveal
          parallax={0.1}
          alt="Inside a Frostline cold-storage facility — racks stacked with palletised goods"
          className="rounded-xl"
          sizes="100vw"
        />
      </div>
    </section>
  )
}
