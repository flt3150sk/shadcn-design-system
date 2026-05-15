import * as React from "react"
import * as LucideIcons from "lucide-react"

import { cn } from "@/lib/utils"

type DivProps = React.HTMLAttributes<HTMLDivElement>

export function ExampleWrapper({ className, children, ...props }: DivProps) {
  return (
    <div
      className={cn(
        "grid w-full gap-6 [&>*]:min-w-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

interface ExampleProps extends Omit<DivProps, "title"> {
  title?: React.ReactNode
}

export function Example({ title, className, children, ...props }: ExampleProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)} {...props}>
      {title ? (
        <div className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
          {title}
        </div>
      ) : null}
      <div className="rounded-lg border bg-card p-6 flex flex-col items-center justify-center gap-4 min-h-32">
        {children}
      </div>
    </div>
  )
}

interface IconPlaceholderProps extends React.SVGAttributes<SVGSVGElement> {
  lucide?: string
  tabler?: string
  hugeicons?: string
  phosphor?: string
  remixicon?: string
}

interface NextImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src: string
  fill?: boolean
  priority?: boolean
  unoptimized?: boolean
}

export function NextImage({
  src,
  alt = "",
  fill: _fill,
  priority: _priority,
  unoptimized: _unoptimized,
  className,
  ...props
}: NextImageProps) {
  return <img src={src} alt={alt} className={className} {...props} />
}

interface NextLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string | { pathname?: string }
  passHref?: boolean
  prefetch?: boolean | null
  replace?: boolean
  scroll?: boolean
  shallow?: boolean
  legacyBehavior?: boolean
}

export function NextLink({
  href,
  passHref: _passHref,
  prefetch: _prefetch,
  replace: _replace,
  scroll: _scroll,
  shallow: _shallow,
  legacyBehavior: _legacyBehavior,
  children,
  ...props
}: NextLinkProps) {
  const url = typeof href === "string" ? href : href.pathname ?? "#"
  return (
    <a href={url} {...props}>
      {children}
    </a>
  )
}

export function IconPlaceholder({
  lucide,
  tabler: _tabler,
  hugeicons: _hugeicons,
  phosphor: _phosphor,
  remixicon: _remixicon,
  className,
  ...props
}: IconPlaceholderProps) {
  const Fallback = (LucideIcons as unknown as Record<string, React.ComponentType<React.SVGAttributes<SVGSVGElement>>>).CircleIcon
  const Icon =
    lucide && (LucideIcons as unknown as Record<string, React.ComponentType<React.SVGAttributes<SVGSVGElement>>>)[lucide]
      ? (LucideIcons as unknown as Record<string, React.ComponentType<React.SVGAttributes<SVGSVGElement>>>)[lucide]
      : Fallback
  return <Icon className={cn("size-4", className)} {...props} />
}
