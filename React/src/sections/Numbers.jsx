import { ArrowLeftRight, Package, Users, Wallet } from "lucide-react"
import Reveal from "@/components/Reveal"
import Section from "@/components/Section"
import StatCard from "@/sections/StatCard"

const stats = [
  { icon: Package, value: 4200, suffix: "+", label: "items listed", note: "+310 new this month", trend: "↑ 12%" },
  { icon: Users, value: 1850, label: "active students", note: "from 14 faculties", trend: "↑ 8%" },
  { icon: Wallet, value: 38600, prefix: "€", label: "saved vs. buying new", note: "about €21 per item", trend: "This year" },
  { icon: ArrowLeftRight, value: 640, label: "swaps completed", note: "no cash needed", trend: "↑ 24%" },
]

const tradeSplit = [
  { label: "Books", shortLabel: "Books", percent: 38, color: "bg-primary" },
  { label: "Electronics", shortLabel: "Electronics", percent: 21, color: "bg-onDark" },
  { label: "Notes", shortLabel: "Notes", percent: 17, color: "bg-onDarkMuted" },
  { label: "Everything else", shortLabel: "Other", percent: 24, color: "bg-onDarkSubtle" },
]

const tradeTotal = tradeSplit.reduce((sum, item) => sum + item.percent, 0)

if (tradeTotal !== 100) {
  console.warn(`The trade split adds up to ${tradeTotal}%, not 100%.`)
}

function Numbers() {
  return (
    <Section id="stats" noTopPadding aria-labelledby="stats-title" className="pb-5 tablet:pb-5 mobile:pb-3.5">
      <Reveal className="grid grid-cols-2 gap-x-16 gap-y-7 rounded-panel bg-dark p-[60px] text-onDark [grid-template-areas:'text_cards'_'trade_cards'] tablet:grid-cols-1 tablet:p-10 tablet:[grid-template-areas:'text'_'trade'_'cards'] mobile:gap-y-4 mobile:rounded-panelMobile mobile:px-5 mobile:py-[26px] mobile:[grid-template-areas:'text'_'cards'_'trade']">
        <div className="flex flex-col gap-[18px] self-end [grid-area:text] mobile:gap-4">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-onDarkMuted uppercase mobile:text-xs">CampusSwap in numbers</p>
          <h2 id="stats-title" className="text-[40px] tablet:text-[28px] mobile:text-[25px]">A campus economy that keeps growing.</h2>
          <p className="text-[17px] text-onDarkMuted mobile:hidden">
            Every textbook passed on is one less bought new. Here's what students have done on CampusSwap this academic year.
          </p>
          <p className="hidden text-[15px] text-onDarkMuted mobile:block">What students have done on CampusSwap this academic year.</p>
        </div>

        <div className="flex flex-col gap-3 self-start [grid-area:trade] mobile:gap-2.5 mobile:pt-1">
          <h3 className="font-sans text-sm font-semibold tracking-normal mobile:text-[13px]">What students trade most</h3>
          <div className="flex h-2.5 gap-1 mobile:h-2 mobile:gap-[3px]" aria-hidden="true">
            {tradeSplit.map((item) => (
              <span key={item.label} className={`rounded-full ${item.color}`} style={{ flex: item.percent }} />
            ))}
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-onDarkMuted mobile:hidden">
            {tradeSplit.map((item) => (
              <li key={item.label} className="flex items-center gap-2">
                <span className={`size-2.5 rounded-[3px] ${item.color}`} />
                {item.label} {item.percent}%
              </li>
            ))}
          </ul>
          <p className="hidden text-xs text-onDarkMuted mobile:block">
            {tradeSplit.map((item) => `${item.shortLabel} ${item.percent}%`).join(" · ")}
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3.5 self-center [grid-area:cards] mobile:gap-2.5">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}

export default Numbers
