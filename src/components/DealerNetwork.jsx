import { useEffect, useRef, useState } from 'react'
import { DEALER_NET } from '../content.js'

// Dealer network: Trichy shop at the hub, one dot per dealer on the ring, grouped into state arcs.
// Drawn as pipework: a trunk pipe per state from the hub, a curved header pipe along the state's arc, and a branch pipe to every dealer.
// Pipes are hollow (walls stroked, bores cut out with destination-out so joints merge), with water dashes flowing outward.
// Everything takes the section's text colour. Angles in degrees, canvas convention: 0 = east, 90 = south.
const GAP = 6
const START = 62                                   // Tamil Nadu arc starts south-east, then clockwise: Kerala (west), Karnataka (north)

function layout(states) {
  const total = states.reduce((n, s) => n + s.count, 0)
  const span = 360 - GAP * states.length
  let a = START
  return states.map(s => {
    const width = span * s.count / total
    const arc = { ...s, from: a, to: a + width, mid: a + width / 2 }
    a += width + GAP
    return arc
  })
}

const ARCS = layout(DEALER_NET.states)
const TOTAL = DEALER_NET.states.reduce((n, s) => n + s.count, 0)

const rand = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647   // stable layout across renders

function build(arcs) {
  const r = rand(7)
  const dots = []
  arcs.forEach((s, si) => {
    for (let i = 0; i < s.count; i++) {
      const ang = (s.from + (s.to - s.from) * (i + 0.5) / s.count) * Math.PI / 180
      dots.push({ ang, s: si, size: 1.1 + r() * 0.9 })
    }
  })
  return { dots }
}

const rad = d => d * Math.PI / 180
const clamp01 = v => Math.max(0, Math.min(1, v))
const ease = v => 1 - (1 - v) ** 3

export function DealerNetwork() {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const [active, setActive] = useState(null)
  const activeRef = useRef(null)

  useEffect(() => { activeRef.current = active }, [active])

  useEffect(() => {
    const el = wrap.current, cv = canvas.current, ctx = cv.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const net = build(ARCS)
    let w = 0, dpr = 1, raf = 0, visible = false, born = 0, t0 = performance.now()

    const size = () => {
      rgb = ink()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = el.clientWidth
      cv.width = cv.height = Math.round(w * dpr)
      cv.style.width = cv.style.height = `${w}px`
      draw(performance.now())
    }

    const ink = () => (getComputedStyle(el).color.match(/\d+/g) || [9, 36, 94]).slice(0, 3).join(',')
    let rgb = ink()

    const draw = now => {
      const t = still ? 0 : (now - t0) / 1000
      const grow = still ? 1 : clamp01(born ? (now - born) / 1900 : 0)
      const g1 = ease(clamp01(grow / 0.38))              // trunks run out from the hub
      const g2 = ease(clamp01((grow - 0.3) / 0.38))      // headers open along each state's arc
      const g3 = ease(clamp01((grow - 0.6) / 0.4))       // branches reach the dealers
      const c = w / 2, R = w * 0.37, Rm = R * 0.6, act = activeRef.current
      const trunk = Math.max(7, w * 0.024), head = Math.max(5.5, w * 0.018), feed = Math.min(3.2, Math.max(2.2, w * 0.0064))
      const hubR = Math.max(9, w * 0.03)
      const wall = i => act === null ? 0.62 : act === i ? 0.95 : 0.14
      const pt = (ang, r) => [c + Math.cos(ang) * r, c + Math.sin(ang) * r]

      // one path per pipe, reused for wall, bore and water
      const pipes = []
      ARCS.forEach((a, i) => {
        const mid = rad(a.mid), half = (rad(a.to) - rad(a.from)) / 2 - rad(0.4)
        if (g1 > 0) pipes.push({ s: i, w: trunk, cap: 'butt', path: p => { p.moveTo(...pt(mid, hubR * 0.6)); p.lineTo(...pt(mid, hubR * 0.6 + (Rm - hubR * 0.6) * g1)) } })
        if (g2 > 0) {
          pipes.push({ s: i, w: head, cap: 'round', path: p => p.arc(c, c, Rm, mid, mid + half * g2) })
          pipes.push({ s: i, w: head, cap: 'round', path: p => p.arc(c, c, Rm, mid, mid - half * g2, true) })
        }
      })
      if (g3 > 0) for (const d of net.dots)
        pipes.push({ s: d.s, w: feed, cap: 'round', path: p => { p.moveTo(...pt(d.ang, Rm)); p.lineTo(...pt(d.ang, Rm + (R - 1.5 - Rm) * g3)) } })

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, w)
      ctx.lineJoin = 'round'
      const stroke = (pp, width, style) => { ctx.lineWidth = width; ctx.lineCap = pp.cap; ctx.strokeStyle = style; ctx.beginPath(); pp.path(ctx); ctx.stroke() }

      // 1. pipe walls (and the hub, a round tank)
      ctx.globalCompositeOperation = 'source-over'
      for (const pp of pipes) stroke(pp, pp.w, `rgba(${rgb},${wall(pp.s) * (pp.w === feed ? 0.8 : 1)})`)   // branches a shade lighter than trunks and headers
      ctx.fillStyle = `rgba(${rgb},${0.9 * Math.max(g1, 0.001)})`
      ctx.beginPath(); ctx.arc(c, c, hubR, 0, Math.PI * 2); ctx.fill()

      // 2. bores: cut the inside out so every joint opens into the next pipe
      ctx.globalCompositeOperation = 'destination-out'
      for (const pp of pipes) stroke(pp, pp.w * 0.5, '#000')
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(c, c, hubR * 0.62, 0, Math.PI * 2); ctx.fill()

      // 3. water flowing outward through the bores
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = `rgba(${rgb},${0.55 * g1})`; ctx.beginPath(); ctx.arc(c, c, hubR * 0.32, 0, Math.PI * 2); ctx.fill()
      for (const pp of pipes) {
        const bore = pp.w * 0.5, dash = Math.max(2, bore * 1.6), gap = Math.max(3, bore * 2.2)
        ctx.setLineDash([dash, gap])
        ctx.lineDashOffset = -(t * (pp.w === feed ? 14 : 22)) % (dash + gap)
        stroke({ ...pp, cap: 'butt' }, Math.max(0.9, bore * 0.55), `rgba(${rgb},${act === null || act === pp.s ? 0.75 : 0.15})`)
      }
      ctx.setLineDash([])

      // 4. dealers at the pipe ends
      for (const d of net.dots) {
        const on = act === null || act === d.s
        ctx.fillStyle = `rgba(${rgb},${(on ? 0.95 : 0.3) * g3})`
        ctx.beginPath()
        ctx.arc(...pt(d.ang, R), (d.size + feed * 0.35) * (on && act !== null ? 1.3 : 1), 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = now => { draw(now); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0 }
    const start = () => { if (!raf && !still) raf = requestAnimationFrame(loop) }

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible && !born) born = performance.now()
      if (visible) start(); else draw(performance.now())
    }, { threshold: 0.15 })
    const ro = new ResizeObserver(size)
    const onVis = () => { if (!document.hidden && visible) start() }
    const repaint = () => draw(performance.now())
    io.observe(el); ro.observe(el); document.addEventListener('visibilitychange', onVis); cv.addEventListener('repaint', repaint)
    size()
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', onVis); cv.removeEventListener('repaint', repaint) }
  }, [])

  // reduced motion: no loop is running, so repaint once when the highlighted state changes
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) canvas.current?.dispatchEvent(new Event('repaint'))
  }, [active])

  const pos = s => {
    const a = s.mid * Math.PI / 180, r = 46.5
    return { left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%` }
  }

  return (
    <figure className="mx-auto w-full max-w-[540px]">
      <div ref={wrap} role="img" aria-label={`${TOTAL}+ dealers supplied from Trichy: ${DEALER_NET.states.map(s => `${s.label} ${s.count}${s.plus ? '+' : ''}`).join(', ')}`}
        className="relative aspect-square w-full">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0" />
        <span aria-hidden="true" className="absolute left-1/2 top-[calc(50%+18px)] -translate-x-1/2 rounded bg-white/90 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.3em]">{DEALER_NET.hub}</span>
        {ARCS.map((s, i) => {
          const right = Math.cos(s.mid * Math.PI / 180) > 0.2, left = Math.cos(s.mid * Math.PI / 180) < -0.2
          return (
            <button key={s.label} type="button" aria-hidden="true" tabIndex={-1}
              onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
              style={pos(s)}
              className={`absolute -translate-y-1/2 cursor-default whitespace-nowrap transition-opacity ${right ? '' : left ? '-translate-x-full text-right' : '-translate-x-1/2 text-center'} ${active === null || active === i ? 'opacity-100' : 'opacity-40'}`}>
              <span className="block text-3xl font-black italic leading-none [font-stretch:85%] sm:text-4xl">{s.count}{s.plus ? '+' : ''}</span>
              <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.28em] opacity-80">{s.label}</span>
            </button>
          )
        })}
      </div>
      <figcaption className="mt-2 text-center text-[15px]"><strong className="font-extrabold">{TOTAL}+ dealers</strong> {DEALER_NET.caption}</figcaption>
    </figure>
  )
}
