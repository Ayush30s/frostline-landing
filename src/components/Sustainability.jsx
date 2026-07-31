import { Check } from 'lucide-react'
import Media from './Media'
import GiantWord from './GiantWord'

const NATURE = '/images/istockphoto-462868653-612x612.jpg'

const FOODS = [
  { src: '/images/cargo-seafood.jpg', label: 'Seafood' },
  { src: '/images/pngtree-frozen-vegetables-salad-healthy-cut-photo-picture-image_7401705.jpg', label: 'Frozen vegetables' },
  { src: '/images/cargo-icecream.jpg', label: 'Ice cream' },
  { src: '/images/cargo-dairy.jpg', label: 'Dairy' },
  { src: '/images/sweet-pastry-assortment-top-view_23-2148516578.avif', label: 'Bakery' },
  { src: '/images/cargo-pharma.jpg', label: 'Pharma' },
]

const POINTS = [
  'Less spoilage, less waste — from field to shelf',
  'Optimised routes cut empty miles and emissions',
  'Every degree logged, so nothing is thrown away on a hunch',
]

export default function Sustainability() {
  return (
    <section id="sustainability" className="section-pad relative overflow-clip bg-white text-ink">
      <GiantWord
        text="FRESH"
        anim="scale"
        className="right-[-2%] top-[6%] text-[clamp(200px,30vw,460px)] text-black/[0.035]"
      />
      <div className="container-x relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Media
            src={NATURE}
            ratio="4 / 3"
            alt="New growth from a tree stump — freshness and sustainability"
            reveal
            parallax={0.12}
            className="rounded-xl"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div data-reveal="right">
            <p className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-ink/40">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Sustainability
            </p>
            <h2 className="display mt-6 text-[clamp(2rem,4.4vw,3.2rem)]">Fresh in. Fresh out.</h2>
            <p className="mt-6 text-lg font-light leading-relaxed text-ink/60">
              An unbroken cold chain isn&apos;t only about temperature — it&apos;s less spoilage, less waste, and
              food that reaches the shelf as good as it left the field.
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

        {/* What we keep perfect */}
        <div className="mt-24">
          <p className="mb-8 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-ink/40">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> What we keep perfect
          </p>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
            {FOODS.map((f) => (
              <figure key={f.label} data-reveal className="relative overflow-hidden rounded-xl">
                <Media src={f.src} ratio="4 / 3" alt={f.label} parallax={0.18} sizes="(max-width: 640px) 100vw, 33vw" />
                <figcaption className="absolute inset-x-0 bottom-0 z-[3] bg-gradient-to-t from-black/80 to-transparent p-4 text-sm font-medium text-white">
                  {f.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
