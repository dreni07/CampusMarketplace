import { useEffect, useState } from "react"
import { ArrowLeftRight, ChevronRight, CircleQuestionMark, Menu, Search, Tag, X } from "lucide-react"
import Logo from "@/components/Logo"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const LINKS = [
  { label: "Browse", href: "#browse", icon: Search },
  { label: "How it works", href: "#how", icon: CircleQuestionMark },
  { label: "Swap", href: "#swap", icon: ArrowLeftRight },
  { label: "Sell", href: "#sell", icon: Tag },
]

const iconButton = "size-11 cursor-pointer items-center justify-center rounded-[14px] border bg-card transition duration-200 hover:bg-alt motion-safe:active:scale-96 motion-reduce:transition-none"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentHref, setCurrentHref] = useState("")

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const href = `#${entry.target.id}`
        if (entry.isIntersecting) setCurrentHref(href)
        else setCurrentHref((current) => (current === href ? "" : current))
      })
    }, { rootMargin: "-50% 0px -50% 0px" })

    LINKS.forEach((link) => {
      const section = document.querySelector(link.href)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 881px)")
    const closeMenu = () => setMenuOpen(false)

    desktop.addEventListener("change", closeMenu)
    return () => desktop.removeEventListener("change", closeMenu)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b bg-navBg text-navText">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1200px] items-center justify-between gap-6 px-6 mobile:min-h-16 mobile:gap-2.5 mobile:px-5">
        <a className="rounded-[12px]" href="#top" aria-label="CampusSwap home">
          <Logo accent />
        </a>

        <nav className="tablet:hidden" aria-label="Main">
          <ul className="flex items-center gap-7 text-[15px] font-medium">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className="block rounded-[8px] px-1 py-2 transition-colors duration-200 hover:text-navHover aria-[current]:font-bold aria-[current]:text-navHover"
                  href={link.href}
                  aria-current={link.href === currentHref ? "location" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button className="min-h-[42px] px-6 mobile:hidden" variant="outline" asChild>
            <a href="../register.html">Register</a>
          </Button>
          <Button className="min-h-[42px] px-[30px] mobile:min-h-10 mobile:px-[18px] mobile:text-[14px]" asChild>
            <a href="../login.html">Log in</a>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger className={`${iconButton} hidden tablet:flex`} aria-label="Open menu">
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>

            <SheetContent className="inset-x-0 mx-auto max-w-[480px]" aria-describedby={undefined}>
              <SheetTitle className="sr-only">Menu</SheetTitle>

              <div className="flex min-h-16 items-center justify-between border-b px-5">
                <SheetClose asChild>
                  <a className="rounded-[12px]" href="#top" aria-label="CampusSwap home">
                    <Logo accent />
                  </a>
                </SheetClose>
                <SheetClose className={`${iconButton} flex`} aria-label="Close menu">
                  <X className="size-5" aria-hidden="true" />
                </SheetClose>
              </div>

              <div className="flex flex-1 flex-col gap-7 px-5 pt-3 pb-7">
                <nav aria-label="Menu links">
                  <ul>
                    {LINKS.map((link) => (
                      <li key={link.href}>
                        <SheetClose asChild>
                          <a
                            className="flex min-h-14 items-center gap-3.5 border-b px-1 text-[17px] font-medium transition-colors duration-200 hover:text-navHover aria-[current]:font-bold aria-[current]:text-navHover"
                            href={link.href}
                            aria-current={link.href === currentHref ? "location" : undefined}
                          >
                            <span className="flex size-10 items-center justify-center rounded-icon bg-soft text-accentText">
                              <link.icon className="size-5" aria-hidden="true" />
                            </span>
                            <span className="flex-1">{link.label}</span>
                            <ChevronRight className="size-[18px] text-muted-foreground" aria-hidden="true" />
                          </a>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-auto flex flex-col gap-2.5">
                  <Button asChild>
                    <a href="../login.html">Log in</a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="../register.html">Register</a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

export default Navbar
