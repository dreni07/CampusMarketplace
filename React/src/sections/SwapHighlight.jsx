import { ArrowLeftRight, BookText, Check, FileText } from "lucide-react"
import Reveal from "@/components/Reveal"
import Section from "@/components/Section"
import { Button } from "@/components/ui/button"
import SwapItem from "@/sections/SwapItem"

const points = [
  "Send a swap offer from any listing with the “Swap available” tag",
  "Add cash on top when the items aren't worth the same",
  "Both sides confirm the swap once you've met",
]

function SwapHighlight() {
  return (
    <Section id="swap" noTopPadding aria-labelledby="swap-title">
      <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-[clamp(32px,5vw,64px)] rounded-panel bg-alt p-[clamp(28px,5vw,56px)] mobile:gap-4 mobile:rounded-panelMobile mobile:px-5 mobile:py-6">
        <div className="flex flex-col gap-[18px]">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-accentText uppercase mobile:text-xs">Swap, don't spend</p>
          <h2 id="swap-title" className="text-[clamp(26px,3.4vw,40px)] mobile:text-[25px]">Trade last semester's books for this semester's.</h2>
          <p className="text-[17px] text-muted-foreground mobile:hidden">
            Mark any listing as open to swaps and other students can offer an item instead of cash — or an item plus a little money to even it out.
          </p>
          <p className="hidden text-[15px] text-muted-foreground mobile:block">Offer an item instead of cash, or an item plus a little money.</p>

          <ul className="flex flex-col gap-3 mobile:hidden">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check size={22} className="mt-0.5 shrink-0 text-accentText" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Button asChild variant="deep" className="mt-1.5 self-start mobile:hidden">
            <a href="#browse">Browse swappable items</a>
          </Button>
        </div>

        <figure className="m-0 flex flex-col gap-3.5" aria-label="Example swap between Amira and Jonas">
          <SwapItem icon={BookText} who="Amira offers" title="Introduction to Psychology, sealed" meta="Books · New" />

          <div className="flex items-center justify-center gap-3 text-sm font-semibold text-accentText">
            <span className="flex size-11 items-center justify-center rounded-full bg-primary text-onAccent">
              <ArrowLeftRight size={20} className="mobile:size-[18px]" aria-hidden="true" />
            </span>
            <span>Swap + €4 from Jonas</span>
          </div>

          <SwapItem icon={FileText} who="Jonas offers" title="Calculus I handwritten notes, full semester" meta="Notes · Good" />
        </figure>

        <Button asChild variant="deep" className="hidden w-full mobile:flex">
          <a href="#browse">Browse swappable items</a>
        </Button>
      </Reveal>
    </Section>
  )
}

export default SwapHighlight
