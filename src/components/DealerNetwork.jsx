import { useEffect, useRef, useState } from 'react'
import { DEALER_NET } from '../content.js'

// Dealer network as a pipe maze: a grid maze of pipes grown from the Trichy tank at the centre, one dealer on each chosen dead end.
// Dead ends are grouped into the three state arcs (Tamil Nadu, Kerala, Karnataka) by angle from Trichy.
// Pipes are hollow: walls stroked, bores cut out with destination-out so bends and tees merge. Water dashes flow only through pipes that reach a dealer.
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


// Grid maze (randomised Prim's spanning tree) inside a disk, grown from the centre cell.
// Dealers sit on dead ends: per state arc, `count` dead ends spread evenly by angle, preferring the outer ring.
function maze(arcs, n = 25, start = 62) {
  const ci = (n - 1) / 2, lim = n / 2 - 0.5
  const inside = (i, j) => Math.hypot(i - ci, j - ci) <= lim
  const id = (i, j) => j * n + i
  for (let seed = 3; seed < 400; seed++) {
    const r = rand(seed)
    const parent = new Map(), depth = new Map(), kids = new Map()
    const root = id(ci, ci)
    parent.set(root, -1); depth.set(root, 0); kids.set(root, [])
    const front = new Set()
    const nb = c => { const i = c % n, j = (c - i) / n; return [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n && inside(a, b)).map(([a, b]) => id(a, b)) }
    nb(root).forEach(c => front.add(c))
    while (front.size) {
      const arr = [...front], c = arr[Math.floor(r() * arr.length)]
      front.delete(c)
      const vis = nb(c).filter(x => parent.has(x)), p = vis[Math.floor(r() * vis.length)]
      parent.set(c, p); depth.set(c, depth.get(p) + 1); kids.set(c, []); kids.get(p).push(c)
      nb(c).forEach(x => { if (!parent.has(x)) front.add(x) })
    }
    const xy = c => { const i = c % n; return [i - ci, (c - i) / n - ci] }   // grid units from centre
    const angOf = c => { const [x, y] = xy(c); let a = Math.atan2(y, x) * 180 / Math.PI; while (a < start) a += 360; while (a >= start + 360) a -= 360; return a }
    const arcOf = a => { for (let k = 0; k < arcs.length; k++) if (a < arcs[k].to + (k < arcs.length - 1 ? (arcs[k + 1].from - arcs[k].to) / 2 : 360)) return k; return 0 }
    const leaves = [...kids].filter(([c, k]) => c !== root && !k.length).map(([c]) => c)
    const dealer = new Map()
    let ok = true
    arcs.forEach((s, k) => {
      const mine = leaves.filter(c => arcOf(angOf(c)) === k)
      const outer = mine.filter(c => Math.hypot(...xy(c)) > lim * 0.5)
      const pool = (outer.length >= s.count ? outer : mine).sort((a, b) => angOf(a) - angOf(b))
      if (pool.length < s.count) { ok = false; return }
      for (let q = 0; q < s.count; q++) dealer.set(pool[Math.floor((q + 0.5) * pool.length / s.count)], k)
    })
    if (!ok) continue
    // which states each pipe feeds: bit per state, from its subtree
    const mask = new Map(), order = [...depth].sort((a, b) => b[1] - a[1]).map(([c]) => c)
    for (const c of order) { let m = dealer.has(c) ? 1 << dealer.get(c) : 0; for (const k of kids.get(c)) m |= mask.get(k); mask.set(c, m) }
    const edgeOf = new Map()
    const edges = [...parent].filter(([c]) => c !== root).map(([c, p]) => { const e = { a: xy(p), b: xy(c), d: depth.get(c), m: mask.get(c), mx: 0 }; edgeOf.set(c, e); return e })
    const dots = [...dealer].map(([c, k]) => ({ p: xy(c), s: k, d: depth.get(c) }))
    return { seed, n, edges, dots, maxD: Math.max(...depth.values()), cells: [...parent.keys()].filter(c => c !== root).map(c => ({ c, p: xy(c), d: depth.get(c), dealer: dealer.has(c) })), parent, edgeOf }
  }
  throw new Error('maze: no seed fits the dealer counts')
}

const MAZE = maze(ARCS, 25, START)
const RADIUS = 0.34                                 // maze radius as a share of the width; leaves room for the exit pipes
const clamp01 = v => Math.max(0, Math.min(1, v))

export function DealerNetwork() {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const [active, setActive] = useState(null)
  const activeRef = useRef(null)

  useEffect(() => { activeRef.current = active }, [active])

  useEffect(() => {
    const el = wrap.current, cv = canvas.current, ctx = cv.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, dpr = 1, raf = 0, visible = false, born = 0, t0 = performance.now()

    const size = () => {
      rgb = ink()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = el.clientWidth
      cv.width = cv.height = Math.round(w * dpr)
      cv.style.width = cv.style.height = `${w}px`
      exits = routeExits()
      draw(performance.now())
    }

    // One pipe per state leaves the maze and points straight at that state's label:
    // from the outermost cell of the column under (or over) the label, vertical, ending a few px short of it.
    let exits = []
    const routeExits = () => {
      const c = w / 2, u = (2 * w * RADIUS) / MAZE.n, box = el.getBoundingClientRect()
      MAZE.edges.forEach(e => { e.mx = 0 })
      return [...el.querySelectorAll('button')].map((b, i) => {
        const r = b.getBoundingClientRect()
        const gx = (r.left + r.width / 2 - box.left - c) / u
        const above = r.top + r.height / 2 - box.top < c
        const ty = ((above ? r.bottom - box.top + 6 : r.top - box.top - 6) - c) / u
        const cols = new Map()
        for (const cell of MAZE.cells) {
          const k = cell.p[0], cur = cols.get(k)
          if (!cur || (above ? cell.p[1] < cur.p[1] : cell.p[1] > cur.p[1])) cols.set(k, cell)
        }
        const pick = [...cols.values()].filter(x => Math.abs(x.p[0] - gx) <= 2.5)
          .sort((a, b) => (a.dealer - b.dealer) || Math.abs(a.p[0] - gx) - Math.abs(b.p[0] - gx))[0]
        if (!pick || (above ? ty >= pick.p[1] : ty <= pick.p[1])) return null
        for (let k = pick.c; MAZE.edgeOf.has(k); k = MAZE.parent.get(k)) MAZE.edgeOf.get(k).mx |= 1 << i   // water runs Trichy -> exit
        // straight out of the maze; if the label sits off this column, two bends just short of it centre the outlet on the label
        const [x0, y0] = pick.p, yj = ty + (above ? 0.9 : -0.9)
        const lo = Math.min(x0, gx), hi = Math.max(x0, gx)
        const clear = (above ? yj < y0 : yj > y0) && [...cols.values()].every(q => q.p[0] < lo - 0.5 || q.p[0] > hi + 0.5 || (above ? yj < q.p[1] - 0.7 : yj > q.p[1] + 0.7))
        const pts = Math.abs(gx - x0) > 0.35 && clear ? [[x0, y0], [x0, yj], [gx, yj], [gx, ty]] : [[x0, y0], [x0, ty]]
        const lens = pts.slice(1).map((q, j) => Math.hypot(q[0] - pts[j][0], q[1] - pts[j][1]))
        return { s: i, d: pick.d, pts, lens, len: lens.reduce((a, b) => a + b, 0) }
      }).filter(Boolean)
    }

    const ink = () => (getComputedStyle(el).color.match(/\d+/g) || [9, 36, 94]).slice(0, 3).join(',')
    let rgb = ink()

    const draw = now => {
      const t = still ? 0 : (now - t0) / 1000
      const grow = still ? 1 : clamp01(born ? (now - born) / 2400 : 0)
      const front = (1 - (1 - grow) ** 2) * (MAZE.maxD + 4)   // how many pipe lengths the water has reached (+3 so the exit pipes finish)
      const c = w / 2, R = w * RADIUS, u = (2 * R) / MAZE.n, act = activeRef.current
      const pipe = u * 0.44, bore = pipe * 0.5
      const X = p => c + p[0] * u, Y = p => c + p[1] * u
      const lit = m => act === null ? m !== 0 : (m >> act) & 1
      const seg = (e, f) => [X(e.a), Y(e.a), X(e.a) + (X(e.b) - X(e.a)) * f, Y(e.a) + (Y(e.b) - Y(e.a)) * f]

      const wet = new Path2D(), dry = new Path2D(), all = new Path2D(), flange = new Path2D(), flangeDim = new Path2D(), flow = []
      for (const e of MAZE.edges) {
        const f = clamp01(front - (e.d - 1))
        if (f <= 0) continue
        const m = e.m | e.mx
        const [x0, y0, x1, y1] = seg(e, f)
        const target = lit(m) ? wet : dry
        target.moveTo(x0, y0); target.lineTo(x1, y1)
        all.moveTo(x0, y0); all.lineTo(x1, y1)
        if (m && (act === null || lit(m))) flow.push([x0, y0, x1, y1, (e.d - 1) * u])
      }
      for (const x of exits) {
        let left = clamp01((front - x.d) / Math.max(1, x.len / 3)) * x.len, run = x.d
        if (left <= 0) continue
        const m = 1 << x.s, on = lit(m), target = on ? wet : dry
        for (let j = 0; j < x.lens.length && left > 0; j++) {
          const f = Math.min(1, left / x.lens[j]), [x0, y0, x1, y1] = seg({ a: x.pts[j], b: x.pts[j + 1] }, f)
          target.moveTo(x0, y0); target.lineTo(x1, y1)
          all.moveTo(x0, y0); all.lineTo(x1, y1)
          if (act === null || on) flow.push([x0, y0, x1, y1, run * u])
          run += x.lens[j]; left -= x.lens[j]
        }
        if (left >= -1e-6) {                                  // fully grown: outlet collar facing the label
          const [p0, p1] = x.pts.slice(-2), dir = Math.sign(p1[1] - p0[1]), lip = u * 0.4
          const ring = on ? flange : flangeDim
          ring.moveTo(X(p1), Y(p1) - dir * lip); ring.lineTo(X(p1), Y(p1))
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, w)
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'

      // 1. walls: pipes that carry water to dealers (or to the hovered state) darker, the rest light
      ctx.globalCompositeOperation = 'source-over'
      ctx.lineWidth = pipe
      ctx.strokeStyle = `rgba(${rgb},${act === null ? 0.2 : 0.1})`; ctx.stroke(dry)
      ctx.strokeStyle = `rgba(${rgb},${act === null ? 0.55 : 0.85})`; ctx.stroke(wet)
      ctx.lineCap = 'butt'; ctx.lineWidth = pipe * 1.9; ctx.stroke(flange)                          // outlet collar at each exit
      ctx.strokeStyle = `rgba(${rgb},${act === null ? 0.2 : 0.1})`; ctx.stroke(flangeDim); ctx.lineCap = 'round'
      const tank = u * 0.95
      ctx.fillStyle = `rgba(${rgb},0.8)`; ctx.beginPath(); ctx.arc(c, c, tank, 0, Math.PI * 2); ctx.fill()

      // 2. bores
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = bore; ctx.strokeStyle = '#000'; ctx.stroke(all); ctx.lineCap = 'butt'; ctx.stroke(flange); ctx.stroke(flangeDim); ctx.lineCap = 'round'
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(c, c, tank * 0.6, 0, Math.PI * 2); ctx.fill()

      // 3. water, dashes phased by distance from Trichy so they run continuously through bends
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = `rgba(${rgb},0.6)`; ctx.beginPath(); ctx.arc(c, c, tank * 0.32, 0, Math.PI * 2); ctx.fill()
      const dash = Math.max(1.6, u * 0.32), gap = Math.max(2.4, u * 0.42), period = dash + gap
      ctx.setLineDash([dash, gap]); ctx.lineCap = 'butt'
      ctx.lineWidth = Math.max(0.9, bore * 0.6); ctx.strokeStyle = `rgba(${rgb},0.6)`
      for (const [x0, y0, x1, y1, from] of flow) {
        ctx.lineDashOffset = (from - t * u * 1.6) % period
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke()
      }
      ctx.setLineDash([])

      // 4. dealers on their dead ends, popping in as the water arrives
      for (const d of MAZE.dots) {
        const k = clamp01((front - d.d) * 1.5)
        if (k <= 0) continue
        const on = act === null || act === d.s
        ctx.fillStyle = `rgba(${rgb},${on ? 0.8 : 0.22})`
        ctx.beginPath()
        ctx.arc(X(d.p), Y(d.p), pipe * 0.62 * k * (on && act !== null ? 1.25 : 1), 0, Math.PI * 2)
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
      <figcaption className="mt-14 text-center text-[15px] sm:mt-2"><strong className="font-extrabold">{TOTAL}+ dealers</strong> {DEALER_NET.caption}</figcaption>
    </figure>
  )
}
