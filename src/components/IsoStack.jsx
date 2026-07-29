/**
 * Flat isometric stack of modular volumes — the cube motif as a crisp vector
 * illustration (stacked reefer modules). Black / white / green, hard-edged.
 * Each cube floats gently; the whole stack parallaxes on scroll (see App).
 */
const HW = 65 // half tile width
const HH = 33 // half tile height
const TH = 66 // top-face height
const CH = 78 // cube vertical height

const VARIANTS = {
  light: { top: '#f4f4f2', left: '#d4d3cd', right: '#a3a29c', stroke: '#141414' },
  mid: { top: '#c9c8c2', left: '#a3a29c', right: '#7c7c7b', stroke: '#141414' },
  green: { top: '#00b871', left: '#008150', right: '#00623d', stroke: '#00160e' },
}

const CUBES = [
  { col: 0, row: 0, lvl: 0, v: 'light' },
  { col: 1, row: 0, lvl: 0, v: 'green' },
  { col: 0, row: 1, lvl: 0, v: 'mid' },
  { col: 1, row: 1, lvl: 0, v: 'light' },
  { col: 0, row: 0, lvl: 1, v: 'green' },
  { col: 1, row: 1, lvl: 1, v: 'mid' },
  { col: 0, row: 0, lvl: 2, v: 'light' },
]

const pt = (x, y) => `${x},${y}`

function faces(cx, cy) {
  const top = [pt(cx, cy), pt(cx + HW, cy + HH), pt(cx, cy + TH), pt(cx - HW, cy + HH)].join(' ')
  const left = [pt(cx - HW, cy + HH), pt(cx, cy + TH), pt(cx, cy + TH + CH), pt(cx - HW, cy + HH + CH)].join(' ')
  const right = [pt(cx, cy + TH), pt(cx + HW, cy + HH), pt(cx + HW, cy + HH + CH), pt(cx, cy + TH + CH)].join(' ')
  return { top, left, right }
}

export default function IsoStack() {
  const cubes = CUBES.map((c, i) => {
    const cx = 200 + (c.col - c.row) * HW
    const cy = 150 + (c.col + c.row) * HH - c.lvl * CH
    return { ...c, i, cx, cy, z: (c.col + c.row) * 10 + c.lvl }
  }).sort((a, b) => a.z - b.z)

  return (
    <svg viewBox="55 -25 290 410" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {cubes.map((c) => {
        const f = faces(c.cx, c.cy)
        const col = VARIANTS[c.v]
        return (
          <g key={c.i} className="iso-cube" style={{ animationDelay: `${(c.i % 4) * 0.5}s` }}>
            <polygon points={f.left} fill={col.left} stroke={col.stroke} strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points={f.right} fill={col.right} stroke={col.stroke} strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points={f.top} fill={col.top} stroke={col.stroke} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        )
      })}
    </svg>
  )
}
