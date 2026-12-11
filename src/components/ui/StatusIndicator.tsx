import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type WorkflowStatus = 'backlog' | 'todo' | 'in-progress' | 'done' | 'canceled'
export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent'
export type StatusIndicatorSize = 'sm' | 'md' | 'lg'

export interface StatusIndicatorProps extends HTMLAttributes<HTMLElement> {
  status?: WorkflowStatus
  priority?: PriorityLevel
  label?: string
  showLabel?: boolean
  size?: StatusIndicatorSize
  glow?: boolean
  interactive?: boolean
  disabled?: boolean
}

const SIZE_ICON_CLASSES: Record<StatusIndicatorSize, string> = {
  sm: 'h-3 w-3',
  md: 'h-3.5 w-3.5', // crisp 14px SVG micro-icon
  lg: 'h-4 w-4',
}

const SIZE_TEXT_CLASSES: Record<StatusIndicatorSize, string> = {
  sm: 'text-[12px]',
  md: 'text-small',
  lg: 'text-body',
}

const STATUS_LABELS: Record<WorkflowStatus, string> = {
  backlog: 'Backlog',
  todo: 'Todo',
  'in-progress': 'In Progress',
  done: 'Done',
  canceled: 'Canceled',
}

const PRIORITY_LABELS: Record<PriorityLevel, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
}

function WorkflowStatusIcon({
  status,
  className,
  glow,
}: {
  status: WorkflowStatus
  className: string
  glow: boolean
}) {
  switch (status) {
    case 'backlog':
      return (
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className={cn('text-text-muted', className)}>
          <circle
            cx="7"
            cy="7"
            r="5.25"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="2 2.2"
          />
        </svg>
      )
    case 'todo':
      return (
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className={cn('text-text-secondary', className)}>
          <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )
    case 'in-progress':
      return (
        <svg
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className={cn(
            'text-warning-400',
            glow && 'drop-shadow-[0_0_6px_rgba(251,191,36,0.55)]',
            className,
          )}
        >
          <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7 3.25A3.75 3.75 0 0 1 10.75 7H7V3.25Z" fill="currentColor" />
          <path d="M7 10.75A3.75 3.75 0 0 1 3.25 7H7v3.75Z" fill="currentColor" opacity="0.35" />
        </svg>
      )
    case 'done':
      return (
        <svg
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className={cn(
            'text-primary-400',
            glow && 'drop-shadow-[0_0_6px_rgba(52,211,153,0.75)]',
            className,
          )}
        >
          <circle cx="7" cy="7" r="6" fill="currentColor" />
          <path
            d="m4.5 7.1 1.65 1.65L9.65 5.25"
            stroke="#03140E"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'canceled':
      return (
        <svg
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className={cn(
            'text-text-muted',
            glow && 'drop-shadow-[0_0_5px_rgba(239,68,68,0.35)]',
            className,
          )}
        >
          <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="m5 5 4 4m0-4-4 4"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      )
  }
}

function PriorityIcon({
  priority,
  className,
  glow,
}: {
  priority: PriorityLevel
  className: string
  glow: boolean
}) {
  if (priority === 'urgent') {
    return (
      <svg
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
        className={cn(
          'text-error-400',
          glow && 'drop-shadow-[0_0_6px_rgba(239,68,68,0.65)]',
          className,
        )}
      >
        <rect x="1.5" y="1.5" width="11" height="11" rx="3" fill="currentColor" />
        <path d="M7 4.2v3.3" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="7" cy="9.8" r="0.8" fill="#FFFFFF" />
      </svg>
    )
  }

  const activeBars = priority === 'low' ? 1 : priority === 'medium' ? 2 : 3
  const colorCls =
    priority === 'high'
      ? cn('text-warning-300', glow && 'drop-shadow-[0_0_5px_rgba(251,191,36,0.4)]')
      : 'text-text-secondary'

  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className={cn(colorCls, className)}>
      <rect
        x="2"
        y="8.5"
        width="2.2"
        height="3.5"
        rx="0.7"
        fill="currentColor"
        opacity={activeBars >= 1 ? 1 : 0.25}
      />
      <rect
        x="5.9"
        y="5.75"
        width="2.2"
        height="6.25"
        rx="0.7"
        fill="currentColor"
        opacity={activeBars >= 2 ? 1 : 0.25}
      />
      <rect
        x="9.8"
        y="3"
        width="2.2"
        height="9"
        rx="0.7"
        fill="currentColor"
        opacity={activeBars >= 3 ? 1 : 0.25}
      />
    </svg>
  )
}

/**
 * Crisp 14px SVG micro-icon indicator for Linear-style workflow states and priority levels with subtle status glows.
 */
export function StatusIndicator({
  status,
  priority,
  label,
  showLabel = true,
  size = 'md',
  glow = true,
  interactive = false,
  disabled = false,
  onClick,
  className,
  ...props
}: StatusIndicatorProps) {
  const resolvedLabel =
    label ??
    (status ? STATUS_LABELS[status] : priority ? PRIORITY_LABELS[priority] : 'Status')

  const iconEl = status ? (
    <WorkflowStatusIcon status={status} className={SIZE_ICON_CLASSES[size]} glow={glow} />
  ) : (
    <PriorityIcon
      priority={priority ?? 'medium'}
      className={SIZE_ICON_CLASSES[size]}
      glow={glow}
    />
  )

  const content = (
    <>
      <span className="inline-flex shrink-0 items-center justify-center">{iconEl}</span>
      {showLabel && <span className="truncate font-medium text-text-primary">{resolvedLabel}</span>}
    </>
  )

  if (interactive || onClick) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={onClick as ButtonHTMLAttributes<HTMLButtonElement>['onClick']}
        aria-label={!showLabel ? resolvedLabel : undefined}
        className={cn(
          'inline-flex items-center gap-2 rounded-md border border-border-subtle bg-bg-surface px-2.5 py-1',
          'shadow-highlight-subtle transition-all duration-150 ease-out-expo active:scale-[0.98]',
          'hover:border-border-default hover:bg-bg-muted',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
          'disabled:pointer-events-none disabled:opacity-45',
          SIZE_TEXT_CLASSES[size],
          className,
        )}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    )
  }

  return (
    <span
      aria-label={!showLabel ? resolvedLabel : undefined}
      className={cn(
        'inline-flex items-center gap-2',
        SIZE_TEXT_CLASSES[size],
        className,
      )}
      {...props}
    >
      {content}
    </span>
  )
}
