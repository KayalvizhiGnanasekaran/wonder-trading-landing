import { K, line, hidden, shade, range, r2, dy, rim, Cyl as CylBase, Cone as ConeBase, Bolts as BoltsBase } from './draw.jsx'

const Cyl = p => <CylBase cx={CX} {...p} />
const Cone = p => <ConeBase cx={CX} {...p} />
const Bolts = p => <BoltsBase cx={CX} {...p} />

// 4" borewell submersible as a 3D technical drawing, built from 8 parts (viewBox units, pump axis at x = 60).
const VB_X = 0, VB_Y = -6, VB_W = 120, VB_H = 562
const CX = 60

const STAGE = { rx: 26, y0: 60, y1: 250 }
const WIN = { x0: 47, x1: 73, y0: 106, y1: 202 }            // cut-away window on the front of the stage stack

function Head() {
  return (
    <>
      <Cyl rx={12} y0={0} y1={16} top="solid" hatch={false} shine={false} />
      {range(4, i => <path key={i} {...shade} d={rim(CX, 12, 4 + i * 3)} />)}
      <Cone rA={12} yA={16} rB={25} yB={30} top="none" />
      <Cyl rx={28} y0={30} y1={54} top="none" />
      <Bolts rx={28} y={40} angles={[-48, 48]} />
      <path {...shade} d={`${rim(CX, 28, 45, 1, 44, 76)}`} />
      <Cyl rx={30} y0={54} y1={60} top="none" hatch={false} shine={false} />
    </>
  )
}

function Stages() {
  const { rx, y0, y1 } = STAGE
  const winY = x => [WIN.y0 + dy(x, CX, rx), WIN.y1 + dy(x, CX, rx)]
  return (
    <>
      <Cyl rx={rx} y0={y0} y1={y1} top="none" hole={WIN} />
      {range(7, i => {
        const y = y0 + (i + 1) * ((y1 - y0) / 8)
        const skip = x => x > WIN.x0 - 0.5 && x < WIN.x1 + 0.5 && y > WIN.y0 - 2 && y < WIN.y1 + 2
        return <g key={i}><path d={rim(CX, rx + 1.5, y, 1, CX - rx - 1.5, CX + rx + 1.5, skip)} /><path {...shade} d={rim(CX, rx + 1.5, y + 2.4, 1, CX - rx - 1.5, CX + rx + 1.5, skip)} /></g>
      })}
      {/* cut-away: edges follow the curve of the body, inner back wall dashed */}
      <path d={`${rim(CX, rx, WIN.y0, 1, WIN.x0, WIN.x1)} ${rim(CX, rx, WIN.y1, 1, WIN.x0, WIN.x1).replace('M', 'M')} M${WIN.x0} ${r2(winY(WIN.x0)[0])} V${r2(winY(WIN.x0)[1])} M${WIN.x1} ${r2(winY(WIN.x1)[0])} V${r2(winY(WIN.x1)[1])}`} />
      <path {...hidden} d={`${rim(CX, rx - 4, WIN.y0 + 2, -1, WIN.x0 + 2, WIN.x1 - 2)} ${rim(CX, rx - 4, WIN.y1 - 2, -1, WIN.x0 + 2, WIN.x1 - 2)}`} />
    </>
  )
}

function Impellers() {
  const ys = [128, 156, 184]
  const shaft = [WIN.y0 + 6, ...ys.flatMap(y => [y - 3.2, y + 5.2]), WIN.y1 + 2]
  return (
    <>
      {range(shaft.length / 2, i => <path key={i} d={`M58.6 ${r2(shaft[i * 2])} V${r2(shaft[i * 2 + 1])} M61.4 ${r2(shaft[i * 2])} V${r2(shaft[i * 2 + 1])}`} />)}
      {ys.map(y => (
        <g key={y}>
          <ellipse cx={CX} cy={y} rx="11" ry={r2(11 * K)} />
          <path d={`M49 ${y} V${y + 2.4} M71 ${y} V${y + 2.4} ${rim(CX, 11, y + 2.4)}`} />
          <ellipse cx={CX} cy={y} rx="4" ry={r2(4 * K)} />
          {[-140, -70, 0, 70, 140, 210].map(a => {
            const t = a * Math.PI / 180, u = (a + 50) * Math.PI / 180
            return <path key={a} {...shade} d={`M${r2(CX + 4 * Math.cos(t))} ${r2(y + 4 * K * Math.sin(t))} Q${r2(CX + 8 * Math.cos(t + 0.5))} ${r2(y + 8 * K * Math.sin(t + 0.5))} ${r2(CX + 11 * Math.cos(u))} ${r2(y + 11 * K * Math.sin(u))}`} />
          })}
        </g>
      ))}
    </>
  )
}

function Strainer() {
  const rx = 25
  return (
    <>
      <Cyl rx={rx} y0={250} y1={256} hatch={false} shine={false} />
      <Cyl rx={rx - 2} y0={256} y1={294} top="none" hatch={false} />
      {range(3, r => [-62, -42, -21, 0, 21, 42, 62].map(a => {
        const t = a * Math.PI / 180, x = CX + (rx - 2) * Math.sin(t), w = 3 * Math.cos(t) + 0.3
        return <rect key={`${r}-${a}`} x={r2(x - w / 2)} y={r2(259 + r * 11.5 + dy(x, CX, rx - 2))} width={r2(w)} height="7.5" rx={r2(w / 2)} />
      }))}
      <Cyl rx={rx} y0={294} y1={300} top="none" hatch={false} shine={false} />
    </>
  )
}

function MotorHead() {
  return (
    <>
      <Cyl rx={26} y0={300} y1={311} hatch={false} />
      <Bolts rx={26} y={300} />
      <Cyl rx={20} y0={311} y1={320} top="none" />
      <Cyl rx={28} y0={320} y1={330} top="full" hatch={false} />
    </>
  )
}

function Motor() {
  const plate = (y, xa = 49, xb = 71) => rim(CX, 28, y, 1, xa, xb)
  return (
    <>
      <Cyl rx={28} y0={330} y1={520} top="none" />
      <path d={`${plate(394)} ${plate(424)} M49 ${r2(394 + dy(49, CX, 28))} V${r2(424 + dy(49, CX, 28))} M71 ${r2(394 + dy(71, CX, 28))} V${r2(424 + dy(71, CX, 28))}`} />
      <path {...shade} d={`${plate(403, 53, 67)} ${plate(409, 53, 67)} ${plate(415, 53, 62)}`} />
    </>
  )
}

function MotorBase() {
  return (
    <>
      <Cone rA={28} yA={520} rB={23} yB={538} top="none" />
      <Cyl rx={18} y0={538} y1={548} top="none" shine={false} />
    </>
  )
}

function CableGuard() {
  const x0 = 86.5, x1 = 93.5, y0 = 64, y1 = 298, cx = (x0 + x1) / 2
  return (
    <>
      <ellipse cx={cx} cy={y0} rx="3.5" ry="1.1" />
      <path d={`M${x0} ${y0} V${y1} M${x1} ${y0} V${y1} ${rim(cx, 3.5, y1)}`} />
      <path {...shade} d={`M${x1 - 1.6} ${y0 + 2} V${y1 - 2}`} />
      {range(6, i => <ellipse key={i} cx={cx} cy={82 + i * 40} rx="1.3" ry="0.8" />)}
      <path d="M88.6 299 C88.6 309 94.5 312 90.6 320 C87.6 326 90.6 330 88.6 334 M92.4 299 C92.4 309 98.3 312 94.4 320 C91.4 326 94.4 330 92.4 334" />
    </>
  )
}

// Parts, top to bottom of the build
const PARTS = [
  { id: 'motor', C: Motor },
  { id: 'base', C: MotorBase },
  { id: 'motorhead', C: MotorHead },
  { id: 'strainer', C: Strainer },
  { id: 'stages', C: Stages },
  { id: 'impellers', C: Impellers },
  { id: 'head', C: Head },
  { id: 'guard', C: CableGuard },
]

// The finished borewell, drawn in the footer line-up between the other pumps
export function BorewellArt() {
  return (
    <svg viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`} className="block h-full w-full overflow-visible" aria-hidden="true">
      {PARTS.map(({ id, C }) => <g key={id} {...line}><C /></g>)}
    </svg>
  )
}
