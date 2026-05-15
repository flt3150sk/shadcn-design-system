"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()
  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      icons={{
        success: <CircleCheckIcon size={16} />,
        info: <InfoIcon size={16} />,
        warning: <TriangleAlertIcon size={16} />,
        error: <OctagonXIcon size={16} />,
        loading: <Loader2Icon size={16} />,
      }}
      style={
        {
          "--normal-bg": "var(--ds-elevation-surface-overlay)",
          "--normal-text": "var(--ds-color-text-default)",
          "--normal-border": "var(--ds-color-border-default)",
          "--border-radius": "var(--ds-radius-medium)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
