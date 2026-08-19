import Nav from './components/layout/Nav'
import Footer from './components/layout/Footer'
import WhatsappButton from './components/layout/WhatsappButton'
import StickyOrderBar from './components/layout/StickyOrderBar'
import Hero from './components/sections/Hero'
import Tray from './components/sections/Tray'
import HowItWorks from './components/sections/HowItWorks'
import Companies from './components/sections/Companies'
import FAQ from './components/sections/FAQ'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <>
      <a
        href="#order"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-tinta focus:px-5 focus:py-3 focus:text-crema"
      >
        Ir a hacer un pedido
      </a>
      <Nav />
      <main className="pb-16 md:pb-0">
        <Hero />
        <Tray />
        <HowItWorks />
        <Companies />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsappButton />
      <StickyOrderBar />
    </>
  )
}
