import { useMemo, useState } from 'react'
import {
  Calendar,
  DatePicker,
  Switch,
  type CalendarSize,
  type DateRange,
} from '@/components/ui'
import { OptionChipGroup, ShowcaseBlock } from './ShowcaseBlock'

export function CalendarDoc() {
  const [size, setSize] = useState<CalendarSize>('md')
  const [showPresets, setShowPresets] = useState(true)

  const today = useMemo(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), now.getDate())
  }, [])

  const [singleDate, setSingleDate] = useState<Date | undefined>(today)
  const [pickerDate, setPickerDate] = useState<Date | undefined>(today)

  const [range, setRange] = useState<DateRange>(() => ({
    from: today,
    to: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5),
  }))

  const [constrainedDate, setConstrainedDate] = useState<Date | undefined>(undefined)

  const singleCode = `<Calendar
  mode="single"${size !== 'md' ? `\n  size="${size}"` : ''}${!showPresets ? '\n  showPresets={false}' : ''}
  value={date}
  onChange={setDate}
/>

<DatePicker
  label="Target Launch Date"
  shortcut={['⌘', 'D']}
  value={date}
  onChange={setDate}
/>`

  const rangeCode = `<Calendar
  mode="range"
  value={range}
  onChange={setRange}
/>

<DatePicker
  mode="range"
  label="Sprint Window"
  value={range}
  onChange={setRange}
/>`

  const disabledCode = `<Calendar
  mode="single"
  minDate={new Date()}
  disabledDates={(date) => date.getDay() === 0 || date.getDay() === 6}
  value={date}
  onChange={setDate}
/>`

  return (
    <div className="space-y-8">
      {/* 1. Single Date & DatePicker Popover */}
      <ShowcaseBlock
        title="Single Date & DatePicker Popover"
        description="Emerald Mint active selection (#34D399 / #03140E), Today ring/dot, tabular numerals, and glassmorphic popover."
        code={singleCode}
        previewClassName="items-start pb-24"
        controls={
          <>
            <OptionChipGroup
              label="Size"
              value={size}
              options={['sm', 'md', 'lg'] as const}
              onChange={setSize}
            />
            <div className="pt-1">
              <Switch
                size="sm"
                label="Show preset pills"
                checked={showPresets}
                onCheckedChange={setShowPresets}
              />
            </div>
          </>
        }
      >
        <div className="flex w-full flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-center">
          <Calendar
            mode="single"
            size={size}
            showPresets={showPresets}
            value={singleDate}
            onChange={setSingleDate}
          />
          <div className="w-full max-w-xs space-y-4">
            <DatePicker
              label="Target Launch Date"
              size={size}
              showPresets={showPresets}
              shortcut={['⌘', 'D']}
              helperText="Use Arrow keys inside the grid, Enter to select, Esc to close."
              value={pickerDate}
              onChange={setPickerDate}
            />
          </div>
        </div>
      </ShowcaseBlock>

      {/* 2. Date Range Selection */}
      <ShowcaseBlock
        title="Date Range Selection"
        description="Start and end dates glow in Emerald Mint with a soft emerald tint across the in-between days."
        code={rangeCode}
        previewClassName="items-start pb-24"
      >
        <div className="flex w-full flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-center">
          <Calendar mode="range" value={range} onChange={setRange} />
          <div className="w-full max-w-xs">
            <DatePicker
              mode="range"
              label="Sprint Window"
              helperText="Pick start and end dates or choose a quick preset."
              value={range}
              onChange={setRange}
            />
          </div>
        </div>
      </ShowcaseBlock>

      {/* 3. Disabled Dates (Past Dates & Weekends) */}
      <ShowcaseBlock
        title="Disabled Dates (Business Days Only)"
        description="Past dates (minDate) and weekends are rendered in muted gray and skipped during keyboard selection."
        code={disabledCode}
      >
        <Calendar
          mode="single"
          minDate={today}
          disabledDates={(date) => date.getDay() === 0 || date.getDay() === 6}
          showPresets={false}
          value={constrainedDate}
          onChange={setConstrainedDate}
        />
      </ShowcaseBlock>
    </div>
  )
}
