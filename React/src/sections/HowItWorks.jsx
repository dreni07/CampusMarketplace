import { Camera, MapPin, MessageCircle } from "lucide-react"
import Section from "@/components/Section"
import SectionHeading from "@/components/SectionHeading"
import StepCard from "@/sections/StepCard"

const steps = [
  {
    icon: Camera,
    number: "01",
    title: "Post it",
    text: "Snap a photo, add a price and condition, and tick \"open to swaps\" if you'd trade it.",
  },
  {
    icon: MessageCircle,
    number: "02",
    title: "Connect",
    text: "Send offers to verified students from your university right in CampusSwap — no phone numbers, no strangers.",
  },
  {
    icon: MapPin,
    number: "03",
    title: "Meet on campus",
    text: "Pick a busy spot like the library entrance or student union, check the item, then pay or swap in person.",
  },
]

function HowItWorks() {
  return (
    <Section id="how" aria-labelledby="how-title">
      <div className="flex flex-col items-center gap-2 text-center">
        <SectionHeading id="how-title" label="How it works" title="Three steps, no shipping" className="items-center mobile:gap-1.5" />
        <p className="max-w-[540px] text-muted-foreground mobile:hidden">
          Everything happens between students at the same university, so handovers take minutes, not days.
        </p>
      </div>

      <ol className="mt-10 grid grid-cols-3 gap-5 tablet:grid-cols-1 mobile:mt-[26px] mobile:flex mobile:flex-col mobile:items-center mobile:gap-0">
        {steps.map((step) => (
          <StepCard key={step.number} {...step} />
        ))}
      </ol>
    </Section>
  )
}

export default HowItWorks
