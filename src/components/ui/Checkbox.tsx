import { forwardRef, useEffect, useId, useRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import { CheckIcon, MinusIcon } from './_icons'

export type CheckboxSize = 'sm' | 'md' | 'lg'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string
  description?: string
  error?: string | boolean
  indeterminate?: boolean
  size?: CheckboxSize
  containerClassName?: string
}

const BOX_SIZE_CLASSES: Record<CheckboxSize, string> = {
  sm: 'h-4 w-4 rounded-sm',
  md: 'h-5 w-5 rounded-sm',
  lg: 'h-6 w-6 rounded-md',
}

const ICON_SIZE_CLASSES: Record<CheckboxSize, string> = {
  sm: 'h-3 w-3',
  md: 'h-3.5 w-3.5',
  lg: 'h-4 w-4',
}

const LABEL_SIZE_CLASSES: Record<CheckboxSize, string> = {
  sm: 'text-small',
  md: 'text-small',
  lg: 'text-body',
}

/**
 * Accessible Checkbox supporting indeterminate state, descriptions, error feedback, and keyboard control.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    id,
    label,
    description,
    error,
    indeterminate = false,
    size = 'md',
    disabled,
    className,
    containerClassName,
    checked,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  forwardedRef,
) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId
  const descId = `${checkboxId}-desc`
  const errorId = `${checkboxId}-error`

  const internalRef = useRef<HTMLInputElement | null>(null)
  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' ? error : undefined

  useEffect(() => {
    if (internalRef.current) {
      internalRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  const setRefs = (node: HTMLInputElement | null) => {
    internalRef.current = node
    if (typeof forwardedRef === 'function') {
      forwardedRef(node)
    } else if (forwardedRef) {
      forwardedRef.current = node
    }
  }

  const describedBy =
    [
      ariaDescribedBy,
      description ? descId : undefined,
      errorMessage ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div className={cn('flex flex-col gap-1', containerClassName)}>
      <label
        htmlFor={checkboxId}
        className={cn(
          'group inline-flex items-start gap-2.5 select-none',
          disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer',
        )}
      >
        <span className="relative flex shrink-0 items-center justify-center pt-0.5">
          <input
            ref={setRefs}
            id={checkboxId}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            className={cn('peer sr-only', className)}
            {...props}
          />
          <span
            aria-hidden="true"
            className={cn(
              'flex items-center justify-center border bg-bg-surface shadow-xs transition-colors duration-150',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg-canvas',
              hasError
                ? 'border-error peer-checked:border-error peer-checked:bg-error'
                : 'border-border-default group-hover:border-border-strong peer-checked:border-brand peer-checked:bg-brand',
              indeterminate && !hasError && 'border-brand bg-brand',
              indeterminate && hasError && 'border-error bg-error',
              'text-transparent peer-checked:text-brand-foreground',
              indeterminate && 'text-brand-foreground',
              BOX_SIZE_CLASSES[size],
            )}
          >
            {indeterminate ? (
              <MinusIcon className={ICON_SIZE_CLASSES[size]} />
            ) : (
              <CheckIcon className={ICON_SIZE_CLASSES[size]} />
            )}
          </span>
        </span>

        {(label || description) && (
          <span className="flex flex-col">
            {label && (
              <span className={cn('font-medium text-text-primary leading-snug', LABEL_SIZE_CLASSES[size])}>
                {label}
              </span>
            )}
            {description && (
              <span id={descId} className="text-small text-text-muted">
                {description}
              </span>
            )}
          </span>
        )}
      </label>

      {errorMessage && (
        <p id={errorId} role="alert" className="text-small text-error-text">
          {errorMessage}
        </p>
      )}
    </div>
  )
})
