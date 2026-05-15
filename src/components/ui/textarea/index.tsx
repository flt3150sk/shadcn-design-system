import { cn } from "@/lib/utils"

import { textarea } from "./index.css"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea data-slot="textarea" className={cn(textarea, className)} {...props} />
  )
}

export { Textarea }
