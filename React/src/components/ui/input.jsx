import { cn } from "cn"

function Input({ className, ...props }) {
  return (
    <input
      className={cn("w-full min-w-0 bg-transparent outline-none placeholder:text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Input }
