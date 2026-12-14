import { cn } from "@/lib/utils"

function SectionHeading({ id, label, title, text, className }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accentText mobile:text-xs">{label}</p>}
      <h2 id={id}>{title}</h2>
      {text && <p className="text-[17px] text-muted-foreground mobile:text-[15px]">{text}</p>}
    </div>
  )
}

export default SectionHeading
