import * as React from "react"
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
  type Locale,
} from "react-day-picker"
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"

import {
  calendar,
  captionLabel,
  day,
  dayButton,
  disabled,
  dropdown,
  dropdownRoot,
  dropdowns,
  hidden,
  month,
  monthCaption,
  months,
  nav,
  navButton,
  outside,
  rangeEnd,
  rangeMiddle,
  rangeStart,
  today,
  week,
  weekday,
  weekdays,
  weekNumber,
} from "./index.css"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(calendar, className)}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: defaultClassNames.root,
        months: cn(months, defaultClassNames.months),
        month: cn(month, defaultClassNames.month),
        nav: cn(nav, defaultClassNames.nav),
        button_previous: cn(buttonVariants({ variant: buttonVariant }), navButton, defaultClassNames.button_previous),
        button_next: cn(buttonVariants({ variant: buttonVariant }), navButton, defaultClassNames.button_next),
        month_caption: cn(monthCaption, defaultClassNames.month_caption),
        dropdowns: cn(dropdowns, defaultClassNames.dropdowns),
        dropdown_root: cn(dropdownRoot, defaultClassNames.dropdown_root),
        dropdown: cn(dropdown, defaultClassNames.dropdown),
        caption_label: cn(captionLabel, defaultClassNames.caption_label),
        weekdays: cn(weekdays, defaultClassNames.weekdays),
        weekday: cn(weekday, defaultClassNames.weekday),
        week: cn(week, defaultClassNames.week),
        week_number_header: defaultClassNames.week_number_header,
        week_number: cn(weekNumber, defaultClassNames.week_number),
        day: cn(day, defaultClassNames.day),
        range_start: cn(rangeStart, defaultClassNames.range_start),
        range_middle: cn(rangeMiddle, defaultClassNames.range_middle),
        range_end: cn(rangeEnd, defaultClassNames.range_end),
        today: cn(today, defaultClassNames.today),
        outside: cn(outside, defaultClassNames.outside),
        disabled: cn(disabled, defaultClassNames.disabled),
        hidden: cn(hidden, defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className: rootClassName, rootRef, ...rootProps }) => (
          <div data-slot="calendar" ref={rootRef} className={cn(rootClassName)} {...rootProps} />
        ),
        Chevron: ({ className: chevronClassName, orientation, ...chevronProps }) => {
          if (orientation === "left") return <ChevronLeftIcon size={16} className={chevronClassName} {...chevronProps} />
          if (orientation === "right") return <ChevronRightIcon size={16} className={chevronClassName} {...chevronProps} />
          return <ChevronDownIcon size={16} className={chevronClassName} {...chevronProps} />
        },
        DayButton: (dayButtonProps) => <CalendarDayButton locale={locale} {...dayButtonProps} />,
        WeekNumber: ({ children, ...weekNumberProps }) => (
          <td {...weekNumberProps}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "var(--ds-cell-size)", height: "var(--ds-cell-size)" }}>
              {children}
            </div>
          </td>
        ),
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day: dayProp,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      variant="ghost"
      size="icon"
      data-day={dayProp.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(dayButton, className)}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
