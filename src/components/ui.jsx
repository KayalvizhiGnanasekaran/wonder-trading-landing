import { useEffect, useRef } from 'react'

// Line icons, 24px grid, stroke = currentColor
const PATHS = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  factory: 'M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17zM7 17h2M12 17h2M17 17h2',
  scale: 'M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
  gauge: 'M4 15a8 8 0 1 1 16 0M12 15l4-5M3 19h18',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5L15.5 10',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  gift: 'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7S10 3 7.5 3.5 7 7 12 7zM12 7s2-4 4.5-3.5S17 7 12 7z',
  truck: 'M2 6h11v10H2zM13 10h4l4 4v2h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  store: 'M3 9l1.6-5h14.8L21 9M3 9h18M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v8h14v-8M10 20v-5h4v5',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.4 2.4-2.3-.6-.6-2.3z',
  chevron: 'M6 9l6 6 6-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  whatsapp: 'M3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 3.1 3.1zM9 8.5h1.6l.8 2-1 .7a4.5 4.5 0 0 0 2.4 2.4l.7-1 2 .8V15a1 1 0 0 1-1 1A6.5 6.5 0 0 1 8 9.5a1 1 0 0 1 1-1',
  close: 'M6 6l12 12M18 6 6 18',
  bolt: 'M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z',
  ruler: 'M3 16.5 16.5 3 21 7.5 7.5 21zM7.5 12l2 2M10.5 9l2 2M13.5 6l2 2',
  home: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6',
  building: 'M4 21V4h9v17M13 9h7v12M2 21h20M7.5 8h2M7.5 12h2M7.5 16h2M16 13h1.5M16 17h1.5',
}
export function Icon({ name, className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>
  )
}

// Fade-up when a block scrolls into view
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal()
  return <Tag ref={ref} className={`reveal ${className}`} {...rest}>{children}</Tag>
}

// Section heading: pen-blue band label + display title
// kickerBelow: the small uppercase label sits under the heading instead of above it
export function SectionHead({ kicker, title, lead, center = false, kickerBelow = false }) {
  const tag = kicker && <p className={`${kickerBelow ? 'mt-3' : 'mb-3'} text-sm font-bold uppercase tracking-[0.28em] text-pen`}>{kicker}</p>
  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {!kickerBelow && tag}
      <h2 className="h-display text-[34px]/[1.111] sm:text-5xl">{title}</h2>
      {kickerBelow && tag}
      {lead && <p className="mt-4 text-lg leading-relaxed text-ink/80">{lead}</p>}
    </Reveal>
  )
}
