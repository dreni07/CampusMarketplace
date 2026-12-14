import { cn } from "@/lib/utils"

function Section({ id, noTopPadding = false, className, children, ...props }) {
  const padding = noTopPadding
    ? "pb-[104px] tablet:pb-16 mobile:pb-10"
    : "py-[104px] tablet:py-16 mobile:py-10"

  return (
    <section id={id} className={cn(padding, className)} {...props}>
      <div className="mx-auto w-full max-w-[1200px] px-6 mobile:px-5">{children}</div>
    </section>
  )
}

export default Section
