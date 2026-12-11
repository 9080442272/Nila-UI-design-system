import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { CloseIcon } from './_icons'

export type BadgeVariant =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'outline'

export type BadgeSize = 'sm' | 'md' | 'lg'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  leftIcon?: ReactNode
  onRemove?: () => void
  removeLabel?: string
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-bg-muted text-text-secondary border-border-subtle',
  primary: 'bg-brand-subtle text-brand-text border-primary-200 dark:border-primary-800',
  success: 'bg-success-subtle text-success-text border-success-border',
  warning: 'bg-warning-subtle text-warning-text border-warning-border',
  error: 'bg-error-subtle text-error-text border-error-border',
  info: 'bg-info-subtle text-info-text border-info-border',
  outline: 'bg-transparent text-text-primary border-border-default',
}

const DOT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-neutral-500',
  primary: 'bg-brand',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  info: 'bg-info',
  outline: 'bg-text-muted',
}

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[12px] leading-4 gap-1 rounded-full',
  md: 'px-2.5 py-0.5 text-small gap-1.5 rounded-full',
  lg: 'px-3 py-1 text-small gap-1.5 rounded-full',
}

/**
 * Badge / Tag component for statuses, categories, and removable filter chips.
 */
export function Badge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  leftIcon,
  onRemove,
  removeLabel = 'Remove tag',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border font-medium whitespace-nowrap transition-colors',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn('h-1.5 w-1.5 shrink-0 rounded-full', DOT_CLASSES[variant])}
        />
      )}
      {!dot && leftIcon && (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel}
          className={cn(
            '-mr-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
            'hover:bg-neutral-900/10 dark:hover:bg-neutral-0/15',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
          )}
        >
          <CloseIcon className="h-3 w-3" />
        </button>
      )}
    </span>
  )
}
