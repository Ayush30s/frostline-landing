import { cn } from '../lib/utils'

/**
 * SectionHead — one consistent header rhythm for every section.
 *
 *   label   → small neutral uppercase kicker with a green dot
 *   title   → large display heading (the section's single focal point)
 *   children → optional light supporting paragraph
 *
 * Fixed spacing (label → 24px → title → 24px → paragraph) keeps the vertical
 * rhythm identical everywhere. `dark` swaps text colours for dark sections.
 */
export default function SectionHead({ label, title, children, dark = false, align = 'left', className }) {
  return (
    <div
      data-reveal
      className={cn(align === 'center' && 'mx-auto max-w-3xl text-center', className)}
    >
      {label && (
        <p
          className={cn(
            'flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em]',
            align === 'center' && 'justify-center',
            dark ? 'text-white/40' : 'text-ink/40'
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          {label}
        </p>
      )}
      <h2 className={cn('display mt-6 text-[clamp(2rem,4.6vw,3.4rem)]', dark ? 'text-white' : 'text-ink')}>
        {title}
      </h2>
      {children && (
        <p
          className={cn(
            'mt-6 max-w-xl text-lg font-light leading-relaxed',
            align === 'center' && 'mx-auto',
            dark ? 'text-white/55' : 'text-ink/60'
          )}
        >
          {children}
        </p>
      )}
    </div>
  )
}
