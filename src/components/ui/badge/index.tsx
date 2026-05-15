import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

import { badge, type BadgeVariants } from "./index.css"

type BadgeProps = useRender.ComponentProps<"span"> &
  Exclude<BadgeVariants, undefined>

function Badge({ className, variant = "default", render, ...props }: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      { className: cn(badge({ variant }), className) },
      props,
    ),
    render,
    state: { slot: "badge", variant },
  })
}

export { Badge, badge as badgeRecipe, badge as badgeVariants }
