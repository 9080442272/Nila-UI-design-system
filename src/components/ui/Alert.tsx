import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import {
  CloseIcon,
  ErrorIcon,
  InfoIcon,
  SuccessIcon,
  WarningIcon,
} from './_icons'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error' | 'neutral'
export type AlertSize = 'sm' | 'md' | 'lg'

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: AlertVariant
  size?: AlertSize
  title?: ReactNode
  description?: ReactNode
  icon?: ReactNode | false
  actions?: ReactNode
  dismissible?: boolean
  onDismiss?: () => void
  dismissLabel?: string
}

const VARIANT_CLASSES: Record<AlertVariant, string> = {
  info: 'bg-info-subtle border-info-border text-info-text',
  success: 'bg-success-subtle border-success-border text-success-text',
  warning: 'bg-warning-subtle border-warning-border text-warning-text',
  error: 'bg-error-subtle border-error-border text-error-text',
  neutral: 'bg-bg-subtle border-border-subtle text-text-primary',
}

const SIZE_CLASSES: Record<AlertSize, string> = {
  sm: 'p-3 gap-2.5 rounded-md text-small',
  md: 'p-4 gap-3 rounded-lg text-small',
  lg: 'p-5 gap-3.5 rounded-lg text-body',
}

const DEFAULT_ICONS: Record<AlertVariant, ReactNode> = {
  info: <InfoIcon className="h-5 w-5" />,
  success: <SuccessIcon className="h-5 w-5" />,
  warning: <WarningIcon className="h-5 w-5" />,
  error: <ErrorIcon className="h-5 w-5" />,
  neutral: <InfoIcon className="h-5 w-5" />,
}

/**
 * Accessible Alert Banner for inline contextual feedback with optional actions and dismissal.
 */
export function Alert({
  variant = 'info',
  size = 'md',
  title,
  description,
  icon,
  actions,
  dismissible = false,
  onDismiss,
  dismissLabel = 'Dismiss alert',
  role,
  className,
  children,
  ...props
}: AlertProps) {
  const computedRole = role ?? (variant === 'error' || variant === 'warning' ? 'alert' : 'status')
  const renderedIcon = icon === false ? null : (icon ?? DEFAULT_ICONS[variant])

  return (
    <div
      role={computedRole}
      className={cn(
        'flex items-start border shadow-highlight-subtle transition-colors duration-150 ease-linear-ui',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {renderedIcon && (
        <span aria-hidden="true" className="mt-0.5 shrink-0">
          {renderedIcon}
        </span>
      )}

      <div className="min-w-0 flex-1 space-y-1">
        {title && <div className="font-semibold text-text-primary">{title}</div>}
        {description && <div className="text-text-secondary">{description}</div>}
        {children && <div className="text-text-secondary">{children}</div>}
        {actions && <div className="pt-2 flex flex-wrap items-center gap-2">{actions}</div>}
      </div>

      {dismissible && onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className={cn(
            '-mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md',
            'text-text-secondary hover:bg-neutral-900/10 dark:hover:bg-neutral-0/10 hover:text-text-primary',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
          )}
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
