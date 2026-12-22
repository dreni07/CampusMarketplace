import BackToTop from "@/sections/BackToTop"
import FreshOnCampus from "@/sections/FreshOnCampus"
import Navbar from "@/sections/Navbar"
import SwapHighlight from "@/sections/SwapHighlight"

function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <FreshOnCampus />
        <SwapHighlight />
      </main>
      <BackToTop />
    </>
  )
}

export default App
