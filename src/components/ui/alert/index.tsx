import { cn } from "@/lib/utils"

import {
  alert,
  alertAction,
  alertDescription,
  alertTitle,
  type AlertVariants,
} from "./index.css"

type AlertProps = React.ComponentProps<"div"> & Exclude<AlertVariants, undefined>

function Alert({ className, variant = "default", ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role="alert"
      className={cn(alert({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-title" className={cn(alertTitle, className)} {...props} />
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn(alertDescription, className)} {...props} />
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-action" className={cn(alertAction, className)} {...props} />
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
