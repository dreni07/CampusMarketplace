import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const isScrolledDown = () => window.scrollY > (window.innerWidth <= 520 ? 400 : 500)

function BackToTop() {
  const [visible, setVisible] = useState(isScrolledDown)

  useEffect(() => {
    const update = () => setVisible(isScrolledDown())
    window.addEventListener("scroll", update)
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <Button
      asChild
      size="icon"
      className={cn(
        "fixed right-5 bottom-6 z-50 size-12 bg-dark text-onDark shadow-toTop duration-300 hover:bg-primary hover:text-white mobile:right-4 mobile:bottom-5 mobile:size-[46px]",
        !visible && "invisible translate-y-3 scale-90 opacity-0"
      )}
    >
      <a href="#top" aria-label="Back to top">
        <ArrowUp size={20} />
      </a>
    </Button>
  )
}

export default BackToTop
