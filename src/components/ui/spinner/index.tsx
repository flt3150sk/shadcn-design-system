import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

import { spinner } from "./index.css"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn(spinner, className)}
      {...props}
    />
  )
}

export { Spinner }
