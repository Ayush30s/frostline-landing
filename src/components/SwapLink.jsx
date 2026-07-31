/**
 * Famous hover text-swap: the label slides up and out while a brighter white
 * duplicate slides up into its place. Pure CSS transform (GPU); the duplicate is
 * hidden from assistive tech. Pass base colour / size / weight via className.
 */
export default function SwapLink({ href, label, className = '', onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-block overflow-hidden leading-tight ${className}`}
    >
      <span className="block transition-transform duration-[360ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full text-white transition-transform duration-[360ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0"
      >
        {label}
      </span>
    </a>
  )
}
