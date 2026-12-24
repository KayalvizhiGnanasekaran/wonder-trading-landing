import { Header, Hero, Personas, Network, Products, Help, Visit, Footer, MobileCall } from './components/Sections.jsx'

// Order (client brief, 18 Dec): hero → persona bridge → pumps sold & dealers → products & accessories (finder on top)
// → how can we help (dealers inside) → visit → footer
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Personas />
        <Network />
        <Products />
        <Help />
        <Visit />
      </main>
      <Footer />
      <MobileCall />
    </>
  )
}
