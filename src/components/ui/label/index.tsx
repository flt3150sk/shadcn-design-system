"use client"

import { cn } from "@/lib/utils"

import { label } from "./index.css"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label data-slot="label" className={cn(label, className)} {...props} />
}

export { Label }
