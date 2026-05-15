"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"

import { cn } from "@/lib/utils"

import { toggle, type ToggleVariants } from "./index.css"

type ToggleProps = TogglePrimitive.Props & Exclude<ToggleVariants, undefined>

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggle({ variant, size }), className)}
      {...props}
    />
  )
}

export { Toggle, toggle as toggleRecipe, toggle as toggleVariants }
