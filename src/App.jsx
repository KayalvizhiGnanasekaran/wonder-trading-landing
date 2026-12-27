import { Header, Hero, Personas, Network, Products, Warranty, Help, Behind, Visit, Footer, MobileCall } from './components/Sections.jsx'

// Order: hero → persona bridge → pumps sold & dealers → products & accessories (finder on top)
// → how warranty works → how can we help → behind the pumps → visit → footer
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Personas />
        <Network />
        <Products />
        <Warranty />
        <Help />
        <Behind />
        <Visit />
      </main>
      <Footer />
      <MobileCall />
    </>
  )
}
