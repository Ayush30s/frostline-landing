/**
 * Isometric cube — the recurring brand mark (modular volumes / steel frames).
 * Colours follow `currentColor`; pass `accent` to fill the top face green.
 */
export default function Cube({ className = '', accent = false, strokeWidth = 6 }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      {/* top face */}
      <path
        d="M50 8 L88 30 L50 52 L12 30 Z"
        fill={accent ? '#008150' : 'none'}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* left face */}
      <path
        d="M12 30 L12 70 L50 92 L50 52 Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* right face */}
      <path
        d="M50 52 L88 30 L88 70 L50 92 Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  )
}
