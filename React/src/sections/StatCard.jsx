import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { formatNumber } from "@/utils/format"

function StatCard({ icon: Icon, value, prefix = "", suffix = "", label, note, trend }) {
  return (
    <li>
      <Card className="flex h-full flex-col gap-2.5 rounded-[20px] border-onDarkBorder bg-onDarkSurface p-[22px] transition duration-250 motion-safe:hover:-translate-y-0.5 hover:bg-onDarkHover mobile:gap-1.5 mobile:rounded-cardMobile mobile:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="flex size-10 items-center justify-center rounded-icon bg-primary text-onAccent mobile:size-8 mobile:rounded-[10px]">
            <Icon size={20} className="mobile:size-4" aria-hidden="true" />
          </span>
          <Badge className="h-auto bg-onDarkHover px-2.5 py-[3px] font-semibold text-onDark">{trend}</Badge>
        </div>
        <span className="font-heading text-[42px] leading-[1.05] font-semibold tracking-[-0.02em] mobile:text-[26px] mobile:leading-[1.1]">
          {prefix}{formatNumber(value)}{suffix}
        </span>
        <div className="flex flex-col">
          <span className="font-semibold mobile:text-[13px] mobile:leading-[1.35] mobile:font-normal">{label}</span>
          <span className="text-[13px] text-onDarkMuted mobile:hidden">{note}</span>
        </div>
      </Card>
    </li>
  )
}

export default StatCard
