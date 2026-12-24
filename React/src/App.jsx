import BackToTop from "@/sections/BackToTop"
import Footer from "@/sections/Footer"
import FreshOnCampus from "@/sections/FreshOnCampus"
import HowItWorks from "@/sections/HowItWorks"
import Navbar from "@/sections/Navbar"
import SellCta from "@/sections/SellCta"
import SwapHighlight from "@/sections/SwapHighlight"

function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <FreshOnCampus />
        <HowItWorks />
        <SwapHighlight />
        <SellCta />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
