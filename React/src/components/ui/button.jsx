import { cva } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-transparent text-[15px] font-semibold whitespace-nowrap transition duration-200 hover:shadow-button motion-safe:hover:-translate-y-px motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-onAccent",
        outline: "border-borderStrong text-foreground hover:bg-card",
        deep: "bg-accentText text-offWhite",
        outlineOnDark: "border-onDarkMuted text-onDark",
        ghost: "hover:bg-alt",
      },
      size: {
        default: "min-h-[46px] px-[22px] mobile:min-h-[48px]",
        icon: "size-8",
        "icon-sm": "size-7",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "button"

  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export { Button }
