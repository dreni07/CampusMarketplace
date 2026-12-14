import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

function Reveal({ children, className }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })

    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={cn("transition duration-700 ease-out", !visible && "translate-y-8 opacity-0", className)}>
      {children}
    </div>
  )
}

export default Reveal
