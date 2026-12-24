import { useEffect, useRef, useState } from 'react'
import { DEALER_NET } from '../content.js'

// Dealer network: Trichy shop at the hub, one dot per dealer on the ring, grouped into state arcs.
// Hairline curves breathe like water leaving an impeller. Lines, dots and hub take the section's text colour. Canvas, because ~260 curves are redrawn every frame.
// Angles in degrees, canvas convention: 0 = east, 90 = south. Arcs sit roughly where each state lies from Trichy.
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

function build(arcs, perDot) {
  const r = rand(7)
  const dots = [], lines = []
  arcs.forEach((s, si) => {
    for (let i = 0; i < s.count; i++) {
      const ang = (s.from + (s.to - s.from) * (i + 0.5) / s.count) * Math.PI / 180
      dots.push({ ang, s: si, size: 0.9 + r() * 1.3 })
      for (let k = 0; k < perDot; k++)
        lines.push({ ang, s: si, swirl: 0.12 + r() * 0.16, amp: 0.05 + r() * 0.22, speed: 0.25 + r() * 0.5, phase: r() * Math.PI * 2 })
    }
  })
  return { dots, lines }
}

export function DealerNetwork() {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const [active, setActive] = useState(null)
  const activeRef = useRef(null)

  useEffect(() => { activeRef.current = active }, [active])

  useEffect(() => {
    const el = wrap.current, cv = canvas.current, ctx = cv.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const net = build(ARCS, window.innerWidth < 640 ? 1 : 2)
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
      const grow = still ? 1 : Math.min(1, born ? (now - born) / 1400 : 0)
      const e = 1 - (1 - grow) ** 3
      const c = w / 2, R = w * 0.37, act = activeRef.current
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, w)
      ctx.globalCompositeOperation = 'source-over'
      ctx.lineWidth = 0.7
      for (const l of net.lines) {
        const x = c + Math.cos(l.ang) * R * e, y = c + Math.sin(l.ang) * R * e
        const nx = -Math.sin(l.ang), ny = Math.cos(l.ang)                 // sideways from the spoke
        const bend = R * e * (l.swirl + Math.sin(t * l.speed + l.phase) * l.amp)
        const on = act === null ? 0.22 : act === l.s ? 0.6 : 0.06
        ctx.strokeStyle = `rgba(${rgb},${on * e})`
        ctx.beginPath()
        ctx.moveTo(c, c)
        ctx.quadraticCurveTo((c + x) / 2 + nx * bend, (c + y) / 2 + ny * bend, x, y)
        ctx.stroke()
      }
      ctx.globalCompositeOperation = 'source-over'
      for (const d of net.dots) {
        const on = act === null || act === d.s
        ctx.fillStyle = `rgba(${rgb},${(on ? 0.95 : 0.3) * e})`
        ctx.beginPath()
        ctx.arc(c + Math.cos(d.ang) * R * e, c + Math.sin(d.ang) * R * e, d.size * (on && act !== null ? 1.35 : 1), 0, Math.PI * 2)
        ctx.fill()
      }
      const g = ctx.createRadialGradient(c, c, 0, c, c, 22)
      g.addColorStop(0, `rgba(${rgb},${0.9 * e})`); g.addColorStop(1, `rgba(${rgb},0)`)
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c, c, 22, 0, Math.PI * 2); ctx.fill()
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
