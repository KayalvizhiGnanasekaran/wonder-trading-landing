import { useEffect, useState } from 'react'
import { CONTACT, NAV, HERO, PROOF, WHY, PRODUCTS, ACCESSORIES, STEPS, APPLICATIONS, DEALERS, FINDER, HELP } from '../content.js'
import { Icon, Reveal, SectionHead } from './ui.jsx'

const wrap = 'mx-auto w-full max-w-6xl px-4 sm:px-6'

export function Header() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 12)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${solid ? 'bg-paper/90 shadow-[0_8px_24px_-18px_rgba(16,40,112,.6)] backdrop-blur-md' : ''}`}>
      <div className={`${wrap} flex h-[68px] items-center justify-between gap-4`}>
        <a href="#top" className="shrink-0" aria-label="Wonder Trading home">
          <img src="/assets/logo/wt.svg" alt="Wonder Trading" className="h-8 w-auto sm:h-9" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map(n => <a key={n.href} href={n.href} className="text-[15px] font-bold text-ink/80 transition-colors hover:text-pen">{n.label}</a>)}
        </nav>
        <a href={`tel:${CONTACT.tel}`} className="btn btn--pen !min-h-11 !px-4 text-sm sm:!px-5">
          <Icon name="phone" className="size-5" /><span className="hidden sm:inline">{CONTACT.phone}</span><span className="sm:hidden">Call</span>
        </a>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section id="top" className="wm relative overflow-hidden pt-[68px]">
      <div className={`${wrap} grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24`}>
        <Reveal>
          <p className="wt-halo mb-5 text-xs font-bold uppercase tracking-[0.3em] text-ink sm:text-sm">{HERO.eyebrow}</p>
          <h1 className="h-display wt-halo text-5xl sm:text-6xl lg:text-7xl">{HERO.title[0]}<br />{HERO.title[1]}</h1>
          <p className="wt-halo mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">{HERO.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${CONTACT.tel}`} className="btn btn--pen"><Icon name="phone" className="size-5" />Call {CONTACT.phone}</a>
            <a href={CONTACT.maps} target="_blank" rel="noreferrer" className="btn btn--line"><Icon name="pin" className="size-5" />Get directions</a>
          </div>
        </Reveal>
        <Reveal className="relative">
          <div className="tile relative aspect-[5/4] w-full">
            <img src="/assets/products/openwell-big.webp" alt="Vanora horizontal openwell submersible pump" className="absolute left-[4%] top-[8%] w-[62%] drop-shadow-[0_24px_24px_rgba(16,40,112,.25)]" />
            <img src="/assets/products/monoblock.webp" alt="Vanora centrifugal monoblock pump" className="absolute bottom-[6%] right-[5%] w-[46%] drop-shadow-[0_24px_24px_rgba(16,40,112,.25)]" />
            <img src="/assets/products/borewell4.webp" alt="Vanora 4 inch borewell submersible pumps" className="absolute right-[10%] top-[4%] h-[56%] w-auto drop-shadow-[0_18px_18px_rgba(16,40,112,.25)]" />
            <span className="absolute bottom-4 left-4 rounded-full bg-pen px-4 py-2 text-sm font-bold text-white">Economy & premium in every range</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Proof() {
  return (
    <section aria-label="Wonder Trading in numbers" className="bg-pen text-white">
      <div className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4`}>
        {PROOF.map(p => (
          <Reveal key={p.value}>
            <p className="text-4xl font-black italic [font-stretch:85%] sm:text-5xl">{p.value}</p>
            <p className="mt-2 text-sm leading-snug text-white/85 sm:text-base">{p.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Products() {
  return (
    <section id="products" className="wm py-20 sm:py-24">
      <div className={wrap}>
        <SectionHead kicker="Products" title="Seven ranges. Two price levels each." lead="Every range comes in an economy and a premium model. Call us for today's price on any of them." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map(p => (
            <Reveal as="article" key={p.img} className="tile lift group flex flex-col overflow-hidden p-6">
              <div className="flex h-48 items-center justify-center">
                <img src={`/assets/products/${p.img}.webp`} alt={p.name} loading="lazy" className="lift__img max-h-full max-w-full object-contain" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-pen">{p.use}</p>
              <h3 className="h-display mt-1 text-2xl">{p.name}</h3>
              <p className="mt-3 text-[15px] font-semibold text-ink">{p.hp} · <span className="font-medium text-ink/75">{p.spec}</span></p>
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

        <Reveal className="mt-14">
          <h3 className="h-display text-3xl">Accessories</h3>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {ACCESSORIES.map(a => (
              <li key={a.img} className="tile lift flex flex-col items-center p-4 text-center">
                <img src={`/assets/accessories/${a.img}.webp`} alt="" loading="lazy" className="lift__img h-20 w-full object-contain" />
                <span className="mt-3 text-sm font-bold text-ink">{a.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function Why() {
  return (
    <section id="why" className="bg-paper py-20 sm:py-24">
      <div className={wrap}>
        <SectionHead kicker="Why Wonder Trading" title="Bought right, tested first." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(w => (
            <Reveal key={w.title} className="rounded-[14px] bg-white/70 p-6 shadow-[0_1px_0_rgba(16,40,112,.08)]">
              <span className="grid size-12 place-items-center rounded-xl bg-pen text-white"><Icon name={w.icon} /></span>
              <h3 className="h-display mt-5 text-2xl">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/80">{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Buying() {
  return (
    <section id="buying" className="wm py-20 sm:py-24">
      <div className={wrap}>
        <SectionHead kicker="How to buy" title="From our shop to your sump." />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} className="tile relative p-6 pt-8">
              <span className="absolute -top-4 left-6 grid size-9 place-items-center rounded-full bg-pen text-sm font-black text-white">{i + 1}</span>
              <h3 className="h-display text-2xl">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/85">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Applications() {
  return (
    <section aria-labelledby="apps-h" className="bg-paper py-20 sm:py-24">
      <div className={wrap}>
        <Reveal><h2 id="apps-h" className="h-display text-4xl sm:text-5xl">Where our pumps work</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {APPLICATIONS.map(a => (
            <Reveal as="figure" key={a.img} className="lift group relative m-0 aspect-[4/5] overflow-hidden rounded-[14px]">
              <img src={`/assets/applications/${a.img}.webp`} alt="" loading="lazy" className="lift__img absolute inset-0 size-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-4 pt-12 text-lg font-black italic text-white [font-stretch:85%]">{a.title}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Dealers() {
  return (
    <section id="dealers" className="bg-pen py-20 text-white sm:py-24">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2`}>
        <Reveal>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-white/70">Trade</p>
          <h2 className="text-4xl font-black italic leading-none [font-stretch:85%] sm:text-5xl">{DEALERS.title}</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">{DEALERS.lead}</p>
        </Reveal>
        <Reveal className="rounded-[14px] bg-white/8 p-6 ring-1 ring-white/15 sm:p-8">
          <ul className="space-y-4">
            {DEALERS.points.map(p => (
              <li key={p} className="flex gap-3 text-lg"><Icon name={p.includes('hub') ? 'truck' : 'check'} className="mt-0.5 size-6 shrink-0 text-white/80" />{p}</li>
            ))}
          </ul>
          <a href={`tel:${CONTACT.tel}`} className="btn mt-8 w-full bg-white text-pen hover:bg-paper sm:w-auto"><Icon name="phone" className="size-5" />Dealer enquiry · {CONTACT.phone}</a>
        </Reveal>
      </div>
    </section>
  )
}

export function Visit() {
  return (
    <section id="visit" className="wm py-20 sm:py-24">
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

export function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className={`${wrap} flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between`}>
        <div>
          <img src="/assets/logo/wt-white.svg" alt="Wonder Trading" className="h-9 w-auto" />
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.28em] text-white/70">Authorised dealer of Vanora Pumps</p>
        </div>
        <p className="text-sm leading-relaxed">{CONTACT.name} · <a href={`tel:${CONTACT.tel}`} className="font-bold text-white hover:underline">{CONTACT.phone}</a><br />{CONTACT.address.join(' ')}</p>
      </div>
      <p className="border-t border-white/10 pt-4 pb-24 sm:pb-4 text-center text-xs text-white/50">© {new Date().getFullYear()} Wonder Trading, Trichy</p>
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

export function Finder() {
  const [src, setSrc] = useState('')
  const [use, setUse] = useState('')
  const picks = src && use ? FINDER.match[src][use].map(k => PRODUCTS.find(p => p.img === k)) : []
  return (
    <section id="finder" aria-labelledby="finder-h" className="bg-navy py-16 text-white sm:py-20">
      <div className={wrap}>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="finder-h" className="text-4xl font-black italic leading-none [font-stretch:85%] sm:text-5xl">{FINDER.title}</h2>
          <p className="mt-4 text-lg text-white/80">{FINDER.lead}</p>
        </Reveal>
        <Reveal className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          <Select id="f-src" label="Where is the water?" value={src} onChange={setSrc} options={FINDER.sources} />
          <Select id="f-use" label="What is it for?" value={use} onChange={setUse} options={FINDER.uses} />
        </Reveal>
        <div aria-live="polite" className="mx-auto mt-8 max-w-4xl">
          {picks.length > 0 && (
            <div key={src + use} className="finder-in">
              <div className="grid gap-4 sm:grid-cols-2">
                {picks.map(p => (
                  <a key={p.img} href="#products" className="lift flex items-center gap-4 rounded-[14px] bg-white p-4 text-ink">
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
      </div>
    </section>
  )
}

export function Help() {
  return (
    <section id="help" aria-labelledby="help-h" className="bg-paper py-20 sm:py-24">
      <div className={wrap}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="help-h" className="h-display text-4xl sm:text-5xl">{HELP.title}</h2>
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
