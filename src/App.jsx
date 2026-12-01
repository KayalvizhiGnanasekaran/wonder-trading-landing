import { Header, Hero, Proof, Finder, Products, Why, Buying, Applications, Help, Dealers, Visit, Footer, MobileCall } from './components/Sections.jsx'

// Order = content hierarchy: promise → proof → finder → products → reasons → how to buy → uses → help → trade → visit
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Finder />
        <Products />
        <Why />
        <Buying />
        <Applications />
        <Help />
        <Dealers />
        <Visit />
      </main>
      <Footer />
      <MobileCall />
    </>
  )
}
