import Cube from './Cube'
import ScrollWords from './ScrollWords'

/**
 * A focused statement moment: the line illuminates word by word as you scroll.
 * Kept on plain black so the reveal reads with maximum contrast.
 */
export default function Statement() {
  return (
    <section className="relative bg-black py-32 md:py-48">
      <div className="container-x mx-auto max-w-4xl">
        <p className="mb-8 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-white/40">
          <Cube className="h-4 w-4 text-green-500" strokeWidth={9} /> Why it matters
        </p>
        <ScrollWords
          as="p"
          text="The cold chain is only as strong as its weakest mile. So we watch every one — every degree logged, every load handled like our own."
          className="display text-[clamp(1.8rem,4.2vw,3.4rem)] leading-[1.22] text-white"
        />
      </div>
    </section>
  )
}
