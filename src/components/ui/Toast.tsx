import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/cn'
import {
  CloseIcon,
  ErrorIcon,
  InfoIcon,
  SuccessIcon,
  WarningIcon,
} from './_icons'
import {
  ToastContext,
  type ToastItem,
  type ToastOptions,
  type ToastPosition,
  type ToastSize,
  type ToastVariant,
} from './toast-context'

export type {
  ToastAction,
  ToastContextValue,
  ToastItem,
  ToastOptions,
  ToastPosition,
  ToastSize,
  ToastVariant,
} from './toast-context'

const POSITION_CLASSES: Record<ToastPosition, string> = {
  'top-right': 'top-4 right-4 items-end',
  'top-left': 'top-4 left-4 items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
}

const ACCENT_CLASSES: Record<ToastVariant, string> = {
  info: 'border-l-4 border-l-info text-info-text',
  success: 'border-l-4 border-l-success text-success-text',
  warning: 'border-l-4 border-l-warning text-warning-text',
  error: 'border-l-4 border-l-error text-error-text',
  neutral: 'border-l-4 border-l-border-strong text-text-secondary',
}

const SIZE_CLASSES: Record<ToastSize, string> = {
  sm: 'w-72 p-3 gap-2.5 text-small',
  md: 'w-88 max-w-[calc(100vw-2rem)] p-4 gap-3 text-small',
  lg: 'w-96 max-w-[calc(100vw-2rem)] p-5 gap-3.5 text-body',
}

const ICONS: Record<ToastVariant, ReactNode> = {
  info: <InfoIcon className="h-5 w-5" />,
  success: <SuccessIcon className="h-5 w-5" />,
  warning: <WarningIcon className="h-5 w-5" />,
  error: <ErrorIcon className="h-5 w-5" />,
  neutral: <InfoIcon className="h-5 w-5" />,
}

export interface ToastProps {
  item: ToastItem
  onDismiss: (id: string) => void
}

/**
 * Individual Toast Notification card with pause-on-hover/focus and Escape dismissal.
 */
export function Toast({ item, onDismiss }: ToastProps) {
  const [paused, setPaused] = useState(false)
  const remainingRef = useRef(item.duration)
  const startTimeRef = useRef<number | null>(null)

  useEffect(() => {
    if (item.duration <= 0 || paused) return
    startTimeRef.current = Date.now()
    const timer = window.setTimeout(() => {
      onDismiss(item.id)
    }, remainingRef.current)

    return () => {
      window.clearTimeout(timer)
      if (startTimeRef.current !== null) {
        remainingRef.current = Math.max(0, remainingRef.current - (Date.now() - startTimeRef.current))
      }
    }
  }, [item.duration, item.id, onDismiss, paused])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && item.dismissible) {
      event.stopPropagation()
      onDismiss(item.id)
    }
  }

  const isAssertive = item.variant === 'error' || item.variant === 'warning'

  return (
    <div
      role={isAssertive ? 'alert' : 'status'}
      aria-live={isAssertive ? 'assertive' : 'polite'}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        'pointer-events-auto flex items-start rounded-lg border border-border-default',
        'bg-bg-surface-elevated/90 backdrop-blur-xl shadow-lg transition-all duration-150 ease-linear-ui',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
        ACCENT_CLASSES[item.variant],
        SIZE_CLASSES[item.size],
      )}
    >
      <span aria-hidden="true" className="mt-0.5 shrink-0">
        {ICONS[item.variant]}
      </span>

      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-semibold text-text-primary">{item.title}</p>
        {item.description && (
          <p className="text-small text-text-secondary">{item.description}</p>
        )}
        {item.action && (
          <div className="pt-1.5">
            <button
              type="button"
              onClick={() => {
                item.action?.onClick()
                onDismiss(item.id)
              }}
              className={cn(
                'text-small font-semibold text-brand-text hover:underline',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus rounded-sm',
              )}
            >
              {item.action.label}
            </button>
          </div>
        )}
      </div>

      {item.dismissible && (
        <button
          type="button"
          onClick={() => onDismiss(item.id)}
          aria-label="Dismiss notification"
          className={cn(
            '-mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md',
            'text-text-muted hover:bg-bg-muted hover:text-text-primary',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
          )}
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export interface ToastProviderProps {
  children: ReactNode
  position?: ToastPosition
  maxToasts?: number
  defaultDuration?: number
}

/**
 * Provides toast notification context and renders an accessible portal viewport.
 */
export function ToastProvider({
  children,
  position = 'bottom-right',
  maxToasts = 5,
  defaultDuration = 5000,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const dismissAll = useCallback(() => {
    setToasts([])
  }, [])

  const toast = useCallback(
    (options: ToastOptions): string => {
      const id = options.id ?? `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const nextToast: ToastItem = {
        id,
        title: options.title,
        description: options.description,
        variant: options.variant ?? 'neutral',
        size: options.size ?? 'md',
        duration: options.duration ?? defaultDuration,
        dismissible: options.dismissible ?? true,
        action: options.action,
      }
      setToasts((prev) => [...prev.filter((t) => t.id !== id), nextToast].slice(-maxToasts))
      return id
    },
    [defaultDuration, maxToasts],
  )

  return (
    <ToastContext.Provider value={{ toast, dismiss, dismissAll }}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            aria-label="Notifications"
            className={cn(
              'pointer-events-none fixed z-50 flex flex-col gap-2.5',
              POSITION_CLASSES[position],
            )}
          >
            {toasts.map((item) => (
              <Toast key={item.id} item={item} onDismiss={dismiss} />
            ))}
          </div>,
          document.body,
        )}
    </ToastContext.Provider>
  )
}
