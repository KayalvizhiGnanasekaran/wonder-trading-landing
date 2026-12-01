// All page copy in one place — edit here, not in the components.

export const CONTACT = {
  name: 'Syed Riyaz',
  phone: '99407 15902',
  tel: '+919940715902',
  address: ['Aranya Nagar, Olaiyur Main Road,', 'KK Nagar, Trichy – 620 021'],
  maps: 'https://www.google.com/maps/search/?api=1&query=Aranya+Nagar%2C+Olaiyur+Main+Road%2C+KK+Nagar%2C+Tiruchirappalli+620021',
}

export const NAV = [
  { href: '#products', label: 'Products' },
  { href: '#why', label: 'Why us' },
  { href: '#buying', label: 'How to buy' },
  { href: '#dealers', label: 'Dealers' },
  { href: '#visit', label: 'Visit' },
]

export const HERO = {
  eyebrow: 'Authorised dealer · Vanora Pumps, Coimbatore',
  title: ['Direct from the', 'Vanora factory.'],
  lead: 'Economy and premium models in every range, so you choose by budget, not by compromise. Every pump is tested in front of you before you take it home.',
}

export const PROOF = [
  { value: '16,000+', label: 'pumps supplied to Bangalore & Kerala since 2019' },
  { value: '130+', label: 'dealers across Karnataka, Kerala & Tamil Nadu' },
  { value: '1 + 1', label: 'years warranty + service warranty, with bill' },
  { value: '100%', label: 'pumps tested before they leave the shop' },
]

export const WHY = [
  { icon: 'factory', title: 'Factory direct', text: 'Supplied straight from Vanora Pumps, Coimbatore.' },
  { icon: 'scale', title: 'Economy & premium', text: 'Both options in every range, so the pump fits your budget as well as your water need.' },
  { icon: 'gauge', title: 'Tested in front of you', text: 'We run every pump on our testing setup before you take it away. 100% tested, every time.' },
  { icon: 'shield', title: '1 + 1 warranty', text: 'One year warranty plus one year service warranty on billed purchases. Terms vary by model.' },
  { icon: 'list', title: 'Clear spare-part details', text: 'Transparent details of every spare part, so you know exactly what is inside your pump.' },
  { icon: 'gift', title: 'Tape kit & a gift', text: 'Every individual customer gets a free tape kit and a complimentary gift with their pump.' },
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

export const STEPS = [
  { title: 'Visit the shop', text: 'Pumps are sold at our Trichy shop. Home delivery is for dealers only.' },
  { title: 'Pick economy or premium', text: 'We show you both options in the range you need, so you choose by budget.' },
  { title: 'Watch it tested', text: 'Your pump runs on our testing setup before it is packed. You see it work first.' },
  { title: 'Take it home, with support', text: 'Bill, 1 + 1 warranty, tape kit and a gift. Our team guides your plumber and electrician by phone.' },
]

export const APPLICATIONS = [
  { img: 'domestic', title: 'Homes' }, { img: 'agriculture', title: 'Farms & irrigation' },
  { img: 'industrial', title: 'Industry' }, { img: 'buildings', title: 'Apartments & buildings' },
]

export const DEALERS = {
  title: 'For dealers',
  lead: 'More than 100 dealers in Bangalore, 20 in Kerala and 10 in Tamil Nadu stock pumps through us.',
  points: ['Full Vanora range, economy and premium', 'Delivered to your nearest transport hub', 'Technical support for your customers by phone'],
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
    { icon: 'truck', title: 'Are you a dealer?', text: 'Stock the full Vanora range with delivery to your nearest transport hub.', cta: 'Dealer enquiry', href: '#dealers' },
    { icon: 'wrench', title: 'Need technical help?', text: 'Our team guides your plumber and electrician by phone, and helps with warranty on billed pumps.', cta: 'Call for support', href: 'tel' },
  ],
}
