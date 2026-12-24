import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { line, shade, hidden, range, Cyl, Cone, Rings, Bolts, Side, Box } from './draw.jsx'

gsap.registerPlugin(ScrollTrigger)

// The rest of the range, drawn in the same 3D line style as the scroll-assembled borewell.
// Each viewBox ends on the ground line, so the pumps stand on one line in the footer.
// Inside <Side>, coordinates are upright (cx = height on screen, y = distance along the pump).

// Pipe stub standing up from a body, with a threaded mouth
const Port = ({ cx, rx, y0, y1 }) => <>
  <Cyl cx={cx} rx={rx} y0={y0} y1={y1} top="solid" hatch={false} />
  <Rings cx={cx} rx={rx} ys={[y0 + 3, y0 + 5.5]} grow={0} style={shade} />
</>

function Openwell() {
  return (
    <svg viewBox="0 0 250 76" className="block h-auto w-full overflow-visible" aria-hidden="true" {...line}>
      <Port cx={34} rx={7} y0={6} y1={32} />
      <Side>
        <Cyl cx={54} rx={20} y0={14} y1={24} top="solid" shine={false} />
        <Cyl cx={54} rx={20} y0={24} y1={112} top="none" />
        <Rings cx={54} rx={20} ys={[38, 52, 66, 80, 94]} />
        <Cyl cx={54} rx={18.5} y0={112} y1={134} top="none" hatch={false} />
        {range(3, r => [-55, -28, 0, 28, 55].map(a => {
          const t = a * Math.PI / 180, x = 54 + 18.5 * Math.sin(t), w = 2.6 * Math.cos(t) + 0.3
          return <rect key={`${r}-${a}`} x={x - w / 2} y={115 + r * 6.4 + 5.2 * Math.cos(t)} width={w} height="4.4" rx={w / 2} />
        }))}
        <Cyl cx={54} rx={20} y0={134} y1={218} top="none" />
        <Rings cx={54} rx={20} ys={[140, 212]} />
        <Cone cx={54} rA={20} yA={218} rB={13} yB={232} top="none" />
      </Side>
      <path d="M238 56 C246 62 240 70 249 75" />
    </svg>
  )
}

function Monoblock() {
  return (
    <svg viewBox="0 0 226 129" className="block h-auto w-full overflow-visible" aria-hidden="true" {...line}>
      <Port cx={44} rx={9} y0={6} y1={34} />
      <Side>
        <Cyl cx={66} rx={10} y0={6} y1={22} top="solid" hatch={false} />
        <Cyl cx={66} rx={34} y0={22} y1={48} top="solid" />
        <Bolts cx={66} rx={34} y={48} angles={[-60, -20, 20, 60]} />
        <Cyl cx={66} rx={27} y0={48} y1={176} top="none" />
        <Rings cx={66} rx={27} ys={range(19, i => 58 + i * 6)} grow={2.5} style={shade} />
        <Cone cx={66} rA={27} yA={176} rB={22} yB={196} top="none" />
      </Side>
      <Box x={104} y={30} w={30} h={10} d={9} />
      <Box x={70} y={93} w={12} h={30} d={6} hatch={false} />
      <Box x={160} y={93} w={12} h={30} d={6} hatch={false} />
      <Box x={58} y={122} w={140} h={6} d={10} />
    </svg>
  )
}

function SelfPriming() {
  return (
    <svg viewBox="0 0 184 113" className="block h-auto w-full overflow-visible" aria-hidden="true" {...line}>
      <Port cx={26} rx={5.5} y0={6} y1={36} />
      <Port cx={40} rx={5.5} y0={10} y1={36} />
      <Side>
        <Cyl cx={62} rx={27} y0={20} y1={42} top="solid" />
        <ellipse cx={62} cy={13} rx="6" ry="1.7" />
        <Bolts cx={62} rx={27} y={42} angles={[-60, -20, 20, 60]} />
        <Cyl cx={62} rx={22} y0={42} y1={150} top="none" />
        <Rings cx={62} rx={22} ys={range(16, i => 52 + i * 6)} grow={2.2} style={shade} />
        <Cone cx={62} rA={22} yA={150} rB={18} yB={166} top="none" />
      </Side>
      <Box x={84} y={36} w={26} h={8} d={8} />
      <Box x={64} y={86} w={10} h={22} d={5} hatch={false} />
      <Box x={138} y={86} w={10} h={22} d={5} hatch={false} />
      <Box x={52} y={107} w={112} h={5} d={9} />
    </svg>
  )
}

function Booster() {
  return (
    <svg viewBox="0 0 236 109" className="block h-auto w-full overflow-visible" aria-hidden="true" {...line}>
      <Port cx={34} rx={7} y0={8} y1={40} />
      <Side>
        <Cyl cx={58} rx={8} y0={6} y1={20} top="solid" hatch={false} />
        <Rings cx={58} rx={8} ys={[9, 12]} grow={0} style={shade} />
        <Cyl cx={58} rx={17} y0={20} y1={104} top="solid" />
        <Rings cx={58} rx={17} ys={[32, 44, 56, 68, 80, 92]} />
        <path {...hidden} d="M45 24 V100 M71 24 V100" />
        <Cone cx={58} rA={17} yA={104} rB={23} yB={116} top="none" />
        <Cyl cx={58} rx={25} y0={116} y1={204} top="none" />
        <Rings cx={58} rx={25} ys={range(14, i => 124 + i * 6)} grow={2.4} style={shade} />
        <Cone cx={58} rA={25} yA={204} rB={20} yB={220} top="none" />
      </Side>
      <Box x={140} y={27} w={28} h={8} d={8} />
      <Box x={40} y={76} w={10} h={28} d={5} hatch={false} />
      <Box x={128} y={84} w={10} h={20} d={5} hatch={false} />
      <Box x={188} y={84} w={10} h={20} d={5} hatch={false} />
      <Box x={30} y={103} w={190} h={5} d={9} />
    </svg>
  )
}

// width of each drawing as a share of --pump (the borewell's height), so the range keeps true-ish proportions
const RANGE = [
  { id: 'selfpriming', C: SelfPriming, w: 0.5, side: 'left', wide: false },
  { id: 'monoblock', C: Monoblock, w: 0.62, side: 'left', wide: true },
  { id: 'openwell', C: Openwell, w: 0.74, side: 'right', wide: true },
  { id: 'booster', C: Booster, w: 0.66, side: 'right', wide: false },
]

// Line-up in the footer: two pumps either side of the slot where the assembled borewell lands.
export function RangeLineup({ slot }) {
  const root = useRef(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.current.querySelectorAll('[data-range]'), {
        y: 40, opacity: 0, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: root.current.closest('footer'), start: 'top bottom', end: 'top 25%', scrub: 0.6 },
      })
    })
    return () => mm.revert()
  }, [])

  const item = ({ id, C, w, wide }) => (
    <div key={id} data-range className={`${wide ? 'hidden lg:block' : ''} text-white/85`} style={{ width: `calc(var(--range) * ${w})` }}><C /></div>
  )
  return (
    <div ref={root} className="relative flex items-end justify-center gap-[clamp(14px,3.2vw,64px)]">
      {RANGE.filter(r => r.side === 'left').map(item)}
      {slot}
      {RANGE.filter(r => r.side === 'right').map(item)}
      <span aria-hidden="true" className="absolute inset-x-[-6vw] bottom-0 h-px bg-white/20" />
    </div>
  )
}
