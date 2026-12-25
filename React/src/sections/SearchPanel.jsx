import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { categories } from "@/data/categories"
import CategoryChip from "@/sections/CategoryChip"
import SearchResults from "@/sections/SearchResults"

const popularSearches = ["TI-84", "Mini fridge", "Calculus notes", "Desk lamp"]

function SearchPanel({ open, onOpenChange, search, onSearch, results, recentSearches, onChoose }) {
  const suggestions = [
    { title: "Recent searches", items: recentSearches },
    { title: "Popular on campus", items: popularSearches },
  ]

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button className="mt-7 hidden w-full max-w-[280px] mobile:flex">
          <Search size={18} aria-hidden="true" />
          Search
        </Button>
      </SheetTrigger>

      <SheetContent className="inset-x-0 bottom-auto max-h-dvh gap-5 rounded-b-3xl px-5 pt-4 pb-6" aria-describedby={undefined}>
        <SheetTitle className="sr-only">Search listings</SheetTitle>

        <form role="search" className="flex items-center gap-3" onSubmit={(event) => event.preventDefault()}>
          <label className="sr-only" htmlFor="panel-search">Search listings</label>
          <div className="flex flex-1 items-center gap-2.5 rounded-full border bg-white px-4 focus-within:ring-4 focus-within:ring-ring">
            <Search size={18} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <Input
              id="panel-search"
              type="search"
              className="h-11 text-base"
              placeholder="Search listings"
              autoComplete="off"
              value={search}
              onChange={(event) => onSearch(event.target.value)}
            />
          </div>
          <SheetClose className="min-h-11 cursor-pointer rounded-[8px] px-1 font-semibold text-accentText">Cancel</SheetClose>
        </form>

        {search.trim() ? (
          <SearchResults results={results} onChoose={onChoose} />
        ) : (
          suggestions.map((group) => group.items.length > 0 && (
            <div key={group.title}>
              <h2 className="font-sans text-[13px] tracking-normal text-muted-foreground mobile:text-[13px]">{group.title}</h2>
              <ul className="mt-1">
                {group.items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onSearch(item)}
                      className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-[8px] text-left font-medium hover:text-navHover"
                    >
                      <Search size={16} className="text-muted-foreground" aria-hidden="true" />
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}

        <ul className="flex flex-wrap gap-2 border-t pt-5" aria-label="Categories">
          {categories.map((category) => (
            <li key={category.label}>
              <SheetClose asChild>
                <CategoryChip {...category} />
              </SheetClose>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  )
}

export default SearchPanel
