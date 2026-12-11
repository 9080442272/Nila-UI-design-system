import { forwardRef, useId, useState, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import { SpinnerIcon } from './_icons'

export type SwitchSize = 'sm' | 'md' | 'lg'

export interface SwitchProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'role'> {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  size?: SwitchSize
  label?: string
  description?: string
  error?: string | boolean
  isLoading?: boolean
  labelPosition?: 'left' | 'right'
  containerClassName?: string
}

const TRACK_SIZE_CLASSES: Record<SwitchSize, string> = {
  sm: 'h-5 w-9',
  md: 'h-6 w-11',
  lg: 'h-7 w-14',
}

const THUMB_SIZE_CLASSES: Record<SwitchSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const THUMB_TRANSLATE_CLASSES: Record<SwitchSize, { off: string; on: string }> = {
  sm: { off: 'translate-x-0.5', on: 'translate-x-[18px]' },
  md: { off: 'translate-x-0.5', on: 'translate-x-[22px]' },
  lg: { off: 'translate-x-0.5', on: 'translate-x-[30px]' },
}

const SPINNER_SIZE_CLASSES: Record<SwitchSize, string> = {
  sm: 'h-2.5 w-2.5',
  md: 'h-3 w-3',
  lg: 'h-3.5 w-3.5',
}

/**
 * Accessible Toggle Switch implementing WAI-ARIA `role="switch"` with keyboard and loading support.
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    id,
    checked,
    defaultChecked = false,
    onCheckedChange,
    size = 'md',
    label,
    description,
    error,
    isLoading = false,
    disabled = false,
    labelPosition = 'right',
    className,
    containerClassName,
    onClick,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const switchId = id ?? generatedId
  const labelId = `${switchId}-label`
  const descId = `${switchId}-desc`
  const errorId = `${switchId}-error`

  const isControlled = checked !== undefined
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const isChecked = isControlled ? checked : internalChecked

  const isDisabled = disabled || isLoading
  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' ? error : undefined

  const handleToggle = () => {
    if (isDisabled) return
    const next = !isChecked
    if (!isControlled) {
      setInternalChecked(next)
    }
    onCheckedChange?.(next)
  }

  const describedBy =
    [description ? descId : undefined, errorMessage ? errorId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  const labelBlock = (label || description) && (
    <span className="flex flex-col">
      {label && (
        <label
          id={labelId}
          htmlFor={switchId}
          className={cn(
            'font-medium text-text-primary leading-snug select-none',
            size === 'lg' ? 'text-body' : 'text-small',
            isDisabled ? 'cursor-not-allowed text-text-disabled' : 'cursor-pointer',
          )}
        >
          {label}
        </label>
      )}
      {description && (
        <span id={descId} className="text-small text-text-muted">
          {description}
        </span>
      )}
    </span>
  )

  return (
    <div className={cn('flex flex-col gap-1', containerClassName)}>
      <div
        className={cn(
          'inline-flex items-start gap-3',
          labelPosition === 'left' && 'flex-row-reverse justify-between',
        )}
      >
        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={describedBy}
          aria-invalid={hasError || undefined}
          aria-busy={isLoading || undefined}
          disabled={isDisabled}
          onClick={(e) => {
            handleToggle()
            onClick?.(e)
          }}
          className={cn(
            'relative inline-flex shrink-0 items-center rounded-full transition-all duration-150 ease-linear-ui',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-canvas',
            isChecked
              ? hasError
                ? 'bg-error shadow-highlight'
                : 'bg-brand shadow-highlight hover:bg-brand-hover'
              : hasError
                ? 'bg-error-subtle ring-1 ring-inset ring-error'
                : 'bg-bg-muted ring-1 ring-inset ring-border-default hover:ring-border-strong',
            isDisabled && 'cursor-not-allowed opacity-55',
            !isDisabled && 'cursor-pointer',
            TRACK_SIZE_CLASSES[size],
            className,
          )}
          {...props}
        >
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none flex items-center justify-center rounded-full bg-neutral-0 shadow-sm transition-transform duration-150',
              THUMB_SIZE_CLASSES[size],
              isChecked
                ? THUMB_TRANSLATE_CLASSES[size].on
                : THUMB_TRANSLATE_CLASSES[size].off,
            )}
          >
            {isLoading && (
              <SpinnerIcon className={cn('animate-spin text-text-muted', SPINNER_SIZE_CLASSES[size])} />
            )}
          </span>
        </button>

        {labelBlock}
      </div>

      {errorMessage && (
        <p id={errorId} role="alert" className="text-small text-error-text">
          {errorMessage}
        </p>
      )}
    </div>
  )
})
