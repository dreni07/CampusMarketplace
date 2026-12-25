import { useEffect, useState } from "react"
import { Search } from "lucide-react"
import Section from "@/components/Section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { categories } from "@/data/categories"
import { listings } from "@/data/listings"
import CategoryChip from "@/sections/CategoryChip"
import SearchPanel from "@/sections/SearchPanel"
import SearchResults from "@/sections/SearchResults"

function Hero() {
  const [search, setSearch] = useState("")
  const [recentSearches, setRecentSearches] = useState([])
  const [panelOpen, setPanelOpen] = useState(false)

  const searchText = search.trim()
  const words = searchText.toLowerCase().split(" ")
  const results = listings.filter((listing) => {
    const text = `${listing.title} ${listing.cat}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })

  useEffect(() => {
    const largeScreen = window.matchMedia("(min-width: 521px)")
    const closePanel = () => setPanelOpen(false)

    largeScreen.addEventListener("change", closePanel)
    return () => largeScreen.removeEventListener("change", closePanel)
  }, [])

  const changePanel = (open) => {
    setPanelOpen(open)
    setSearch("")
  }

  const chooseResult = () => {
    const otherSearches = recentSearches.filter((item) => item !== searchText)
    setRecentSearches([searchText, ...otherSearches].slice(0, 3))
    changePanel(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    document.getElementById("hero-search").focus()
  }

  return (
    <Section aria-labelledby="hero-title" className="mobile:pt-14">
      <div className="mx-auto flex max-w-[772px] flex-col items-center text-center">
        <Badge className="mb-7 h-auto gap-2 border-border bg-soft py-1.5 pr-3.5 pl-2.5 text-[13px]/[1.6] text-tagText motion-safe:animate-badge-glow mobile:hidden">
          <span className="size-2 rounded-full bg-primary motion-safe:animate-badge-pulse" aria-hidden="true" />
          For students, by students · free to post
        </Badge>

        <h1 id="hero-title" className="max-w-[22ch] text-[clamp(2rem,5.4vw,3.65rem)] leading-[1.08] font-bold tracking-[-0.035em] mobile:max-w-none mobile:text-[clamp(1.85rem,9vw,2.4rem)]">
          Find what you need for the semester, from students on your campus.
        </h1>

        <p className="mt-[18px] max-w-[52ch] text-[17px]/[1.65] text-muted-foreground mobile:hidden">
          Textbooks, lecture notes, calculators, laptops, lamps and bikes — bought, sold and swapped between students. No shipping, no fees, just meet up on campus.
        </p>
        <p className="mt-[18px] hidden max-w-[52ch] text-[15px]/[1.65] text-muted-foreground mobile:block">
          Bought, sold and swapped between students. No shipping, no fees — just meet up on campus.
        </p>

        <form
          role="search"
          onSubmit={handleSubmit}
          className="relative mt-9 flex w-full max-w-[560px] items-center gap-2.5 rounded-full border bg-white p-1.5 pl-[18px] shadow-search focus-within:ring-4 focus-within:ring-ring mobile:hidden"
        >
          <label className="sr-only" htmlFor="hero-search">Search listings</label>
          <Search size={18} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          <Input
            id="hero-search"
            type="search"
            className="flex-1 px-2 py-3"
            placeholder='Try "TI-84", "mini fridge" or "Calculus notes"'
            autoComplete="off"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Button type="submit" className="min-h-11 shrink-0 px-5">
            <Search size={18} aria-hidden="true" />
            Search
          </Button>

          {searchText && (
            <div className="absolute inset-x-0 top-full z-30 mt-3 max-h-80 overflow-y-auto rounded-card border bg-card p-2 shadow-card">
              <SearchResults results={results} onChoose={chooseResult} />
            </div>
          )}
        </form>

        <SearchPanel
          open={panelOpen}
          onOpenChange={changePanel}
          search={search}
          onSearch={setSearch}
          results={results}
          recentSearches={recentSearches}
          onChoose={chooseResult}
        />

        <div className="mt-[22px] w-full max-w-[720px] mobile:mt-7 mobile:overflow-hidden mobile:mask-[linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex flex-wrap justify-center gap-2.5 mobile:w-max mobile:flex-nowrap mobile:justify-start mobile:gap-0 mobile:motion-safe:animate-chip-loop">
            <ul className="contents mobile:flex mobile:gap-2.5 mobile:pr-2.5">
              {categories.map((category) => (
                <li key={category.label}>
                  <CategoryChip {...category} />
                </li>
              ))}
            </ul>
            <ul className="hidden mobile:flex mobile:gap-2.5 mobile:pr-2.5" aria-hidden="true">
              {categories.map((category) => (
                <li key={category.label}>
                  <CategoryChip {...category} tabIndex={-1} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Hero
