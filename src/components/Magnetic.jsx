import useMagnetic from '../hooks/useMagnetic'

/**
 * Thin wrapper that gives its element a magnetic-hover pull.
 * Render as any tag: <Magnetic as="a" href="#quote" className="btn btn-green">…
 */
export default function Magnetic({ as: Tag = 'div', strength, className = '', children, ...rest }) {
  const ref = useMagnetic({ strength })
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
