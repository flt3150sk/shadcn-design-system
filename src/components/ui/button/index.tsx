import { Button as ButtonPrimitive } from "@base-ui/react/button"

import { cn } from "@/lib/utils"

import { button, type ButtonVariants } from "./index.css"

type ButtonProps = ButtonPrimitive.Props &
  Exclude<ButtonVariants, undefined>

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(button({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, button as buttonRecipe, button as buttonVariants }
