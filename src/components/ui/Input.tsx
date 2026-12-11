import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Kbd } from './Kbd'
import { SpinnerIcon } from './_icons'

export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  helperText?: string
  error?: string | boolean
  size?: InputSize
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  shortcut?: string | string[]
  isLoading?: boolean
  fullWidth?: boolean
  containerClassName?: string
}

const SIZE_CLASSES: Record<InputSize, string> = {
  sm: 'h-8 text-small rounded-sm',
  md: 'h-9 text-small rounded-md',
  lg: 'h-11 text-body rounded-md',
}

const PADDING_CLASSES: Record<InputSize, { base: string; withLeft: string; withRight: string; withShortcut: string }> = {
  sm: { base: 'px-2.5', withLeft: 'pl-8', withRight: 'pr-8', withShortcut: 'pr-14' },
  md: { base: 'px-3', withLeft: 'pl-9', withRight: 'pr-9', withShortcut: 'pr-16' },
  lg: { base: 'px-4', withLeft: 'pl-11', withRight: 'pr-11', withShortcut: 'pr-20' },
}

const ICON_SLOT_CLASSES: Record<InputSize, string> = {
  sm: 'w-8 text-small',
  md: 'w-9 text-small',
  lg: 'w-11 text-body',
}

/**
 * Accessible text input with layered obsidian surface, hairline borders, shortcut badge, and validation states.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    helperText,
    error,
    size = 'md',
    leftIcon,
    rightIcon,
    shortcut,
    isLoading = false,
    fullWidth = true,
    disabled,
    required,
    className,
    containerClassName,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const helperId = `${inputId}-helper`
  const errorId = `${inputId}-error`

  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' ? error : undefined
  const shortcutKeys = Array.isArray(shortcut) ? shortcut : shortcut ? [shortcut] : undefined
  const showRightIcon = Boolean(rightIcon || isLoading)
  const showShortcut = Boolean(!showRightIcon && shortcutKeys)

  const describedBy =
    [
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
          htmlFor={inputId}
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

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center text-text-muted',
              ICON_SLOT_CLASSES[size],
              disabled && 'opacity-50',
            )}
          >
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-busy={isLoading || undefined}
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
            PADDING_CLASSES[size].base,
            leftIcon && PADDING_CLASSES[size].withLeft,
            showRightIcon && PADDING_CLASSES[size].withRight,
            showShortcut && PADDING_CLASSES[size].withShortcut,
            className,
          )}
          {...props}
        />

        {showRightIcon && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center text-text-muted',
              ICON_SLOT_CLASSES[size],
              disabled && 'opacity-50',
            )}
          >
            {isLoading ? <SpinnerIcon className="h-4 w-4 animate-spin" /> : rightIcon}
          </span>
        )}

        {showShortcut && shortcutKeys && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center"
          >
            <Kbd size="sm" variant="subtle" keys={shortcutKeys} />
          </span>
        )}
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
  )
})
