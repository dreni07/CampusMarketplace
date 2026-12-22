import { cn } from "cn"

function Card({ className, ...props }) {
  return <div className={cn("rounded-card border bg-card", className)} {...props} />
}

export { Card }
