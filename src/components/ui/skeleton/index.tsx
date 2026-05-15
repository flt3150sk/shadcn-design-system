import { cn } from "@/lib/utils"

import { skeleton } from "./index.css"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="skeleton" className={cn(skeleton, className)} {...props} />
  )
}

export { Skeleton }
