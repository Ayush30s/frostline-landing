import { cn } from '../lib/utils'

/**
 * Media — a performant, responsive image slot for premium photography.
 *
 *  - accepts either a local `name` (→ /images/<name>.avif|.webp|.jpg via <picture>)
 *    or an external `src` (+ optional `srcSet`) e.g. an Unsplash CDN URL
 *  - lazy-loaded below the fold (loading="lazy"), async decode
 *  - srcset / sizes for desktop / tablet / mobile
 *  - fixed aspect-ratio to eliminate layout shift (CLS)
 *  - optional dark overlay / gradient so overlaid text stays readable
 *  - on-brand gradient placeholder shows through until a real file exists
 *
 * See /public/images/MANIFEST.md for the local-asset list.
 */
const OVERLAYS = {
  none: '',
  bottom: 'bg-gradient-to-t from-black via-black/45 to-transparent',
  top: 'bg-gradient-to-b from-black via-black/45 to-transparent',
  left: 'bg-gradient-to-r from-black via-black/55 to-transparent',
  full: 'bg-black/55',
}

export default function Media({
  name,
  src,
  srcSet,
  alt = '',
  ratio = '16 / 9',
  sizes = '100vw',
  eager = false,
  overlay = 'none',
  reveal = false,
  parallax,
  className,
  imgClassName,
  children,
}) {
  const base = name ? `/images/${name}` : null
  const imgProps = {
    sizes,
    alt,
    loading: eager ? 'eager' : 'lazy',
    decoding: 'async',
    // When parallax is on the image is oversized so it can drift vertically
    // inside the (overflow-hidden) frame without ever revealing a gap.
    className: cn(
      'absolute left-0 w-full object-cover',
      parallax != null ? 'top-[-25%] h-[150%]' : 'inset-0 h-full',
      imgClassName
    ),
    ...(parallax != null ? { 'data-parallax': String(parallax) } : {}),
  }

  return (
    <div
      className={cn('relative overflow-hidden bg-black', className)}
      style={{ aspectRatio: ratio }}
      {...(reveal ? { 'data-reveal': '' } : {})}
    >
      {/* Branded placeholder — visible until (or if) a real photo loads */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 28% 22%, rgba(0,129,80,0.35), transparent 60%), radial-gradient(circle at 82% 82%, rgba(13,13,13,1), transparent 55%)',
        }}
      />

      {src ? (
        <img src={src} srcSet={srcSet} {...imgProps} />
      ) : base ? (
        <picture>
          <source type="image/avif" srcSet={`${base}.avif 1x, ${base}@2x.avif 2x`} sizes={sizes} />
          <source type="image/webp" srcSet={`${base}.webp 1x, ${base}@2x.webp 2x`} sizes={sizes} />
          <img src={`${base}.jpg`} srcSet={`${base}.jpg 1x, ${base}@2x.jpg 2x`} {...imgProps} />
        </picture>
      ) : null}

      {overlay !== 'none' && <div className={cn('absolute inset-0 z-[1]', OVERLAYS[overlay])} />}
      {children && <div className="relative z-[2] flex h-full w-full">{children}</div>}
    </div>
  )
}
