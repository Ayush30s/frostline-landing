import { motion } from 'framer-motion'
import { cn } from '../lib/utils'
import RevealText from './RevealText'

/**
 * SectionHead — one consistent header rhythm for every section.
 *
 *   label   → small neutral uppercase kicker with a green dot
 *   title   → large display heading (string → split-text word reveal; JSX → fade-up)
 *   children → optional light supporting paragraph
 *
 * Self-animating (Framer whileInView) so the header reveals independently of the
 * global scroll system. `dark` swaps text colours for dark sections.
 */
const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] } }),
}

export default function SectionHead({ label, title, children, dark = false, align = 'left', className, reveal = 'word' }) {
  const titleCls = cn('display mt-6 text-[clamp(2rem,4.6vw,3.4rem)]', dark ? 'text-white' : 'text-ink')

  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-3xl text-center', className)}>
      {label && (
        <motion.p
          variants={fade}
          custom={0}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className={cn(
            'flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em]',
            align === 'center' && 'justify-center',
            dark ? 'text-white/40' : 'text-ink/40'
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          {label}
        </motion.p>
      )}

      {typeof title === 'string' ? (
        <RevealText as="h2" text={title} className={titleCls} amount={0.5} by={reveal} />
      ) : (
        <motion.h2
          variants={fade}
          custom={0.05}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className={titleCls}
        >
          {title}
        </motion.h2>
      )}

      {children && (
        <motion.p
          variants={fade}
          custom={0.12}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className={cn(
            'mt-6 max-w-xl text-lg font-light leading-relaxed',
            align === 'center' && 'mx-auto',
            dark ? 'text-white/55' : 'text-ink/60'
          )}
        >
          {children}
        </motion.p>
      )}
    </div>
  )
}
