import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PackagePlus, BadgeCheck, Radio, FileCheck } from 'lucide-react'
import GiantWord from './GiantWord'
import SectionHead from './SectionHead'
import Media from './Media'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    n: '01',
    icon: PackagePlus,
    title: 'Post your shipment',
    desc: 'Tell us the cargo, the temperature window, pickup and drop-off. Get a transparent quote within 24 hours. Free.',
  },
  {
    n: '02',
    icon: BadgeCheck,
    title: 'Match a verified reefer',
    desc: 'We pair you with a government-verified transporter and an inspected vehicle that fits your exact window.',
  },
  {
    n: '03',
    icon: Radio,
    title: 'Track every degree',
    desc: 'Live GPS and temperature, logged every 30 seconds, end to end. You see the whole run, not just the endpoints.',
  },
  {
    n: '04',
    icon: FileCheck,
    title: 'Signed cold delivery',
    desc: 'Digital proof of delivery with a complete temperature history. Compliance handled, paperwork automatic.',
  },
]

export default function Process() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean)
      gsap.set(cards, { opacity: 0, x: 100 })
      // Scrubbed timeline: cards reveal one by one across the section's scroll,
      // the last landing as the section is about to leave the viewport.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          end: 'bottom 55%',
          scrub: 0.6,
        },
      })
      cards.forEach((card, i) => {
        tl.to(card, { opacity: 1, x: 0, ease: 'power2.out', duration: 1 }, i)
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={sectionRef} className="section-pad relative overflow-clip bg-white text-ink">
      <GiantWord
        text="BEGIN"
        anim="up"
        parallax="0.1"
        className="bottom-[3%] right-[-2%] text-[clamp(200px,30vw,420px)] text-black/[0.035]"
      />

      <div className="container-x relative z-10">
        <SectionHead
          label="Where to begin"
          title={
            <>
              Whoever&apos;s smart knows<br className="hidden sm:block" /> where to begin.
            </>
          }
        >
          No idea where to start? We guide you through the whole run — four steps, zero surprises.
        </SectionHead>

        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              ref={(el) => (cardsRef.current[i] = el)}
              className="group rounded-xl border border-black/[0.07] bg-white p-7 transition-colors duration-300 hover:border-green-500 hover:bg-green-500"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-semibold leading-none tracking-tight text-ink/25 transition-colors duration-300 group-hover:text-white/70">
                  {s.n}
                </span>
                <s.icon className="h-6 w-6 text-ink transition-colors duration-300 group-hover:text-white" strokeWidth={1.75} />
              </div>
              <h3 className="mt-10 text-lg font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65 transition-colors duration-300 group-hover:text-white/85">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <Media
          src="/images/operations-team.jpg"
          ratio="21 / 9"
          overlay="bottom"
          reveal
          parallax={0.1}
          alt="The Frostline operations team coordinating cold-chain shipments"
          className="mt-16 rounded-2xl"
          sizes="100vw"
        >
          <div className="flex h-full w-full items-end p-6 md:p-9">
            <p className="font-display text-lg font-semibold text-white md:text-2xl">
              Real people, coordinating every mile.
            </p>
          </div>
        </Media>
      </div>
    </section>
  )
}
