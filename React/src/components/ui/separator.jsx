import { cn } from "cn"
import { Separator as SeparatorPrimitive } from "radix-ui"

function Separator({ className, ...props }) {
  return <SeparatorPrimitive.Root decorative className={cn("h-px w-full shrink-0 bg-border", className)} {...props} />
}

export { Separator }
