// Shared 3D line-drawing kit for the pump illustrations.
// Viewed slightly from above and from the left: every round end is an ellipse (minor = radius * K), receding edges go up-left,
// the shaded side is hatched, hidden edges are dashed. Stroke stays 1.3px at any size (non-scaling).
export const K = 0.28
export const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }
export const hidden = { strokeWidth: 0.8, strokeDasharray: '2 3', opacity: 0.45 }
export const shade = { strokeWidth: 0.75, opacity: 0.55 }
export const range = (n, f) => Array.from({ length: n }, (_, i) => f(i))
export const r2 = n => Math.round(n * 100) / 100

// depth of the ellipse at x: how far the front (+) or back (-) rim sits from the centre line
export const dy = (x, cx, rx) => rx * K * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2))
// polyline along an ellipse rim; side 1 = front half, -1 = back half; skip(x) breaks the line
export function rim(cx, rx, y, side = 1, xa = cx - rx, xb = cx + rx, skip = () => false, n = 32) {
  let d = '', pen = false
  for (let i = 0; i <= n; i++) {
    const x = xa + (xb - xa) * i / n
    if (skip(x)) { pen = false; continue }
    d += `${pen ? 'L' : 'M'}${r2(x)} ${r2(y + side * dy(x, cx, rx))}`
    pen = true
  }
  return d
}
const HATCH = [0.6, 0.7, 0.78, 0.85, 0.9, 0.94, 0.97]
const SHINE = [0.13, 0.19]

// Lid at y0: 'solid' = visible end face, 'full' = back half dashed (covered once assembled), 'front' = front half only, 'none'.
const Lid = ({ cx, rx, y, top }) => <>
  {top === 'full' && <path {...hidden} d={rim(cx, rx, y, -1)} />}
  {top === 'solid' && <path d={rim(cx, rx, y, -1)} />}
  {top !== 'none' && <path d={rim(cx, rx, y)} />}
</>

// Upright cylinder: sides, rims, shade hatching, highlight. hole = {x0,x1,y0,y1} keeps hatching out of a cut-away.
export function Cyl({ cx, rx, y0, y1, top = 'full', hatch = true, shine = true, hole }) {
  const inHole = (x, y) => hole && x > hole.x0 - 1 && x < hole.x1 + 1 && y > hole.y0 - 1 && y < hole.y1 + 1
  const vert = (f, style) => {
    const x = cx - rx + 2 * rx * f, ya = y0 + dy(x, cx, rx) + 1.5, yb = y1 + dy(x, cx, rx) - 1.5
    if (yb <= ya) return null
    if (hole && x > hole.x0 && x < hole.x1)
      return <path key={f} {...style} d={`M${r2(x)} ${r2(ya)} V${r2(hole.y0 + dy(x, cx, rx) - 1)} M${r2(x)} ${r2(hole.y1 + dy(x, cx, rx) + 1)} V${r2(yb)}`} />
    return inHole(x, ya) ? null : <path key={f} {...style} d={`M${r2(x)} ${r2(ya)} V${r2(yb)}`} />
  }
  return (
    <>
      <Lid cx={cx} rx={rx} y={y0} top={top} />
      <path d={`M${cx - rx} ${y0} V${y1} M${cx + rx} ${y0} V${y1}`} />
      <path d={rim(cx, rx, y1)} />
      {hatch && HATCH.map(f => vert(f, shade))}
      {shine && SHINE.map(f => vert(f, { ...shade, opacity: 0.35 }))}
    </>
  )
}

// Truncated cone between two rims
export function Cone({ cx, rA, yA, rB, yB, top = 'full' }) {
  return (
    <>
      <Lid cx={cx} rx={rA} y={yA} top={top} />
      <path d={`M${cx - rA} ${yA} L${cx - rB} ${yB} M${cx + rA} ${yA} L${cx + rB} ${yB}`} />
      <path d={rim(cx, rB, yB)} />
      {[0.72, 0.84, 0.93].map(f => {
        const xa = cx - rA + 2 * rA * f, xb = cx - rB + 2 * rB * f
        return <path key={f} {...shade} d={`M${r2(xa)} ${r2(yA + dy(xa, cx, rA) + 1)} L${r2(xb)} ${r2(yB + dy(xb, cx, rB) - 1)}`} />
      })}
    </>
  )
}

// Ring bands round a cylinder (stage joints, cooling fins): front half of a slightly larger rim
export const Rings = ({ cx, rx, ys, grow = 1.5, style }) => ys.map(y => <path key={y} {...style} d={rim(cx, rx + grow, y, 1, cx - rx - grow, cx + rx + grow)} />)

// bolt heads sitting on a rim, spread round the front
export const Bolts = ({ cx, rx, y, angles = [-55, -20, 20, 55] }) => angles.map(a => {
  const x = cx + rx * 0.86 * Math.sin(a * Math.PI / 180)
  return <ellipse key={a} cx={r2(x)} cy={r2(y + dy(x, cx, rx) * 0.86)} rx={r2(1.7 * Math.cos(a * Math.PI / 180) + 0.4)} ry="1" />
})

// Lying cylinders: draw upright geometry and swap the axes, so the visible end face sits on the left
export const Side = ({ children }) => <g transform="matrix(0 1 1 0 0 0)">{children}</g>

// Box with front, top and left faces (receding up-left by d)
export function Box({ x, y, w, h, d = 8, hatch = true }) {
  const ox = d * 0.55, oy = d * 0.35
  return (
    <>
      <path d={`M${x} ${y} H${x + w} V${y + h} H${x} Z M${x} ${y} L${x - ox} ${y - oy} H${x + w - ox} L${x + w} ${y} M${x - ox} ${y - oy} V${y + h - oy} L${x} ${y + h}`} />
      {hatch && range(3, i => <path key={i} {...shade} d={`M${r2(x - ox * (i + 1) / 4)} ${r2(y - oy * (i + 1) / 4 + 1)} V${r2(y + h - oy * (i + 1) / 4 - 1)}`} />)}
    </>
  )
}
