import { forwardRef, useId, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type TextareaSize = 'sm' | 'md' | 'lg'
export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string | boolean
  size?: TextareaSize
  resize?: TextareaResize
  showCount?: boolean
  fullWidth?: boolean
  containerClassName?: string
}

const SIZE_CLASSES: Record<TextareaSize, string> = {
  sm: 'min-h-20 px-2.5 py-1.5 text-small rounded-sm',
  md: 'min-h-24 px-3 py-2 text-small rounded-md',
  lg: 'min-h-32 px-4 py-3 text-body rounded-md',
}

const RESIZE_CLASSES: Record<TextareaResize, string> = {
  none: 'resize-none',
  vertical: 'resize-y',
  horizontal: 'resize-x',
  both: 'resize',
}

/**
 * Accessible multiline textarea with label, helper text, error state, and optional character counter.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    id,
    label,
    helperText,
    error,
    size = 'md',
    resize = 'vertical',
    showCount = false,
    fullWidth = true,
    disabled,
    required,
    maxLength,
    value,
    defaultValue,
    className,
    containerClassName,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const helperId = `${textareaId}-helper`
  const errorId = `${textareaId}-error`

  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' ? error : undefined

  const currentLength =
    typeof value === 'string'
      ? value.length
      : typeof defaultValue === 'string'
        ? defaultValue.length
        : 0

  const describedBy = [
    ariaDescribedBy,
    errorMessage ? errorId : undefined,
    !errorMessage && helperText ? helperId : undefined,
  ]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div className={cn('flex flex-col gap-1.5', fullWidth ? 'w-full' : 'w-auto', containerClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className={cn(
            'text-small font-medium text-text-primary',
            disabled && 'text-text-disabled cursor-not-allowed',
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

      <textarea
        ref={ref}
        id={textareaId}
        disabled={disabled}
        required={required}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        className={cn(
          'w-full bg-bg-surface text-text-primary placeholder:text-text-muted',
          'border shadow-highlight-subtle transition-all duration-150 ease-linear-ui',
          'focus:outline-none focus-visible:bg-bg-surface-elevated focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
          hasError
            ? 'border-error focus-visible:border-error focus-visible:ring-error/35'
            : 'border-border-default hover:border-border-strong focus-visible:border-brand focus-visible:ring-ring-focus/35',
          'disabled:cursor-not-allowed disabled:bg-bg-subtle disabled:text-text-disabled disabled:border-border-subtle',
          SIZE_CLASSES[size],
          RESIZE_CLASSES[resize],
          className,
        )}
        {...props}
      />

      {(errorMessage || helperText || showCount) && (
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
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

          {showCount && (
            <span className="shrink-0 text-small text-text-muted tabular-nums">
              {maxLength ? `${currentLength}/${maxLength}` : currentLength}
            </span>
          )}
        </div>
      )}
    </div>
  )
})
