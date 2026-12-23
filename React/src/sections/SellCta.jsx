import { Plus } from "lucide-react"
import DemoNotice from "@/components/DemoNotice"
import Section from "@/components/Section"
import { Button } from "@/components/ui/button"

function SellCta() {
  return (
    <Section id="sell" noTopPadding aria-labelledby="sell-title">
      <div className="flex flex-wrap items-center justify-between gap-7 rounded-panel bg-[linear-gradient(120deg,var(--color-dark)_40%,var(--color-accentText))] p-16 tablet:p-10 text-onDark [--ring:var(--color-ringOnDark)] mobile:flex-col mobile:items-stretch mobile:gap-3.5 mobile:rounded-panelMobile mobile:px-5 mobile:py-7">
        <div className="flex max-w-[580px] flex-col gap-3">
          <h2 id="sell-title" className="text-[42px] tablet:text-[30px] mobile:text-[26px]">Got stuff you don't need?</h2>
          <p className="text-[17px] text-onDarkMuted mobile:text-[15px]">
            That lamp, last year's textbooks, the calculator you only used for one exam — someone on campus is looking for them right now.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mobile:flex-col">
          <DemoNotice>
            <Button>
              <Plus size={18} aria-hidden="true" />
              Post an item
            </Button>
          </DemoNotice>
          <Button asChild variant="outlineOnDark">
            <a href="#browse">Start browsing</a>
          </Button>
        </div>
      </div>
    </Section>
  )
}

export default SellCta
