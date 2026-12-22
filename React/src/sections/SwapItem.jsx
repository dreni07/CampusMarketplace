import { Card } from "@/components/ui/card"

function SwapItem({ icon: Icon, who, title, meta }) {
  return (
    <Card className="flex-row items-center gap-4 rounded-card p-4 shadow-none transition duration-250 motion-safe:hover:-translate-y-[3px] hover:shadow-card mobile:rounded-cardMobile mobile:px-4 mobile:py-3.5">
      <span className="flex size-[72px] shrink-0 items-center justify-center rounded-[14px] bg-soft text-accentText mobile:hidden">
        <Icon size={34} aria-hidden="true" />
      </span>
      <div>
        <p className="text-[13px] text-muted-foreground">{who}</p>
        <p className="font-semibold">{title}</p>
        <p className="text-[13px] text-muted-foreground mobile:hidden">{meta}</p>
      </div>
    </Card>
  )
}

export default SwapItem
