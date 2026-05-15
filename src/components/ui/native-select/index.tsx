import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import {
  nativeSelect,
  nativeSelectIcon,
  nativeSelectOption,
  nativeSelectWrapper,
} from "./index.css"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

function NativeSelect({ className, size = "default", ...props }: NativeSelectProps) {
  return (
    <div
      className={cn(nativeSelectWrapper, className)}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={nativeSelect}
        {...props}
      />
      <ChevronDownIcon
        className={nativeSelectIcon}
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  )
}

function NativeSelectOption({ className, ...props }: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" className={cn(nativeSelectOption, className)} {...props} />
}

function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" className={cn(nativeSelectOption, className)} {...props} />
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
