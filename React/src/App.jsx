import BackToTop from "@/sections/BackToTop"
import Footer from "@/sections/Footer"
import FreshOnCampus from "@/sections/FreshOnCampus"
import Hero from "@/sections/Hero"
import HowItWorks from "@/sections/HowItWorks"
import Navbar from "@/sections/Navbar"
import Numbers from "@/sections/Numbers"
import SellCta from "@/sections/SellCta"
import SwapHighlight from "@/sections/SwapHighlight"

function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <FreshOnCampus />
        <HowItWorks />
        <SwapHighlight />
        <Numbers />
        <SellCta />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
