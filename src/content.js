// All page copy in one place — edit here, not in the components.

export const CONTACT = {
  name: 'Syed Riyaz',
  phone: '99407 15902',
  tel: '+919940715902',
  whatsapp: 'https://wa.me/919940715902',
  address: ['Aranya Nagar, Olaiyur Main Road,', 'KK Nagar, Trichy – 620 021'],
  maps: 'https://www.google.com/maps/search/?api=1&query=Aranya+Nagar%2C+Olaiyur+Main+Road%2C+KK+Nagar%2C+Tiruchirappalli+620021',
}

export const NAV = [
  { href: '#products', label: 'Products' },
  { href: '#help', label: 'Help' },
  { href: '#visit', label: 'Visit us' },
]

export const HERO = {
  title: ['Factory-direct pumps,', 'tested in front of you.'],
  catalogue: '/assets/docs/wonder-trading-catalogue.pdf',
}

// Hero background: standalone pump sketches drifting left to right; hover names the pump.
// Only sketches of ranges we sell, some twice at another size. Irregular tight packing (wm/pack.py), seamless left-right,
// running past the top and bottom edges so no empty band shows.
// x, y, h in % of hero height (cqh); r = tilt in degrees; a = width / height of the image.
// One key application per pump, shown in the hero pump label under the name
export const PUMP_USES = {
  agri: 'Irrigating farmland from open wells',
  'openwell-black': 'Lifting water from an open well to the tank',
  openwell: 'Lifting water from an open well to the tank',
  borewell: 'Drawing water from deep borewells',
  'sub-b': 'Drawing water from deep borewells',
  monoblock: 'High-flow water for homes and farms',
  'centrifugal-teal': 'High-flow water for homes and farms',
  selfpriming: 'Sump to overhead tank, every day',
  booster: 'Steady pressure for taps and showers',
  suction: 'Filling tanks from a ground-level sump',
}

export const HERO_PUMPS = {
  width: 214,
  items: [
    { img: 'booster', a: 1.338, name: 'Booster Pump', hp: '0.5–2.0 HP', x: 5.4, y: -2.3, h: 20.1, r: -8.8 },
    { img: 'openwell-black', a: 1.487, name: 'Horizontal Openwell Submersible', hp: 'Domestic · 0.5–3.0 HP', x: 11.5, y: 31.3, h: 19.3, r: 0.1 },
    { img: 'suction', a: 1.267, name: 'Suction Pump', hp: '0.5–1.0 HP', x: 11.6, y: 53.0, h: 23.4, r: -3.8 },
    { img: 'centrifugal-teal', a: 1.244, name: 'Centrifugal Monoblock', hp: '0.5–2.0 HP', x: 44.4, y: 66.1, h: 16.3, r: 8.1 },
    { img: 'openwell', a: 1.138, name: 'Horizontal Openwell Submersible', hp: 'Domestic · 0.5–3.0 HP', x: 44.7, y: 33.8, h: 21.9, r: 7.8 },
    { img: 'monoblock', a: 1.201, name: 'Centrifugal Monoblock', hp: '0.5–2.0 HP', x: 44.7, y: 5.2, h: 23.9, r: 7.0 },
    { img: 'selfpriming', a: 1.415, name: 'Self Priming Peripheral', hp: '0.5–1.5 HP', x: 54.4, y: 86.7, h: 17.0, r: -8.1 },
    { img: 'selfpriming', a: 1.415, name: 'Self Priming Peripheral', hp: '0.5–1.5 HP', x: 67.5, y: 63.4, h: 18.1, r: 2.1 },
    { img: 'suction', a: 1.267, name: 'Suction Pump', hp: '0.5–1.0 HP', x: 76.5, y: 30.7, h: 16.1, r: 2.5 },
    { img: 'openwell', a: 1.138, name: 'Horizontal Openwell Submersible', hp: 'Domestic · 0.5–3.0 HP', x: 89.8, y: 1.0, h: 24.9, r: -8.0 },
    { img: 'suction', a: 1.267, name: 'Suction Pump', hp: '0.5–1.0 HP', x: 95.1, y: 50.4, h: 16.4, r: 2.1 },
    { img: 'booster', a: 1.338, name: 'Booster Pump', hp: '0.5–2.0 HP', x: 95.3, y: 74.0, h: 22.0, r: -2.6 },
    { img: 'sub-b', a: 0.12, name: '4″ Borewell Submersible', hp: '0.5–7.5 HP', x: 122.9, y: 8.8, h: 50.4, r: -3.8 },
    { img: 'booster', a: 1.338, name: 'Booster Pump', hp: '0.5–2.0 HP', x: 133.4, y: 49.7, h: 20.8, r: 8.2 },
    { img: 'monoblock', a: 1.201, name: 'Centrifugal Monoblock', hp: '0.5–2.0 HP', x: 134.6, y: -3.3, h: 19.6, r: -7.4 },
    { img: 'agri', a: 1.849, name: 'Horizontal Openwell Submersible', hp: 'Agriculture · 3.0–15.0 HP', x: 143.8, y: 82.4, h: 20.9, r: 0.2 },
    { img: 'openwell-black', a: 1.487, name: 'Horizontal Openwell Submersible', hp: 'Domestic · 0.5–3.0 HP', x: 146.8, y: 21.3, h: 23.0, r: -7.4 },
    { img: 'centrifugal-teal', a: 1.244, name: 'Centrifugal Monoblock', hp: '0.5–2.0 HP', x: 165.7, y: 49.8, h: 23.2, r: 7.6 },
    { img: 'agri', a: 1.849, name: 'Horizontal Openwell Submersible', hp: 'Agriculture · 3.0–15.0 HP', x: 171.3, y: -2.7, h: 19.1, r: -4.6 },
    { img: 'monoblock', a: 1.201, name: 'Centrifugal Monoblock', hp: '0.5–2.0 HP', x: 184.5, y: 83.1, h: 19.3, r: -3.4 },
    { img: 'borewell', a: 0.17, name: '4″ Borewell Submersible', hp: '0.5–7.5 HP', x: 197.8, y: 19.3, h: 58.1, r: 0.8 },
    { img: 'selfpriming', a: 1.415, name: 'Self Priming Peripheral', hp: '0.5–1.5 HP', x: 209.9, y: 84.8, h: 20.6, r: -0.4 },
    { img: 'sub-b', a: 0.12, name: '4″ Borewell Submersible', hp: '0.5–7.5 HP', x: 212.8, y: 21.4, h: 61.7, r: 6.1 },
  ],
}

// Hero bridge: what each buyer wants → what Wonder Trading gives. Approved facts only (persona doc, section 05).
// cta = which hero button leads for this buyer.
export const PERSONAS = [
  { id: 'home', label: 'Home owner', icon: 'home', cta: 'finder',
    want: 'Honest advice on the right pump, not the costly one.',
    give: ['The right model for your water source, in economy or premium', 'Every pump tested in front of you before you take it', '1 year warranty + 1 year service warranty with bill, plus free tape kit and gift'] },
  { id: 'plumber', label: 'Plumber', icon: 'wrench', cta: 'finder',
    want: 'You need a shop that supports you, not a shop that argues.',
    give: ['Every pump tested before it leaves the shop', 'Technical support on call while you install', 'With open spare part details'] },
  { id: 'electrician', label: 'Electrician', icon: 'bolt', cta: 'finder',
    want: 'A pump that starts first time, with the right panel to match.',
    give: ['Every pump tested before it leaves the shop', 'Control panels and capacitors from the same counter', 'Technical support on call while you install'] },
  { id: 'engineer', label: 'Engineer', icon: 'ruler', cta: 'catalogue',
    want: 'Clear numbers on how high and how much water each pump lifts.',
    give: ['Head and flow for every model in the catalogue', 'Economy and premium models in every range', 'Every pump tested before it leaves the shop'] },
  { id: 'builder', label: 'Builder', icon: 'building', cta: 'catalogue',
    want: 'The same tested quality on every site, with a bill and warranty.',
    give: ['Every pump tested before it leaves the shop', '1 + 1 warranty on bill purchase', 'Pumps and accessories from one shop'] },
  { id: 'dealer', label: 'Dealer', icon: 'store', cta: 'catalogue',
    want: 'Factory-direct dealer price and stock that does not come back.',
    give: ['Supplied direct from the factory in Coimbatore', '100% tested dispatch, so fewer returns', 'Delivered to your nearest transport hub'] },
]

export const PRODUCTS = [
  { img: 'openwell', name: 'Horizontal Openwell Submersible', use: 'Domestic', hp: '0.5–3.0 HP', spec: 'Up to 40 m head · 600 lpm' },
  { img: 'openwell-big', name: 'Horizontal Openwell Submersible', use: 'Agriculture', hp: '3.0–15.0 HP', spec: 'Up to 55 m head · 1500 lpm' },
  { img: 'borewell4', name: '4″ Borewell Submersible', use: 'Borewell', hp: '0.5–7.5 HP', spec: 'Up to 480 m head · 400 lpm' },
  { img: 'monoblock', name: 'Centrifugal Monoblock', use: 'Domestic & farm', hp: '0.5–2.0 HP', spec: 'Up to 38 m head · 850 lpm' },
  { img: 'selfpriming', name: 'Self Priming Peripheral', use: 'Domestic', hp: '0.5–1.5 HP', spec: 'Up to 60 m head · 60 lpm' },
  { img: 'booster', name: 'Booster Pumps', use: 'Pressure boosting', hp: '0.5–2.0 HP', spec: 'Up to 60 m head · 140 lpm' },
  { img: 'suction', name: 'Suction Pumps', use: 'Tank filling', hp: '0.5–1.0 HP', spec: 'Up to 40 m head · 57 lpm' },
]

export const ACCESSORIES = [
  { img: 'flat-cable', name: 'Flat Cable' }, { img: 'rope', name: 'Rope' }, { img: 'nrv', name: 'NRV' },
  { img: 'flanges', name: 'Flanges' }, { img: 'capacitors', name: 'Capacitors' },
  { img: 'control-panel', name: 'Pump Control Panel' }, { img: 'borewell-fittings', name: 'Borewell Fittings' },
]

export const DEALERS = {
  title: 'For dealers',
  lead: 'Stock tested pumps with steady supply from the factory, and support for your customers after the sale.',
  points: ['Full range, economy and premium', 'Delivered to your nearest transport hub', 'Technical support for your customers by phone'],
}

// Dealers & pumps sold section (after the persona bridge). Order = clockwise round the ring from the south-east.
export const DEALER_NET = {
  title: 'Our dealer network',
  sold: { to: 16000, digits: 5, suffix: '+ pumps' }, // counts up from 00,000 when the section scrolls into view
  soldText: 'supplied to Bangalore & Kerala since 2019.',
  hub: 'Trichy',
  states: [
    { label: 'Tamil Nadu', count: 10 },
    { label: 'Kerala', count: 20 },
    { label: 'Karnataka', count: 100, plus: true },
  ],
  caption: 'stock pumps through us.',
}

// "Find your pump" — a starting suggestion from the catalogue's application lists; the call confirms it.
export const FINDER = {
  title: 'Find your pump',
  lead: 'Tell us where the water is and what it is for. We will show the ranges to start with.',
  sources: [
    { id: 'openwell', label: 'Open well' },
    { id: 'borewell', label: 'Borewell' },
    { id: 'sump', label: 'Sump / underground tank' },
    { id: 'corporation', label: 'Corporation water line' },
  ],
  uses: [
    { id: 'home', label: 'Home water supply' },
    { id: 'farm', label: 'Farm & irrigation' },
    { id: 'building', label: 'Apartment / building' },
    { id: 'pressure', label: 'Better pressure at taps & showers' },
  ],
  // source -> use -> product img keys (see PRODUCTS)
  match: {
    openwell: { home: ['openwell'], farm: ['openwell-big', 'monoblock'], building: ['openwell', 'openwell-big'], pressure: ['booster'] },
    borewell: { home: ['borewell4'], farm: ['borewell4'], building: ['borewell4'], pressure: ['booster'] },
    sump: { home: ['selfpriming', 'monoblock'], farm: ['monoblock'], building: ['monoblock', 'selfpriming'], pressure: ['booster'] },
    corporation: { home: ['suction'], farm: ['suction'], building: ['suction'], pressure: ['booster'] },
  },
  note: 'A starting point only. Call us with your depth and tank height and we will confirm the exact model.',
}

export const HELP = {
  title: 'How can we help you?',
  lead: 'Buying one pump for your home, stocking pumps for your shop, or sorting out one you already have — call and we will guide you.',
  cards: [
    { icon: 'store', title: 'Ready to buy?', text: 'Visit the shop, choose economy or premium, and watch your pump tested before you take it home.', cta: 'Call to check stock', href: 'tel' },
    { icon: 'truck', title: 'Are you a dealer?', text: 'Stock the full range with delivery to your nearest transport hub.', cta: 'Dealer details', href: '#dealers' },
    { icon: 'wrench', title: 'Need technical help?', text: 'Our team guides your plumber and electrician by phone, and helps with warranty on billed pumps.', cta: 'Call for support', href: 'tel' },
  ],
}
