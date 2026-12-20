import { useState } from "react"
import Reveal from "@/components/Reveal"
import Section from "@/components/Section"
import SectionHeading from "@/components/SectionHeading"
import { Button } from "@/components/ui/button"
import { listings } from "@/data/listings"
import { cn } from "@/lib/utils"
import ListingCard from "@/sections/ListingCard"
import ListingDialog from "@/sections/ListingDialog"

const delays = ["", "delay-70", "delay-140", "delay-210"]

function FreshOnCampus() {
  const [openListing, setOpenListing] = useState(null)
  const [saved, setSaved] = useState([])

  const fresh = [...listings].sort((a, b) => b.posted - a.posted).slice(0, 8)

  const toggleSave = (id) => {
    setSaved(saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id])
  }

  return (
    <Section id="browse" aria-labelledby="browse-title" className="bg-alt">
      <Reveal className="flex items-end justify-between gap-4">
        <SectionHeading id="browse-title" label="Recently posted" title="Fresh on campus this week" />
        <Button asChild variant="outline" className="mobile:hidden">
          <a href="#browse">Start browsing</a>
        </Button>
        <a href="#browse" className="hidden py-2.5 text-sm font-semibold whitespace-nowrap text-accentText hover:opacity-75 mobile:block">
          See all
        </a>
      </Reveal>

      <div className="mt-7 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4 mobile:mt-5 mobile:gap-3">
        {fresh.map((listing, index) => (
          <Reveal key={listing.id} className={cn(delays[index % 4], index >= 6 && "mobile:hidden")}>
            <ListingCard
              listing={listing}
              saved={saved.includes(listing.id)}
              onToggleSave={() => toggleSave(listing.id)}
              onOpen={() => setOpenListing(listing)}
            />
          </Reveal>
        ))}
      </div>

      <Button asChild variant="outline" className="mt-5 hidden w-full mobile:flex">
        <a href="#browse">Start browsing</a>
      </Button>

      <ListingDialog listing={openListing} onClose={() => setOpenListing(null)} />
    </Section>
  )
}

export default FreshOnCampus
