import useTilt from '../hooks/useTilt'

/**
 * Thin wrapper that gives its element a 3D cursor tilt.
 * <Tilt className="card">…</Tilt>
 */
export default function Tilt({ as: Tag = 'div', max, scale, className = '', children, ...rest }) {
  const ref = useTilt({ max, scale })
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
