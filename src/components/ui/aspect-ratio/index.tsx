import { cn } from "@/lib/utils"

import { aspectRatio } from "./index.css"

function AspectRatio({
  ratio,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ ...(style as React.CSSProperties), ['--ratio' as never]: ratio }}
      className={cn(aspectRatio, className)}
      {...props}
    />
  )
}

export { AspectRatio }
