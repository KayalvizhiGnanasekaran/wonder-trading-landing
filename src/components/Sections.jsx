import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CONTACT, NAV, HERO, HERO_PUMPS, PUMP_USES, DEALER_NET, PRODUCTS, ACCESSORIES, FINDER, HELP, PERSONAS, SPECS, WARRANTY, BEHIND, OTHER_RANGES } from '../content.js'
import { DealerNetwork } from './DealerNetwork.jsx'
import { Icon, Reveal, SectionHead } from './ui.jsx'

gsap.registerPlugin(ScrollTrigger)

const wrap = 'mx-auto w-full max-w-6xl px-4 sm:px-6'

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.85)   // dark over the hero, paper after it
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!open) return
    const esc = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])
  const light = solid || open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${light ? 'bg-paper/95 shadow-[0_8px_24px_-18px_rgba(16,40,112,.6)] backdrop-blur-md' : ''}`}>
      <div className="grid h-[76px] w-full grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-7 lg:grid-cols-[1fr_auto_1fr]">
        <a href="#top" onClick={() => setOpen(false)} className="flex shrink-0 items-center" aria-label="Wonder Trading home">
          <img src={light ? '/assets/logo/wt.svg' : '/assets/logo/wt-white.svg'} alt="Wonder Trading" className="h-8 w-auto sm:h-9" />
        </a>
        <nav aria-label="Main" className={`hidden gap-1 rounded-lg p-1 lg:flex ${solid ? 'bg-ink/5' : 'bg-[#050b1c]/70 ring-1 ring-white/10 backdrop-blur-md'}`}>
          {NAV.map(n => (
            <a key={n.href} href={n.href} className={`rounded-md px-4 py-2.5 text-[15px] font-semibold transition-colors ${solid ? 'text-ink/80 hover:bg-white hover:text-pen' : 'text-white/85 hover:bg-white/10 hover:text-white'}`}>{n.label}</a>
          ))}
        </nav>
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp, ${CONTACT.phone} (opens in a new tab)`} className={`btn hidden justify-self-end !min-h-12 !rounded-lg !px-5 text-[15px] lg:inline-flex ${solid ? 'btn--pen' : 'bg-white text-pen hover:bg-paper'}`}>
          <Icon name="whatsapp" className="size-5" />WhatsApp
        </a>
        <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
          className={`grid size-12 place-items-center justify-self-end rounded-lg transition-colors lg:hidden ${light ? 'bg-ink/5 text-pen' : 'bg-[#050b1c]/60 text-white ring-1 ring-white/15 backdrop-blur-md'}`}>
          <Icon name={open ? 'close' : 'menu'} className="size-6" />
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="menu-in border-t border-ink/10 px-4 pb-6 pt-2 lg:hidden">
          {NAV.map(n => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}
              className="flex min-h-14 items-center justify-between border-b border-ink/10 text-2xl font-black italic text-ink [font-stretch:85%]">
              {n.label}<Icon name="arrow" className="size-5 text-pen" />
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

// Hero background: standalone pump sketches drifting left to right (every device).
// Three copies of one strip; the row slides one strip-width (a third) and loops.
// Pointing at (mouse) or touching (finger) any pump lights it and names it — also pumps behind the headline, cards or header:
// we look through everything at the pointer (elementsFromPoint), and the name label sits on a layer above the content.
function HeroPumps() {
  const root = useRef(null)
  const [tag, setTag] = useState(null)
  const [rows, setRows] = useState(() => (window.matchMedia('(orientation: portrait)').matches ? 2 : 1))
  useEffect(() => {
    const m = window.matchMedia('(orientation: portrait)'), f = () => setRows(m.matches ? 2 : 1)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  useEffect(() => {
    const hero = root.current.closest('section')
    let lit = null, frame = 0, px = 0, py = 0
    const light = fig => {
      if (fig === lit) return
      lit?.classList.remove('is-lit')
      lit = fig
      root.current?.querySelectorAll('.hero-strips').forEach(el => el.getAnimations().forEach(a => (fig ? a.pause() : a.play())))
      if (!fig) return setTag(null)
      fig.classList.add('is-lit')
      const r = fig.getBoundingClientRect(), h = hero.getBoundingClientRect()
      const p = HERO_PUMPS.items[+fig.dataset.i]
      // label below the pump if it clears the hero bottom and the phone call bar, else above it (clear of the header), else over its middle
      const TAG = 92, floor = Math.min(h.bottom, window.innerHeight - (window.innerWidth < 640 ? 100 : 0))
      const place = r.bottom + TAG < floor ? 'below' : r.top - TAG > 84 ? 'up' : 'mid'
      const y = place === 'below' ? r.bottom - h.top + 10 : place === 'up' ? r.top - h.top - 10 : (Math.max(r.top, 84) + Math.min(r.bottom, floor)) / 2 - h.top
      setTag({ name: p.name, app: PUMP_USES[p.img], hp: p.hp, x: Math.min(Math.max(r.left + r.width / 2 - h.left, 160), h.width - 160), y, place })
    }
    // listen on the whole page: over the fixed header the pointer never reaches the hero itself
    const check = () => {
      frame = 0
      const h = hero.getBoundingClientRect()
      const inside = px >= h.left && px <= h.right && py >= h.top && py <= h.bottom
      light(inside ? document.elementsFromPoint(px, py).find(el => el.classList?.contains('hp')) || null : null)
    }
    let touch = false, hold = 0
    const move = e => { touch = e.pointerType !== 'mouse'; px = e.clientX; py = e.clientY; if (!frame) frame = requestAnimationFrame(check) }
    const out = () => { cancelAnimationFrame(frame); frame = 0; light(null) }
    // touch: a finger on a pump lights it at once; it stays lit ~2 s after the finger lifts
    const down = e => { if (e.pointerType === 'mouse') return; clearTimeout(hold); touch = true; px = e.clientX; py = e.clientY; cancelAnimationFrame(frame); check() }
    const leave = e => { if (e.pointerType === 'mouse') out() }                    // a lifted finger also 'leaves': ignore that
    const up = e => { if (e.pointerType === 'mouse') return; clearTimeout(hold); hold = setTimeout(out, 2200) }
    // page scrolled: a mouse pointer may now sit on another pump; a finger that scrolls lets go
    const recheck = () => { if (touch) { clearTimeout(hold); out() } else if (!frame) frame = requestAnimationFrame(check) }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('pointerup', up, { passive: true })
    window.addEventListener('pointercancel', up, { passive: true })
    window.addEventListener('scroll', recheck, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up)
      window.removeEventListener('scroll', recheck); document.documentElement.removeEventListener('pointerleave', leave)
      clearTimeout(hold); cancelAnimationFrame(frame); lit?.classList.remove('is-lit')
    }
  }, [])

  const strip = k => (
    <div key={k} className="relative h-full shrink-0" style={{ width: `${HERO_PUMPS.width}cqh` }}>
      {HERO_PUMPS.items.map((p, i) => (
        <figure key={i} data-i={i} className="hp absolute m-0" style={{ left: `${p.x}cqh`, top: `${p.y}cqh`, height: `${p.h}cqh`, width: `${p.h * p.a}cqh` }}>
          <img src={`/assets/hero-pumps/${p.img}.webp`} alt="" draggable="false" className="pointer-events-none block h-full w-full select-none" style={{ rotate: `${p.r}deg` }} />
        </figure>
      ))}
    </div>
  )
  // portrait screens: two rows of half-height pumps (smaller, tighter); the second row starts half a strip along
  return (
    <>
      <div ref={root} aria-hidden="true" onContextMenu={e => e.preventDefault()} className="hero-pumps absolute inset-0 -z-20 flex flex-col">
        {Array.from({ length: rows }, (_, r) => (
          <div key={r} className="hero-row relative min-h-0 flex-1">
            <div className="hero-strips flex h-full w-max" style={r ? { animationDelay: '-45s' } : undefined}>{[0, 1, 2].map(strip)}</div>
          </div>
        ))}
      </div>
      {tag && (
        <p aria-hidden="true" className={`hp-tag pointer-events-none absolute z-20 ${tag.place === 'up' ? 'hp-tag--up' : tag.place === 'mid' ? 'hp-tag--mid' : ''}`} style={{ left: tag.x, top: tag.y }}>
          <strong>{tag.name}</strong><span className="hp-tag__use">{tag.app}</span><span>{tag.hp}</span>
        </p>
      )}
    </>
  )
}

// Hero: the promise and the two first steps, over the drifting pump sketches
export function Hero() {
  return (
    <section id="top" className="hero relative isolate flex min-h-[max(100svh,640px)] flex-col overflow-hidden bg-[#050b1c] text-white">
      <HeroPumps />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_50%_45%,rgba(16,40,112,.55),transparent_70%)]" />
      <div className="pointer-events-none flex w-full flex-1 flex-col items-center justify-center px-4 pb-16 pt-[108px] text-center sm:px-7">
        <h1 className="text-[calc(2.7rem-2px)] sm:text-[clamp(2.7rem,6vw,5.6rem)] font-extrabold italic leading-[.98] tracking-[-0.015em] [font-stretch:85%]">
          {HERO.title.map((l, i) => <span key={i} className={`block ${i > 0 ? 'text-[#b9c6f5]' : ''}`}>{l}</span>)}
        </h1>
        <div className="mt-10 flex flex-wrap justify-center gap-3 *:pointer-events-auto">
          <a href={HERO.catalogue} download className="btn !rounded-lg text-white ring-1 ring-inset ring-white/70 backdrop-blur-sm hover:bg-white/10">Download catalogue<Icon name="chevron" className="size-4" /></a>
          <a href="#finder" className="btn !rounded-lg bg-white text-pen hover:bg-paper">Find your pump</a>
        </div>
      </div>
    </section>
  )
}

// Personas as a card carousel: one tall blue card per buyer — who it is for first (big), then what they want and what we give.
// Desktop: the section pins and the row slides sideways as you scroll, each card drifting at its own height.
// Every screen slides on scroll (phones with a smaller stagger); reduced motion gets a swipeable row instead.
const PERSONA_DRIFT = [[30, -30], [-16, 34], [34, -12], [0, 36]]       // y from → to, px, per card

export function Personas() {
  const section = useRef(null)
  const track = useRef(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const k = window.innerWidth < 640 ? 0.3 : 1                        // phones: gentler drift
      const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth)
      const range = { trigger: section.current, start: 'top top', end: () => `+=${dist() + window.innerHeight * 0.35}`, scrub: 0.6, invalidateOnRefresh: true }
      gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { ...range, pin: true, anticipatePin: 1 } })
      track.current.querySelectorAll('[data-card]').forEach((c, i) => {
        const [from, to] = PERSONA_DRIFT[i % PERSONA_DRIFT.length]
        gsap.fromTo(c, { y: from * k }, { y: to * k, ease: 'none', scrollTrigger: range })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} id="for-you" aria-labelledby="persona-h" className="persona-deck relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#050b1c] pb-12 pt-[86px] text-white sm:pt-[108px]">
      <div className="px-4 sm:px-7 lg:px-[8vw]">
        <h2 id="persona-h" className="text-[28px] font-black italic leading-none [font-stretch:85%] sm:text-5xl">What you want. <span className="text-[#b9c6f5]">What we give.</span></h2>
        <p className="mt-3 hidden text-white/70 sm:block">Find the card that sounds like you.</p>
      </div>
      <ul ref={track} aria-label="Who we work for" className="persona-track mt-5 flex w-max items-start gap-6 px-4 sm:mt-10 sm:px-7 lg:gap-14 lg:px-[8vw]">
        {PERSONAS.map((p, i) => {
          const go = p.cta === 'catalogue' ? { href: HERO.catalogue, download: true, label: 'Download catalogue' } : { href: '#finder', label: 'Find your pump' }
          return (
            <li key={p.id} data-card className="persona-card relative flex shrink-0 flex-col rounded-[6px] bg-pen p-5 shadow-[0_40px_80px_-40px_rgba(0,0,0,.8)] ring-1 ring-white/10 sm:p-7"
              style={{ '--stagger': `${[0, 52, 18, 70][i % 4]}px` }}>
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">For the</span>
                <a href={go.href} download={go.download || undefined} aria-label={`${go.label} (${p.label})`}
                  className="grid size-10 shrink-0 place-items-center rounded bg-white text-pen transition-transform hover:-translate-y-0.5 hover:translate-x-0.5">
                  <Icon name="arrow" className="size-5 -rotate-45" />
                </a>
              </div>
              <div className="mt-2 flex flex-1 flex-col">
                <span className="grid size-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15 sm:size-16"><Icon name={p.icon} className="size-6 text-[#b9c6f5] sm:size-8" /></span>
                <h3 className="mt-3 text-[2.2rem] font-black sm:mt-5 sm:text-[clamp(2.6rem,3.6vw,3.6rem)] italic leading-[.95] tracking-[-0.01em] [font-stretch:85%]">{p.label}</h3>
              </div>
              <p className="text-[17px] font-semibold leading-snug text-white/95 sm:text-[clamp(1.15rem,1.4vw,1.4rem)]">“{p.want}”</p>
              <ul className="mt-3 space-y-1.5 text-[14px] leading-snug text-white/85 sm:mt-4 sm:text-[15px]">
                {p.give.map(g => <li key={g} className="flex gap-2"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-[#b9c6f5]" />{g}</li>)}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function Products() {
  const [open, setOpen] = useState(null)
  return (
    <section id="products" className="wm screen">
      <div className={wrap}>
        <SectionHead title="Products and accessories" lead="Every range comes in an economy and a premium model. Call us for today's price on any of them." />
        <FinderCard />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map(p => (
            <Reveal as="article" id={`p-${p.img}`} key={p.img} className="tile lift group flex scroll-mt-24 flex-col overflow-hidden p-6">
              <button type="button" onClick={() => setOpen(p)} aria-label={`${p.name}, ${p.use}: open full specifications`} className="flex h-48 cursor-zoom-in items-center justify-center rounded-xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-pen">
                <img src={`/assets/products/${p.img}.webp`} alt="" loading="lazy" className="lift__img max-h-full max-w-full object-contain" />
              </button>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-pen">{p.use}</p>
              <h3 className="h-display mt-1 text-2xl">{p.name}</h3>
              <p className="mt-3 text-[15px] font-semibold text-ink">{p.hp} · <span className="font-medium text-ink/75">{p.spec}</span></p>
              <button type="button" onClick={() => setOpen(p)} className="group/specs mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-bold text-pen">
                Full specifications<Icon name="arrow" className="size-4 transition-transform group-hover/specs:translate-x-0.5" />
              </button>
            </Reveal>
          ))}
          <Reveal as="article" className="flex flex-col justify-between rounded-[14px] bg-pen p-6 text-white">
            <div>
              <h3 className="text-2xl font-black italic [font-stretch:85%]">Not sure which pump?</h3>
              <p className="mt-3 leading-relaxed text-white/85">Tell us where the water comes from and where it needs to go. We'll suggest the range and both price options.</p>
            </div>
            <a href={`tel:${CONTACT.tel}`} className="btn mt-6 bg-white text-pen hover:bg-paper"><Icon name="phone" className="size-5" />Call {CONTACT.phone}</a>
          </Reveal>
        </div>

        <Reveal id="accessories" className="mt-16 scroll-mt-24">
          <h3 className="h-display text-[28px]/[1.2] sm:text-4xl">Accessories</h3>
          <p className="mt-2 text-ink/75">Everything to install it.</p>
        </Reveal>
        <Reveal as="ul" className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {ACCESSORIES.map(a => (
            <li key={a.img} className="tile lift flex flex-col items-center p-4 text-center">
              <img src={`/assets/accessories/${a.img}.webp`} alt="" loading="lazy" className="lift__img h-20 w-full object-contain" />
              <span className="mt-3 text-sm font-bold text-ink">{a.name}</span>
            </li>
          ))}
        </Reveal>
      </div>
      <ProductDialog product={open} onClose={() => setOpen(null)} />
    </section>
  )
}

export function Visit() {
  return (
    <section id="visit" className="wm screen">
      <div className={`${wrap} grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center`}>
        <SectionHead kicker="Visit us" title="Come see your pump run." lead="Individual customers buy at the shop — we test your pump in front of you before you take it home." />
        <Reveal className="tile p-6 sm:p-8">
          <p className="h-display text-3xl">{CONTACT.name}</p>
          <a href={`tel:${CONTACT.tel}`} className="mt-2 inline-block text-2xl font-black text-ink hover:text-pen">{CONTACT.phone}</a>
          <address className="mt-5 flex gap-3 not-italic leading-relaxed text-ink/85">
            <Icon name="pin" className="mt-0.5 size-6 shrink-0 text-pen" /><span>{CONTACT.address[0]}<br />{CONTACT.address[1]}</span>
          </address>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`tel:${CONTACT.tel}`} className="btn btn--pen"><Icon name="phone" className="size-5" />Call now</a>
            <a href={CONTACT.maps} target="_blank" rel="noreferrer" className="btn btn--line">Open in Maps<Icon name="arrow" className="size-5" /></a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// Full-screen footer: contact, products from other ranges, back to top
export function Footer() {
  // "…KK Nagar, Trichy – 620 021": city and pincode stay together on their own line below lg
  const full = CONTACT.address.join(' ')
  const cut = full.lastIndexOf(',')
  const footStreet = full.slice(0, cut), footCity = full.slice(cut + 1).trim()
  return (
    <footer className="relative flex min-h-[100svh] flex-col bg-navy text-white/80">
      <div className="flex flex-col items-center gap-6 px-4 pt-[116px] text-center sm:pt-[124px] sm:flex-row sm:items-start sm:justify-between sm:px-7 sm:text-left">
        <div>
          <img src="/assets/logo/wt-white.svg" alt="Wonder Trading" className="mx-auto h-9 w-auto sm:mx-0" />
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.28em] text-white/70">Authorised dealer of Vanora Pumps</p>
        </div>
        <p className="text-sm leading-relaxed sm:text-right">{CONTACT.name} · <a href={`tel:${CONTACT.tel}`} className="font-bold text-white hover:underline">{CONTACT.phone}</a><br />{footStreet},{' '}<br className="lg:hidden" /><span className="whitespace-nowrap">{footCity}</span></p>
      </div>
      <nav aria-labelledby="ranges-h" className="flex flex-1 flex-col justify-center px-4 py-14 sm:px-7">
        <p id="ranges-h" className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">{OTHER_RANGES.title}</p>
        <ul className="mt-5 grid border-t border-white/15 sm:grid-cols-2 sm:gap-x-10">
          {OTHER_RANGES.brands.map(b => (
            <li key={b.name} className="border-b border-white/15">
              {b.href ? (
                <a href={b.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 items-center justify-between gap-4 py-5 text-[clamp(1.75rem,4.4vw,3.25rem)] font-black italic leading-none text-white [font-stretch:85%] transition-colors hover:text-white/75">
                  {b.name}<span className="sr-only"> (opens in a new tab)</span>
                  <Icon name="arrow" className="size-7 shrink-0 -rotate-45 text-white/70 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-9" />
                </a>
              ) : (
                <span className="flex items-center py-5 text-[clamp(1.75rem,4.4vw,3.25rem)] font-black italic leading-none text-white [font-stretch:85%]">{b.name}</span>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex flex-col items-center gap-3 border-t border-white/10 px-4 pb-24 pt-4 text-xs text-white/50 sm:flex-row sm:justify-between sm:px-7 sm:pb-4">
        <p>© {new Date().getFullYear()} Wonder Trading, Trichy</p>
        <a href="#top" className="group inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white">
          Back to top<Icon name="arrow" className="size-4 -rotate-90 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  )
}

// Phone users: call button always in reach
export function MobileCall() {
  return (
    <a href={`tel:${CONTACT.tel}`} className="btn btn--pen fixed inset-x-4 bottom-4 z-40 sm:hidden"><Icon name="phone" className="size-5" />Call {CONTACT.phone}</a>
  )
}


function Select({ id, label, value, onChange, options }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[15px] font-bold text-white/90">{label}</label>
      <div className="relative">
        <select id={id} value={value} onChange={e => onChange(e.target.value)}
          className="h-13 w-full cursor-pointer appearance-none rounded-lg bg-white pl-4 pr-12 text-base font-semibold text-ink outline-none transition-shadow focus-visible:ring-4 focus-visible:ring-[#f2b705]">
          <option value="">Select…</option>
          {options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
        <Icon name="chevron" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-pen" />
      </div>
    </div>
  )
}

function FinderCard() {
  const [src, setSrc] = useState('')
  const [use, setUse] = useState('')
  const picks = src && use ? FINDER.match[src][use].map(k => PRODUCTS.find(p => p.img === k)) : []
  return (
    <Reveal id="finder" aria-labelledby="finder-h" className="mt-12 scroll-mt-24 rounded-[20px] bg-navy p-6 text-white shadow-[0_30px_60px_-30px_rgba(9,36,94,.7)] sm:p-10">
      <div className="max-w-2xl">
        <h3 id="finder-h" className="text-[28px] font-black italic leading-none [font-stretch:85%] sm:text-4xl">{FINDER.title}</h3>
        <p className="mt-3 text-white/80">{FINDER.lead}</p>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Select id="f-src" label="Where is the water?" value={src} onChange={setSrc} options={FINDER.sources} />
        <Select id="f-use" label="What is it for?" value={use} onChange={setUse} options={FINDER.uses} />
      </div>
      <div aria-live="polite">
        {picks.length > 0 && (
          <div key={src + use} className="finder-in mt-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {picks.map(p => (
                <a key={p.img} href={`#p-${p.img}`} className="lift flex items-center gap-4 rounded-[14px] bg-white p-4 text-ink">
                  <img src={`/assets/products/${p.img}.webp`} alt="" className="size-24 shrink-0 object-contain" />
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.2em] text-pen">{p.use}</span>
                    <span className="h-display mt-1 block text-xl">{p.name}</span>
                    <span className="mt-1 block text-sm font-semibold text-ink/75">{p.hp} · {p.spec}</span>
                  </span>
                </a>
              ))}
            </div>
            <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-white/75">{FINDER.note}</p>
              <a href={`tel:${CONTACT.tel}`} className="btn shrink-0 bg-white text-pen hover:bg-paper"><Icon name="phone" className="size-5" />Confirm by call</a>
            </div>
          </div>
        )}
      </div>
    </Reveal>
  )
}

// 16000 -> "16,000"; padded with leading zeros to `digits`
const fmtCount = (n, digits) => String(Math.round(n)).padStart(digits, '0').replace(/\B(?=(\d{3})+(?!\d))/g, ',')

// Odometer positions for value x: one float per digit (ones first), each in [0, 10].
// A column only turns while the column to its right rolls 9 -> 0, like a mechanical counter, so digits always move upward.
function odometer(x, digits) {
  const out = []
  for (let k = 0; k < digits; k++) {
    if (k === 0) { out.push(x % 10); continue }
    const carry = Math.max(0, out[k - 1] - 9)
    out.push(Math.floor(x / 10 ** k) % 10 + carry)
  }
  return out.reverse()
}

const STRIP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0]   // trailing 0 makes the 9 -> 0 roll seamless

// Rolls 00,000 -> target once the number is on screen; each new digit glides up from below and pushes the old one out.
// An invisible copy of the final figure fixes width and baseline, so nothing reflows at any breakpoint.
// Screen readers and reduced-motion users get the final figure.
function CountUp({ to, digits = String(to).length, suffix = '', duration = 2400 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return }
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration)
        setN(to * (1 - Math.pow(1 - p, 4)))   // ease-out: quick spin, digits land slowly
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])

  const cols = odometer(n, digits)
  const final = fmtCount(to, digits)
  let d = 0
  return (
    <span ref={ref} className="whitespace-nowrap">
      <span className="relative inline-block text-[22px] leading-[1.25] tabular-nums">
        <span className="invisible">{final}{suffix.startsWith('+') ? '+' : ''}</span>
        <span aria-hidden="true" className="absolute inset-0 flex">
          {[...final].map((ch, i) => {
            if (ch === ',') return <span key={i}>,</span>
            const v = cols[d++]
            return (
              <span key={i} className="relative h-[1.25em] w-[1ch] overflow-hidden">
                <span className="absolute left-0 top-0 flex flex-col will-change-transform" style={{ transform: `translateY(${-v * 1.25}em)` }}>
                  {STRIP.map((x, j) => <span key={j} className="block h-[1.25em]">{x}</span>)}
                </span>
              </span>
            )
          })}
          {suffix.startsWith('+') && <span>+</span>}
        </span>
      </span>
      <span className="sr-only">{fmtCount(to, 0)}+</span>{suffix.startsWith('+') ? suffix.slice(1) : suffix}
    </span>
  )
}

// Dealers & pumps sold: the network ring on white
export function Network() {
  return (
    <section id="network" aria-labelledby="network-h" className="bg-white text-navy screen">
      <div className={wrap}>
        <Reveal className="text-center">
          <h2 id="network-h" className="text-[34px] font-black italic leading-none [font-stretch:85%] sm:text-5xl">{DEALER_NET.title}</h2>
          <p className="mt-4 text-lg"><strong className="font-extrabold"><CountUp {...DEALER_NET.sold} /></strong> {DEALER_NET.soldText}</p>
        </Reveal>
        <Reveal className="mt-8"><DealerNetwork /></Reveal>
      </div>
    </section>
  )
}

export function Help() {
  return (
    <section id="help" aria-labelledby="help-h" className="bg-paper screen">
      <div className={wrap}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="help-h" className="h-display text-[34px]/[1.111] sm:text-5xl">{HELP.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{HELP.lead}</p>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {HELP.cards.map(c => (
            <Reveal key={c.title} className="flex flex-col items-center text-center">
              <span className="grid size-24 place-items-center rounded-full bg-white text-pen shadow-[0_14px_30px_-20px_rgba(16,40,112,.6)]"><Icon name={c.icon} className="size-12" /></span>
              <h3 className="h-display mt-6 text-3xl">{c.title}</h3>
              <p className="mt-3 max-w-xs flex-1 leading-relaxed text-ink/80">{c.text}</p>
              <a href={c.href === 'tel' ? `tel:${CONTACT.tel}` : c.href} className="btn btn--pen mt-6">{c.cta}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// Product detail: a page-sized view with the catalogue's technical data, outlet sizes, materials and applications.
// Native <dialog> gives the focus trap and Escape; the page underneath stops scrolling while it is open.
function ProductDialog({ product, onClose }) {
  const ref = useRef(null)
  const spec = product && SPECS[product.img]
  useEffect(() => {
    const d = ref.current
    if (!d || !product) return
    if (!d.open) d.showModal()
    d.querySelector('[data-close]')?.focus()
    document.documentElement.classList.add('modal-open')
    d.querySelector('.dlg-scroll')?.scrollTo(0, 0)
  }, [product])
  useEffect(() => {
    const d = ref.current
    const done = () => { document.documentElement.classList.remove('modal-open'); onClose() }
    d.addEventListener('close', done)
    return () => d.removeEventListener('close', done)
  }, [onClose])
  const ask = product && `${CONTACT.whatsapp}?text=${encodeURIComponent(`Hi, I would like today's price for the ${product.name} (${product.use}).`)}`
  return (
    <dialog ref={ref} aria-labelledby="dlg-title" className="dlg m-0 h-[100dvh] max-h-none w-full max-w-none bg-paper p-0 text-ink backdrop:bg-ink/60">
      {product && spec && (
        <div className="dlg-scroll flex h-full flex-col overflow-y-auto overscroll-contain">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-ink/10 bg-paper/90 px-4 py-3 backdrop-blur sm:px-7">
            <p className="truncate text-xs font-bold uppercase tracking-[0.22em] text-pen">Catalogue · page {String(spec.page).padStart(2, '0')}</p>
            <button type="button" onClick={() => ref.current.close()} data-close className="btn btn--line !min-h-11 !px-4">
              <Icon name="close" className="size-5" />Close
            </button>
          </div>
          <div className="mx-auto grid w-full max-w-6xl flex-1 gap-8 px-4 py-8 sm:px-7 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:py-12">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="tile flex aspect-square max-h-[46svh] w-full items-center justify-center p-6 sm:p-10 lg:max-h-none">
                <img src={`/assets/products/${product.img}.webp`} alt={product.name} className="max-h-full max-w-full object-contain" />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-pen">{product.use}</p>
              <h2 id="dlg-title" className="h-display mt-1 text-[34px]/[1.05] sm:text-5xl">{product.name}</h2>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.22em] text-ink/70">Technical data</h3>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                {spec.stats.map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-white p-4 shadow-[0_10px_24px_-20px_rgba(16,40,112,.6)]">
                    <dt className="text-xs font-bold uppercase tracking-[0.18em] text-ink/60">{k}</dt>
                    <dd className="mt-1 text-lg font-extrabold leading-snug text-pen">{v}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.22em] text-ink/70">Nominal outlet size (mm)</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {spec.outlets.map(o => <li key={o} className="rounded-lg bg-pen px-3.5 py-2 text-base font-extrabold tabular-nums text-white">{o}</li>)}
              </ul>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.22em] text-ink/70">Material specification</h3>
              {spec.materials.map(([group, rows]) => (
                <div key={group} className="mt-3 overflow-hidden rounded-xl bg-white shadow-[0_10px_24px_-20px_rgba(16,40,112,.6)]">
                  <p className="bg-pen/[.07] px-4 py-2.5 text-sm font-black uppercase tracking-[0.18em] text-pen">{group}</p>
                  <dl className="divide-y divide-ink/10">
                    {rows.map(([part, mat]) => (
                      <div key={part} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 px-4 py-2.5 text-[15px]">
                        <dt className="font-semibold text-ink/70">{part}</dt>
                        <dd className="font-bold text-ink">{mat}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}

              {spec.features && <>
                <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.22em] text-ink/70">Features</h3>
                <ul className="mt-3 space-y-2">
                  {spec.features.map(f => <li key={f} className="flex gap-2.5 text-[15px] font-semibold"><Icon name="check" className="mt-0.5 size-5 shrink-0 text-pen" />{f}</li>)}
                </ul>
              </>}

              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.22em] text-ink/70">Applications</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {spec.applications.map(a => <li key={a} className="rounded-full bg-white px-3.5 py-2 text-[15px] font-semibold text-ink shadow-[0_8px_18px_-16px_rgba(16,40,112,.7)]">{a}</li>)}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3 pb-20 sm:pb-0">
                <a href={`tel:${CONTACT.tel}`} className="btn btn--pen"><Icon name="phone" className="size-5" />Call for today's price</a>
                <a href={ask} target="_blank" rel="noopener noreferrer" className="btn btn--line"><Icon name="whatsapp" className="size-5" />Ask on WhatsApp</a>
                <a href={HERO.catalogue} download className="btn btn--line">Download catalogue<Icon name="arrow" className="size-5 rotate-90" /></a>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

// How warranty works: year 1 warranty → year 2 service warranty, then the three things a buyer does
export function Warranty() {
  return (
    <section id="warranty" aria-labelledby="warranty-h" className="screen bg-navy text-white">
      <div className={wrap}>
        <Reveal className="max-w-3xl">
          <h2 id="warranty-h" className="text-[34px] font-black italic leading-[1.111] tracking-[-0.01em] [font-stretch:85%] sm:text-5xl">{WARRANTY.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">{WARRANTY.lead}</p>
        </Reveal>
        <Reveal as="ol" className="mt-10 grid overflow-hidden rounded-[18px] ring-1 ring-white/15 sm:grid-cols-2">
          {WARRANTY.years.map((y, i) => (
            <li key={y.tag} className={`relative p-6 sm:p-8 ${i ? 'border-t border-white/15 bg-white/[.05] sm:border-l sm:border-t-0' : 'bg-white/[.11]'}`}>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">{y.tag}</p>
              <p className="mt-2 text-[28px] font-black italic leading-none [font-stretch:85%] sm:text-4xl">{y.title}</p>
              <p className="mt-3 leading-relaxed text-white/80">{y.text}</p>
              {i === 0 && <Icon name="arrow" className="absolute bottom-6 right-6 hidden size-7 text-white/50 sm:block" />}
            </li>
          ))}
        </Reveal>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {WARRANTY.steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-pen"><Icon name={s.icon} className="size-6" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/60">Step {i + 1}</p>
                <h3 className="mt-1 text-2xl font-black italic leading-tight [font-stretch:85%]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-white/80">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10">
          <a href={`tel:${CONTACT.tel}`} className="btn bg-white text-pen hover:bg-paper"><Icon name="phone" className="size-5" />Warranty help · {CONTACT.phone}</a>
        </Reveal>
      </div>
    </section>
  )
}

// Behind the pumps: the manufacturing unit, from the catalogue's own photos
function Photo({ p, className = '' }) {
  return (
    <figure className={`relative overflow-hidden rounded-[18px] bg-ink/10 ${className}`}>
      <img src={`/assets/behind/${p.img}.webp`} alt={p.caption} loading="lazy" className="h-full w-full object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/80 to-transparent px-5 pb-4 pt-12 text-[15px] font-bold text-white">{p.caption}</figcaption>
    </figure>
  )
}

export function Behind() {
  const [first, ...rest] = BEHIND.photos
  return (
    <section id="behind" aria-labelledby="behind-h" className="screen bg-white">
      <div className={wrap}>
        <Reveal className="max-w-3xl">
          <h2 id="behind-h" className="h-display text-[34px]/[1.111] sm:text-5xl">{BEHIND.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{BEHIND.lead}</p>
        </Reveal>
        <Reveal className="mt-10 grid gap-4 sm:h-[min(62svh,640px)] sm:grid-cols-2 sm:grid-rows-[1.5fr_1fr] lg:h-[min(58svh,560px)] lg:grid-cols-[1.6fr_1fr] lg:grid-rows-2">
          <Photo p={first} className="aspect-[4/3] sm:col-span-2 sm:aspect-auto lg:col-span-1 lg:row-span-2" />
          {rest.map(p => <Photo key={p.img} p={p} className="aspect-[4/3] sm:aspect-auto" />)}
        </Reveal>
      </div>
    </section>
  )
}
