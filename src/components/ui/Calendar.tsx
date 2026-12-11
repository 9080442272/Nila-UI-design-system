import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { cn } from '@/lib/cn'
import { Kbd } from './Kbd'
import { ChevronDownIcon, ChevronRightIcon, CloseIcon } from './_icons'

export type CalendarMode = 'single' | 'range'
export type CalendarSize = 'sm' | 'md' | 'lg'

export interface DateRange {
  from?: Date
  to?: Date
}

export interface CalendarPreset {
  label: string
  getValue: () => Date | DateRange
}

interface CalendarBaseProps {
  size?: CalendarSize
  month?: Date
  defaultMonth?: Date
  onMonthChange?: (month: Date) => void
  minDate?: Date
  maxDate?: Date
  disabledDates?: Date[] | ((date: Date) => boolean)
  showOutsideDays?: boolean
  showPresets?: boolean
  presets?: CalendarPreset[]
  className?: string
}

export interface CalendarSingleProps extends CalendarBaseProps {
  mode?: 'single'
  value?: Date
  defaultValue?: Date
  onChange?: (date: Date | undefined) => void
}

export interface CalendarRangeProps extends CalendarBaseProps {
  mode: 'range'
  value?: DateRange
  defaultValue?: DateRange
  onChange?: (range: DateRange) => void
}

export type CalendarProps = CalendarSingleProps | CalendarRangeProps

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount)
}

function addMonths(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1)
}

function isSameDay(a?: Date, b?: Date): boolean {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function isBeforeDay(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() < startOfDay(b).getTime()
}

function isAfterDay(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() > startOfDay(b).getTime()
}

function dateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`
}

function formatFullAriaDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

function buildMonthGrid(displayMonth: Date): Date[] {
  const year = displayMonth.getFullYear()
  const month = displayMonth.getMonth()
  const firstOfMonth = new Date(year, month, 1)
  const startOffset = firstOfMonth.getDay()
  const gridStart = new Date(year, month, 1 - startOffset)
  const days: Date[] = []
  for (let i = 0; i < 42; i += 1) {
    days.push(addDays(gridStart, i))
  }
  return days
}

function getDefaultPresets(mode: CalendarMode): CalendarPreset[] {
  const today = startOfDay(new Date())
  if (mode === 'range') {
    return [
      { label: 'Today', getValue: () => ({ from: today, to: today }) },
      { label: 'Next 7 Days', getValue: () => ({ from: today, to: addDays(today, 6) }) },
      { label: 'End of Month', getValue: () => ({ from: today, to: endOfMonth(today) }) },
    ]
  }
  return [
    { label: 'Today', getValue: () => today },
    { label: 'Next 7 Days', getValue: () => addDays(today, 7) },
    { label: 'End of Month', getValue: () => endOfMonth(today) },
  ]
}

const CELL_SIZE_CLASSES: Record<CalendarSize, string> = {
  sm: 'h-8 w-8 text-[12px]',
  md: 'h-9 w-9 text-small',
  lg: 'h-10 w-10 text-body',
}

const CALENDAR_WIDTH_CLASSES: Record<CalendarSize, string> = {
  sm: 'w-[264px]',
  md: 'w-[296px]',
  lg: 'w-[328px]',
}

function CalendarGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
      <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
    </svg>
  )
}

/**
 * High-craft Nila UI Calendar supporting `single` and `range` selection modes,
 * preset pills, month/year navigation, disabled dates, and full keyboard grid navigation.
 */
export function Calendar(props: CalendarProps) {
  const {
    size = 'md',
    month: controlledMonth,
    defaultMonth,
    onMonthChange,
    minDate,
    maxDate,
    disabledDates,
    showOutsideDays = true,
    showPresets = true,
    presets,
    className,
  } = props

  const mode: CalendarMode = props.mode ?? 'single'
  const gridLabelId = useId()
  const today = useMemo(() => startOfDay(new Date()), [])

  // Controlled / uncontrolled selected value
  const isValueControlled = props.value !== undefined
  const [internalSingle, setInternalSingle] = useState<Date | undefined>(
    props.mode !== 'range' ? props.defaultValue : undefined,
  )
  const [internalRange, setInternalRange] = useState<DateRange>(
    props.mode === 'range' ? (props.defaultValue ?? {}) : {},
  )

  const selectedSingle =
    mode === 'single'
      ? isValueControlled
        ? (props.value as Date | undefined)
        : internalSingle
      : undefined

  const selectedRange: DateRange = useMemo(
    () =>
      mode === 'range'
        ? isValueControlled
          ? ((props.value as DateRange | undefined) ?? {})
          : internalRange
        : {},
    [internalRange, isValueControlled, mode, props.value],
  )

  const initialAnchor =
    defaultMonth ??
    (mode === 'single' ? selectedSingle : selectedRange.from) ??
    today

  const isMonthControlled = controlledMonth !== undefined
  const [internalMonth, setInternalMonth] = useState<Date>(
    () => new Date(initialAnchor.getFullYear(), initialAnchor.getMonth(), 1),
  )

  const displayMonth = useMemo(
    () =>
      isMonthControlled
        ? new Date(controlledMonth.getFullYear(), controlledMonth.getMonth(), 1)
        : internalMonth,
    [controlledMonth, internalMonth, isMonthControlled],
  )

  const setDisplayMonth = (next: Date) => {
    const normalized = new Date(next.getFullYear(), next.getMonth(), 1)
    if (!isMonthControlled) {
      setInternalMonth(normalized)
    }
    onMonthChange?.(normalized)
  }

  const [focusedDate, setFocusedDate] = useState<Date>(
    () =>
      (mode === 'single' ? selectedSingle : selectedRange.from) ??
      new Date(displayMonth.getFullYear(), displayMonth.getMonth(), today.getMonth() === displayMonth.getMonth() && today.getFullYear() === displayMonth.getFullYear() ? today.getDate() : 1),
  )
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null)
  const [showYearPicker, setShowYearPicker] = useState(false)

  const gridRef = useRef<HTMLDivElement>(null)
  const pendingFocusDateRef = useRef<Date | null>(null)

  useEffect(() => {
    if (!pendingFocusDateRef.current) return
    const targetKey = dateKey(pendingFocusDateRef.current)
    pendingFocusDateRef.current = null
    const btn = gridRef.current?.querySelector<HTMLButtonElement>(
      `button[data-date-key="${targetKey}"]`,
    )
    btn?.focus()
  }, [displayMonth, focusedDate])

  const isDateDisabled = (date: Date): boolean => {
    const d = startOfDay(date)
    if (minDate && isBeforeDay(d, minDate)) return true
    if (maxDate && isAfterDay(d, maxDate)) return true
    if (typeof disabledDates === 'function') return disabledDates(d)
    if (Array.isArray(disabledDates)) {
      return disabledDates.some((item) => isSameDay(item, d))
    }
    return false
  }

  const handleSelectDate = (date: Date) => {
    const normalized = startOfDay(date)
    if (isDateDisabled(normalized)) return

    setFocusedDate(normalized)
    if (
      normalized.getMonth() !== displayMonth.getMonth() ||
      normalized.getFullYear() !== displayMonth.getFullYear()
    ) {
      setDisplayMonth(normalized)
    }

    if (mode === 'single') {
      const singleProps = props as CalendarSingleProps
      if (!isValueControlled) {
        setInternalSingle(normalized)
      }
      singleProps.onChange?.(normalized)
    } else {
      const rangeProps = props as CalendarRangeProps
      let nextRange: DateRange
      if (!selectedRange.from || (selectedRange.from && selectedRange.to)) {
        nextRange = { from: normalized, to: undefined }
      } else if (isBeforeDay(normalized, selectedRange.from)) {
        nextRange = { from: normalized, to: selectedRange.from }
      } else {
        nextRange = { from: selectedRange.from, to: normalized }
      }
      if (!isValueControlled) {
        setInternalRange(nextRange)
      }
      rangeProps.onChange?.(nextRange)
    }
  }

  const applyPreset = (preset: CalendarPreset) => {
    const val = preset.getValue()
    if (mode === 'single' && val instanceof Date) {
      const normalized = startOfDay(val)
      if (isDateDisabled(normalized)) return
      const singleProps = props as CalendarSingleProps
      if (!isValueControlled) setInternalSingle(normalized)
      singleProps.onChange?.(normalized)
      setDisplayMonth(normalized)
      setFocusedDate(normalized)
    } else if (mode === 'range' && !(val instanceof Date)) {
      const rangeProps = props as CalendarRangeProps
      const next: DateRange = {
        from: val.from ? startOfDay(val.from) : undefined,
        to: val.to ? startOfDay(val.to) : undefined,
      }
      if (next.from && isDateDisabled(next.from)) return
      if (next.to && isDateDisabled(next.to)) return
      if (!isValueControlled) setInternalRange(next)
      rangeProps.onChange?.(next)
      if (next.from) {
        setDisplayMonth(next.from)
        setFocusedDate(next.from)
      }
    }
  }

  const moveFocusTo = (target: Date) => {
    const normalized = startOfDay(target)
    pendingFocusDateRef.current = normalized
    setFocusedDate(normalized)
    if (
      normalized.getMonth() !== displayMonth.getMonth() ||
      normalized.getFullYear() !== displayMonth.getFullYear()
    ) {
      setDisplayMonth(normalized)
    }
  }

  const handleGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: Date | null = null
    switch (event.key) {
      case 'ArrowLeft':
        next = addDays(focusedDate, -1)
        break
      case 'ArrowRight':
        next = addDays(focusedDate, 1)
        break
      case 'ArrowUp':
        next = addDays(focusedDate, -7)
        break
      case 'ArrowDown':
        next = addDays(focusedDate, 7)
        break
      case 'Home':
        next = addDays(focusedDate, -focusedDate.getDay())
        break
      case 'End':
        next = addDays(focusedDate, 6 - focusedDate.getDay())
        break
      case 'PageUp':
        next = event.shiftKey
          ? new Date(focusedDate.getFullYear() - 1, focusedDate.getMonth(), focusedDate.getDate())
          : new Date(focusedDate.getFullYear(), focusedDate.getMonth() - 1, focusedDate.getDate())
        break
      case 'PageDown':
        next = event.shiftKey
          ? new Date(focusedDate.getFullYear() + 1, focusedDate.getMonth(), focusedDate.getDate())
          : new Date(focusedDate.getFullYear(), focusedDate.getMonth() + 1, focusedDate.getDate())
        break
      default:
        return
    }

    if (next) {
      event.preventDefault()
      moveFocusTo(next)
    }
  }

  const days = useMemo(() => buildMonthGrid(displayMonth), [displayMonth])
  const weeks = useMemo(() => {
    const rows: Date[][] = []
    for (let i = 0; i < days.length; i += 7) {
      rows.push(days.slice(i, i + 7))
    }
    return rows
  }, [days])

  const resolvedPresets = useMemo(
    () => presets ?? getDefaultPresets(mode),
    [mode, presets],
  )

  const effectiveRangeEnd =
    mode === 'range'
      ? selectedRange.to ??
        (selectedRange.from && hoveredDate && !isDateDisabled(hoveredDate)
          ? hoveredDate
          : undefined)
      : undefined

  const rangeStart =
    mode === 'range' && selectedRange.from && effectiveRangeEnd
      ? isBeforeDay(effectiveRangeEnd, selectedRange.from)
        ? effectiveRangeEnd
        : selectedRange.from
      : selectedRange.from

  const rangeEnd =
    mode === 'range' && selectedRange.from && effectiveRangeEnd
      ? isBeforeDay(effectiveRangeEnd, selectedRange.from)
        ? selectedRange.from
        : effectiveRangeEnd
      : selectedRange.to

  const currentYear = displayMonth.getFullYear()
  const yearOptions = useMemo(() => {
    const base = currentYear
    return Array.from({ length: 12 }, (_, idx) => base - 5 + idx)
  }, [currentYear])

  return (
    <div
      className={cn(
        'rounded-xl border border-border-subtle bg-bg-surface bg-noise p-4 shadow-highlight-subtle select-none',
        CALENDAR_WIDTH_CLASSES[size],
        className,
      )}
    >
      {/* Header: Month / Year navigation */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowYearPicker((prev) => !prev)}
          aria-expanded={showYearPicker}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-small font-semibold text-text-primary tabular-nums',
            'transition-all duration-150 ease-out-expo hover:bg-bg-muted active:scale-[0.98]',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
          )}
        >
          <span id={gridLabelId}>
            {MONTH_NAMES[displayMonth.getMonth()]} {displayMonth.getFullYear()}
          </span>
          <ChevronDownIcon
            className={cn(
              'h-3.5 w-3.5 text-text-muted transition-transform duration-150 ease-out-expo',
              showYearPicker && 'rotate-180',
            )}
          />
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => setDisplayMonth(addMonths(displayMonth, -1))}
            className={cn(
              'inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-bg-surface-elevated',
              'text-text-secondary shadow-highlight-subtle transition-all duration-150 ease-out-expo',
              'hover:border-border-default hover:bg-bg-muted hover:text-text-primary active:scale-[0.96]',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
            )}
          >
            <ChevronRightIcon className="h-3.5 w-3.5 rotate-180" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => setDisplayMonth(addMonths(displayMonth, 1))}
            className={cn(
              'inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-bg-surface-elevated',
              'text-text-secondary shadow-highlight-subtle transition-all duration-150 ease-out-expo',
              'hover:border-border-default hover:bg-bg-muted hover:text-text-primary active:scale-[0.96]',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
            )}
          >
            <ChevronRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Year Selector Drawer */}
      {showYearPicker ? (
        <div className="mb-3 grid grid-cols-3 gap-1.5 rounded-lg border border-border-subtle bg-bg-subtle p-2">
          {yearOptions.map((yr) => {
            const isCurrent = yr === currentYear
            return (
              <button
                key={yr}
                type="button"
                onClick={() => {
                  setDisplayMonth(new Date(yr, displayMonth.getMonth(), 1))
                  setShowYearPicker(false)
                }}
                className={cn(
                  'rounded-md py-1.5 text-small font-medium tabular-nums transition-all duration-150 ease-out-expo',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
                  isCurrent
                    ? 'bg-brand text-brand-foreground font-semibold shadow-[0_0_12px_rgba(52,211,153,0.22)]'
                    : 'text-text-secondary hover:bg-bg-muted hover:text-text-primary',
                )}
              >
                {yr}
              </button>
            )
          })}
        </div>
      ) : null}

      {/* Calendar 7-Column Grid */}
      <div
        ref={gridRef}
        role="grid"
        aria-labelledby={gridLabelId}
        onKeyDown={handleGridKeyDown}
        onMouseLeave={() => setHoveredDate(null)}
        className="w-full"
      >
        {/* Weekday Header */}
        <div role="row" className="mb-1.5 grid grid-cols-7 text-center">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              role="columnheader"
              aria-label={day}
              className="py-1 text-[11px] font-medium uppercase tracking-wider text-text-muted"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Date Rows */}
        <div className="space-y-1">
          {weeks.map((week, weekIdx) => (
            <div key={weekIdx} role="row" className="grid grid-cols-7">
              {week.map((date) => {
                const isOutside = date.getMonth() !== displayMonth.getMonth()
                const disabled = isDateDisabled(date)
                const isToday = isSameDay(date, today)
                const isFocused = isSameDay(date, focusedDate)

                const isSingleSelected =
                  mode === 'single' && isSameDay(date, selectedSingle)
                const isRangeStart = mode === 'range' && isSameDay(date, rangeStart)
                const isRangeEnd = mode === 'range' && isSameDay(date, rangeEnd)
                const isSelected = isSingleSelected || isRangeStart || isRangeEnd

                const isInRange =
                  mode === 'range' &&
                  Boolean(rangeStart && rangeEnd) &&
                  isAfterDay(date, rangeStart!) &&
                  isBeforeDay(date, rangeEnd!)

                const isRangeSpanStart = isRangeStart && Boolean(rangeEnd && !isSameDay(rangeStart, rangeEnd))
                const isRangeSpanEnd = isRangeEnd && Boolean(rangeStart && !isSameDay(rangeStart, rangeEnd))

                if (isOutside && !showOutsideDays) {
                  return <div key={dateKey(date)} role="gridcell" className={CELL_SIZE_CLASSES[size]} />
                }

                return (
                  <div
                    key={dateKey(date)}
                    role="gridcell"
                    aria-selected={isSelected}
                    className={cn(
                      'relative flex items-center justify-center',
                      isInRange && 'bg-brand-subtle',
                      isRangeSpanStart && 'rounded-l-md bg-brand-subtle',
                      isRangeSpanEnd && 'rounded-r-md bg-brand-subtle',
                    )}
                  >
                    <button
                      type="button"
                      data-date-key={dateKey(date)}
                      tabIndex={isFocused ? 0 : -1}
                      disabled={disabled}
                      aria-label={formatFullAriaDate(date)}
                      aria-current={isToday ? 'date' : undefined}
                      aria-disabled={disabled || undefined}
                      onClick={() => handleSelectDate(date)}
                      onMouseEnter={() => {
                        if (mode === 'range' && !disabled) {
                          setHoveredDate(date)
                        }
                      }}
                      className={cn(
                        'relative inline-flex items-center justify-center rounded-md font-medium tabular-nums',
                        'transition-all duration-150 ease-out-expo',
                        'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-1 focus-visible:ring-offset-bg-surface',
                        CELL_SIZE_CLASSES[size],
                        isSelected
                          ? 'bg-brand text-brand-foreground font-semibold shadow-[0_0_16px_rgba(52,211,153,0.32)] hover:bg-brand-hover active:scale-[0.95]'
                          : isInRange
                            ? 'text-brand-text hover:bg-brand-subtle-hover rounded-none'
                            : isOutside
                              ? 'text-text-disabled hover:bg-bg-muted/50 hover:text-text-secondary'
                              : 'text-text-primary hover:bg-bg-muted active:scale-[0.95]',
                        isToday &&
                          !isSelected &&
                          'ring-1 ring-inset ring-brand/60 text-brand-text',
                        disabled &&
                          'cursor-not-allowed text-text-disabled opacity-35 hover:bg-transparent active:scale-100',
                      )}
                    >
                      <span>{date.getDate()}</span>
                      {isToday && !isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 h-1 w-1 rounded-full bg-brand"
                        />
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Preset Pills */}
      {showPresets && resolvedPresets.length > 0 && (
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-3">
          {resolvedPresets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className={cn(
                'rounded-full border border-border-subtle bg-bg-surface-elevated px-2.5 py-1 text-[11px] font-medium text-text-secondary',
                'shadow-highlight-subtle transition-all duration-150 ease-out-expo active:scale-[0.97]',
                'hover:border-primary-400/40 hover:bg-brand-subtle hover:text-brand-text',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   COMPANION DATEPICKER POPOVER COMPONENT
   ============================================================================ */

export type DatePickerSize = CalendarSize

interface DatePickerBaseProps {
  id?: string
  label?: string
  helperText?: string
  error?: string | boolean
  placeholder?: string
  size?: DatePickerSize
  minDate?: Date
  maxDate?: Date
  disabledDates?: Date[] | ((date: Date) => boolean)
  showPresets?: boolean
  presets?: CalendarPreset[]
  shortcut?: string | string[]
  clearable?: boolean
  disabled?: boolean
  required?: boolean
  closeOnSelect?: boolean
  fullWidth?: boolean
  className?: string
  containerClassName?: string
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  mode?: 'single'
  value?: Date
  defaultValue?: Date
  onChange?: (date: Date | undefined) => void
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  mode: 'range'
  value?: DateRange
  defaultValue?: DateRange
  onChange?: (range: DateRange) => void
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps

const TRIGGER_SIZE_CLASSES: Record<DatePickerSize, string> = {
  sm: 'h-8 px-2.5 text-small rounded-sm',
  md: 'h-9 px-3 text-small rounded-md',
  lg: 'h-11 px-4 text-body rounded-md',
}

function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * Accessible DatePicker trigger input with calendar icon, formatted date/range display,
 * Kbd shortcut hint, and glassmorphic obsidian popover.
 */
export function DatePicker(props: DatePickerProps) {
  const {
    id,
    label,
    helperText,
    error,
    placeholder,
    size = 'md',
    minDate,
    maxDate,
    disabledDates,
    showPresets = true,
    presets,
    shortcut,
    clearable = true,
    disabled = false,
    required = false,
    closeOnSelect,
    fullWidth = true,
    className,
    containerClassName,
  } = props

  const mode: CalendarMode = props.mode ?? 'single'
  const generatedId = useId()
  const triggerId = id ?? generatedId
  const labelId = `${triggerId}-label`
  const popoverId = `${triggerId}-popover`
  const helperId = `${triggerId}-helper`
  const errorId = `${triggerId}-error`

  const isControlled = props.value !== undefined
  const [internalSingle, setInternalSingle] = useState<Date | undefined>(
    props.mode !== 'range' ? props.defaultValue : undefined,
  )
  const [internalRange, setInternalRange] = useState<DateRange>(
    props.mode === 'range' ? (props.defaultValue ?? {}) : {},
  )

  const selectedSingle =
    mode === 'single'
      ? isControlled
        ? (props.value as Date | undefined)
        : internalSingle
      : undefined

  const selectedRange: DateRange =
    mode === 'range'
      ? isControlled
        ? ((props.value as DateRange | undefined) ?? {})
        : internalRange
      : {}

  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' ? error : undefined
  const shortcutKeys = Array.isArray(shortcut) ? shortcut : shortcut ? [shortcut] : undefined

  useEffect(() => {
    if (!open) return
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const formattedValue = useMemo(() => {
    if (mode === 'single') {
      return selectedSingle ? formatDisplayDate(selectedSingle) : ''
    }
    if (selectedRange.from && selectedRange.to) {
      return `${formatDisplayDate(selectedRange.from)} – ${formatDisplayDate(selectedRange.to)}`
    }
    if (selectedRange.from) {
      return `${formatDisplayDate(selectedRange.from)} – ...`
    }
    return ''
  }, [mode, selectedRange.from, selectedRange.to, selectedSingle])

  const hasValue = Boolean(
    mode === 'single' ? selectedSingle : selectedRange.from || selectedRange.to,
  )

  const handleClear = (event: React.MouseEvent) => {
    event.stopPropagation()
    if (disabled) return
    if (mode === 'single') {
      const singleProps = props as DatePickerSingleProps
      if (!isControlled) setInternalSingle(undefined)
      singleProps.onChange?.(undefined)
    } else {
      const rangeProps = props as DatePickerRangeProps
      if (!isControlled) setInternalRange({})
      rangeProps.onChange?.({})
    }
  }

  const describedBy =
    [errorMessage ? errorId : undefined, !errorMessage && helperText ? helperId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex flex-col gap-1.5',
        fullWidth ? 'w-full' : 'w-auto',
        containerClassName,
      )}
    >
      {label && (
        <label
          id={labelId}
          htmlFor={triggerId}
          onClick={() => triggerRef.current?.focus()}
          className={cn(
            'text-small font-medium text-text-primary',
            disabled && 'cursor-not-allowed text-text-disabled',
          )}
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-1 text-error-text">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? popoverId : undefined}
          aria-labelledby={label ? labelId : undefined}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          onClick={() => {
            if (!disabled) setOpen((prev) => !prev)
          }}
          className={cn(
            'flex w-full items-center justify-between gap-2 bg-bg-surface text-left',
            'border shadow-highlight-subtle transition-all duration-150 ease-out-expo active:scale-[0.99]',
            'focus:outline-none focus-visible:bg-bg-surface-elevated focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
            hasError
              ? 'border-error focus-visible:border-error focus-visible:ring-error/35'
              : 'border-border-default hover:border-border-strong focus-visible:border-brand focus-visible:ring-ring-focus/35',
            'disabled:cursor-not-allowed disabled:bg-bg-subtle disabled:text-text-disabled disabled:border-border-subtle disabled:active:scale-100',
            TRIGGER_SIZE_CLASSES[size],
            className,
          )}
        >
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <CalendarGlyph className="h-4 w-4 shrink-0 text-text-muted" />
            <span
              className={cn(
                'truncate tabular-nums',
                formattedValue ? 'text-text-primary' : 'text-text-muted',
              )}
            >
              {formattedValue ||
                placeholder ||
                (mode === 'range' ? 'Select date range...' : 'Select date...')}
            </span>
          </span>

          <span
            aria-hidden="true"
            className={cn(
              'flex shrink-0 items-center gap-1.5',
              clearable && hasValue && !disabled && (shortcutKeys ? 'pl-7' : 'pr-6'),
            )}
          >
            {shortcutKeys && <Kbd size="sm" variant="subtle" keys={shortcutKeys} />}
          </span>
        </button>

        {clearable && hasValue && !disabled && (
          <button
            type="button"
            aria-label="Clear selected date"
            onClick={handleClear}
            className={cn(
              'absolute right-2.5 inline-flex h-5 w-5 items-center justify-center rounded-sm text-text-muted',
              'transition-colors hover:bg-bg-muted hover:text-text-primary',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
              shortcutKeys && 'right-14',
            )}
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div
          id={popoverId}
          role="dialog"
          aria-modal="false"
          aria-label="Choose date"
          className={cn(
            'absolute top-full left-0 z-50 mt-2 rounded-xl',
            'border border-border-default bg-bg-surface-elevated/95 backdrop-blur-xl shadow-xl',
            'transition-all duration-150 ease-out-expo',
          )}
        >
          {mode === 'single' ? (
            <Calendar
              mode="single"
              size={size}
              value={selectedSingle}
              minDate={minDate}
              maxDate={maxDate}
              disabledDates={disabledDates}
              showPresets={showPresets}
              presets={presets}
              className="border-0 bg-transparent shadow-none"
              onChange={(date) => {
                const singleProps = props as DatePickerSingleProps
                if (!isControlled) setInternalSingle(date)
                singleProps.onChange?.(date)
                if (closeOnSelect ?? true) {
                  setOpen(false)
                  triggerRef.current?.focus()
                }
              }}
            />
          ) : (
            <Calendar
              mode="range"
              size={size}
              value={selectedRange}
              minDate={minDate}
              maxDate={maxDate}
              disabledDates={disabledDates}
              showPresets={showPresets}
              presets={presets}
              className="border-0 bg-transparent shadow-none"
              onChange={(range) => {
                const rangeProps = props as DatePickerRangeProps
                if (!isControlled) setInternalRange(range)
                rangeProps.onChange?.(range)
                if ((closeOnSelect ?? true) && range.from && range.to) {
                  setOpen(false)
                  triggerRef.current?.focus()
                }
              }}
            />
          )}
        </div>
      )}

      {errorMessage ? (
        <p id={errorId} role="alert" className="text-small text-error-text">
          {errorMessage}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-small text-text-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
