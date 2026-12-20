import BackToTop from "@/sections/BackToTop"
import FreshOnCampus from "@/sections/FreshOnCampus"
import Navbar from "@/sections/Navbar"

function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <FreshOnCampus />
      </main>
      <BackToTop />
    </>
  )
}

export default App
