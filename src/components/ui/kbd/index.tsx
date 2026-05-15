import { cn } from "@/lib/utils"

import { kbd, kbdGroup } from "./index.css"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd data-slot="kbd" className={cn(kbd, className)} {...props} />
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <kbd data-slot="kbd-group" className={cn(kbdGroup, className)} {...props} />
}

export { Kbd, KbdGroup }
