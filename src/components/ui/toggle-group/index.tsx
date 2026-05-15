import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"
import {
  toggle as toggleRecipe,
  type ToggleVariants,
} from "@/components/ui/toggle/index.css"

import { toggleGroup, toggleGroupItem } from "./index.css"

const ToggleGroupContext = React.createContext<
  Exclude<ToggleVariants, undefined> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  spacing: 0,
  orientation: "horizontal",
})

type ToggleGroupProps = ToggleGroupPrimitive.Props &
  Exclude<ToggleVariants, undefined> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }

function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  spacing = 0,
  orientation = "horizontal",
  children,
  style,
  ...props
}: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ ...(style as React.CSSProperties), ["--ds-toggle-group-gap" as never]: spacing }}
      className={cn(toggleGroup, className)}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, spacing, orientation }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

type ToggleGroupItemProps = TogglePrimitive.Props &
  Exclude<ToggleVariants, undefined>

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: ToggleGroupItemProps) {
  const context = React.useContext(ToggleGroupContext)
  const resolvedVariant = context.variant ?? variant
  const resolvedSize = context.size ?? size

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      data-spacing={context.spacing}
      className={cn(
        toggleRecipe({ variant: resolvedVariant, size: resolvedSize }),
        toggleGroupItem,
        className,
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
