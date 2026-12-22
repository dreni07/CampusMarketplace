import BackToTop from "@/sections/BackToTop"
import FreshOnCampus from "@/sections/FreshOnCampus"
import Navbar from "@/sections/Navbar"
import SellCta from "@/sections/SellCta"

function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <FreshOnCampus />
        <SellCta />
      </main>
      <BackToTop />
    </>
  )
}

export default App
