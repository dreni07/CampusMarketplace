import { Card } from "@/components/ui/card"

function StepCard({ icon: Icon, number, title, text }) {
  return (
    <li className="flex mobile:flex-col mobile:items-center mobile:after:mt-3 mobile:after:mb-3 mobile:after:h-[30px] mobile:after:w-px mobile:after:bg-borderStrong mobile:last:after:hidden">
      <Card className="flex flex-1 flex-col gap-3.5 p-7 transition duration-250 motion-safe:hover:-translate-y-[3px] hover:shadow-card mobile:items-center mobile:gap-2.5 mobile:border-0 mobile:bg-transparent mobile:p-0 mobile:text-center mobile:hover:translate-y-0 mobile:hover:shadow-none">
        <div className="flex items-center justify-between mobile:justify-center">
          <span className="flex size-[52px] items-center justify-center rounded-[16px] bg-soft text-accentText mobile:size-14 mobile:rounded-[18px]">
            <Icon size={24} aria-hidden="true" />
          </span>
          <span className="font-heading text-[40px] font-semibold text-borderStrong mobile:hidden">{number}</span>
        </div>
        <h3 className="text-[21px] mobile:text-lg">{title}</h3>
        <p className="text-muted-foreground mobile:hidden">{text}</p>
      </Card>
    </li>
  )
}

export default StepCard
