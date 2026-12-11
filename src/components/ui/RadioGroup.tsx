import { createContext, useContext, useId, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type RadioSize = 'sm' | 'md' | 'lg'
export type RadioOrientation = 'vertical' | 'horizontal'

export interface RadioOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

interface RadioGroupContextValue {
  name: string
  value: string
  onChange: (value: string) => void
  size: RadioSize
  disabled: boolean
  hasError: boolean
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null)

export interface RadioGroupProps {
  name?: string
  label?: string
  helperText?: string
  error?: string | boolean
  options?: RadioOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  size?: RadioSize
  orientation?: RadioOrientation
  disabled?: boolean
  required?: boolean
  className?: string
  children?: ReactNode
}

const CIRCLE_SIZE_CLASSES: Record<RadioSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const DOT_SIZE_CLASSES: Record<RadioSize, string> = {
  sm: 'h-1.5 w-1.5',
  md: 'h-2 w-2',
  lg: 'h-2.5 w-2.5',
}

const LABEL_SIZE_CLASSES: Record<RadioSize, string> = {
  sm: 'text-small',
  md: 'text-small',
  lg: 'text-body',
}

/**
 * Accessible RadioGroup supporting declarative `options` or composable `RadioGroupItem` children.
 */
export function RadioGroup({
  name,
  label,
  helperText,
  error,
  options,
  value,
  defaultValue = '',
  onValueChange,
  size = 'md',
  orientation = 'vertical',
  disabled = false,
  required = false,
  className,
  children,
}: RadioGroupProps) {
  const generatedId = useId()
  const groupName = name ?? `radio-group-${generatedId}`
  const labelId = `${generatedId}-label`
  const helperId = `${generatedId}-helper`
  const errorId = `${generatedId}-error`

  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue)
  const selectedValue = isControlled ? value : internalValue

  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' ? error : undefined

  const handleChange = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue)
    }
    onValueChange?.(nextValue)
  }

  const describedBy =
    [errorMessage ? errorId : undefined, !errorMessage && helperText ? helperId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <RadioGroupContext.Provider
      value={{
        name: groupName,
        value: selectedValue,
        onChange: handleChange,
        size,
        disabled,
        hasError,
      }}
    >
      <div
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={describedBy}
        aria-invalid={hasError || undefined}
        aria-required={required || undefined}
        className={cn('flex flex-col gap-2', className)}
      >
        {label && (
          <span
            id={labelId}
            className={cn(
              'text-small font-medium text-text-primary',
              disabled && 'text-text-disabled',
            )}
          >
            {label}
            {required && (
              <span aria-hidden="true" className="ml-1 text-error-text">
                *
              </span>
            )}
          </span>
        )}

        <div
          className={cn(
            'flex gap-3',
            orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap gap-5',
          )}
        >
          {options
            ? options.map((opt) => (
                <RadioGroupItem
                  key={opt.value}
                  value={opt.value}
                  label={opt.label}
                  description={opt.description}
                  disabled={opt.disabled}
                />
              ))
            : children}
        </div>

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
    </RadioGroupContext.Provider>
  )
}

export interface RadioGroupItemProps {
  value: string
  label: string
  description?: string
  disabled?: boolean
  id?: string
  className?: string
}

export function RadioGroupItem({
  value,
  label,
  description,
  disabled = false,
  id,
  className,
}: RadioGroupItemProps) {
  const ctx = useContext(RadioGroupContext)
  if (!ctx) {
    throw new Error('RadioGroupItem must be used inside a RadioGroup')
  }

  const generatedId = useId()
  const inputId = id ?? generatedId
  const descId = `${inputId}-desc`

  const isDisabled = ctx.disabled || disabled
  const isChecked = ctx.value === value

  return (
    <label
      htmlFor={inputId}
      className={cn(
        'group inline-flex items-start gap-2.5 select-none',
        isDisabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer',
        className,
      )}
    >
      <span className="relative flex shrink-0 items-center justify-center pt-0.5">
        <input
          id={inputId}
          type="radio"
          name={ctx.name}
          value={value}
          checked={isChecked}
          disabled={isDisabled}
          aria-describedby={description ? descId : undefined}
          onChange={() => ctx.onChange(value)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            'flex items-center justify-center rounded-full border bg-bg-surface shadow-xs transition-colors duration-150',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg-canvas',
            ctx.hasError
              ? 'border-error peer-checked:border-error peer-checked:bg-error'
              : 'border-border-default group-hover:border-border-strong peer-checked:border-brand peer-checked:bg-brand',
            CIRCLE_SIZE_CLASSES[ctx.size],
          )}
        >
          <span
            className={cn(
              'rounded-full bg-brand-foreground transition-transform duration-150',
              isChecked ? 'scale-100' : 'scale-0',
              DOT_SIZE_CLASSES[ctx.size],
            )}
          />
        </span>
      </span>

      <span className="flex flex-col">
        <span className={cn('font-medium text-text-primary leading-snug', LABEL_SIZE_CLASSES[ctx.size])}>
          {label}
        </span>
        {description && (
          <span id={descId} className="text-small text-text-muted">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}
