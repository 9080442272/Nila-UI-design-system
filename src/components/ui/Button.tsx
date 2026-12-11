import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Kbd } from './Kbd'
import { SpinnerIcon } from './_icons'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  loadingText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  shortcut?: string | string[]
  fullWidth?: boolean
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-brand-foreground border border-white/15 shadow-highlight hover:bg-brand-hover active:bg-brand-active',
  secondary:
    'bg-bg-muted text-text-primary border border-border-subtle shadow-highlight-subtle hover:bg-neutral-700/60 light:hover:bg-neutral-200 hover:border-border-default',
  outline:
    'bg-bg-surface text-text-primary border border-border-default shadow-highlight-subtle hover:bg-bg-muted hover:border-border-strong',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:bg-bg-muted hover:text-text-primary',
  danger:
    'bg-error text-error-foreground border border-white/15 shadow-highlight hover:bg-error-hover active:opacity-95',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 gap-1.5 text-small rounded-sm',
  md: 'h-9 px-3.5 gap-2 text-small rounded-md',
  lg: 'h-11 px-5 gap-2.5 text-body rounded-md',
}

const SPINNER_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
}

/**
 * High-craft button component with hairline borders, inner top highlights, shortcut badges, and loading state.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    type = 'button',
    isLoading = false,
    loadingText,
    leftIcon,
    rightIcon,
    shortcut,
    fullWidth = false,
    disabled,
    className,
    children,
    ...props
  },
  ref,
) {
  const isDisabled = Boolean(disabled || isLoading)
  const shortcutKeys = Array.isArray(shortcut) ? shortcut : shortcut ? [shortcut] : undefined

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        'inline-flex items-center justify-center font-medium select-none',
        'transition-all duration-150 ease-out-expo active:scale-[0.98]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-canvas',
        'disabled:pointer-events-none disabled:opacity-45 disabled:active:scale-100',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <SpinnerIcon className={cn('animate-spin shrink-0', SPINNER_SIZE_CLASSES[size])} />
      ) : (
        leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>
      )}
      <span>{isLoading && loadingText ? loadingText : children}</span>
      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0 items-center">{rightIcon}</span>
      )}
      {!isLoading && shortcutKeys && (
        <Kbd
          size="sm"
          variant={variant === 'primary' || variant === 'danger' ? 'subtle' : 'default'}
          keys={shortcutKeys}
          className={cn(
            'ml-0.5',
            variant === 'primary' &&
              '[&_kbd]:border-brand-foreground/25 [&_kbd]:bg-brand-foreground/12 [&_kbd]:text-brand-foreground',
            variant === 'danger' &&
              '[&_kbd]:border-white/25 [&_kbd]:bg-white/15 [&_kbd]:text-white',
          )}
        />
      )}
    </button>
  )
})
