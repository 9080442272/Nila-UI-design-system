import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'
export type TooltipSize = 'sm' | 'md' | 'lg'

export interface TooltipProps {
  content: ReactNode
  placement?: TooltipPlacement
  size?: TooltipSize
  delayMs?: number
  disabled?: boolean
  className?: string
  children: ReactElement<HTMLAttributes<HTMLElement>> | ReactNode
}

const PLACEMENT_CLASSES: Record<TooltipPlacement, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
}

const SIZE_CLASSES: Record<TooltipSize, string> = {
  sm: 'px-2 py-1 text-[12px] leading-4 rounded-sm',
  md: 'px-2.5 py-1.5 text-small rounded-md',
  lg: 'px-3 py-2 text-small max-w-xs rounded-md',
}

/**
 * Accessible Tooltip triggered on hover and keyboard focus, supporting Escape dismissal and `aria-describedby`.
 */
export function Tooltip({
  content,
  placement = 'top',
  size = 'md',
  delayMs = 150,
  disabled = false,
  className,
  children,
}: TooltipProps) {
  const tooltipId = useId()
  const [open, setOpen] = useState(false)
  const timerRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => clearTimer, [clearTimer])

  const show = () => {
    if (disabled) return
    clearTimer()
    if (delayMs <= 0) {
      setOpen(true)
    } else {
      timerRef.current = window.setTimeout(() => setOpen(true), delayMs)
    }
  }

  const hide = useCallback(() => {
    clearTimer()
    setOpen(false)
  }, [clearTimer])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        hide()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, hide])

  const trigger = isValidElement<HTMLAttributes<HTMLElement>>(children) ? (
    cloneElement(children, {
      'aria-describedby': open && !disabled ? tooltipId : children.props['aria-describedby'],
    })
  ) : (
    <span
      tabIndex={0}
      aria-describedby={open && !disabled ? tooltipId : undefined}
      className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus rounded-sm"
    >
      {children}
    </span>
  )

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {trigger}
      {open && !disabled && (
        <span
          id={tooltipId}
          role="tooltip"
          className={cn(
            'pointer-events-none absolute z-50 w-max max-w-64',
            'border border-border-default bg-bg-surface-elevated/90 backdrop-blur-md text-text-primary font-medium shadow-md',
            'transition-all duration-150 ease-linear-ui',
            PLACEMENT_CLASSES[placement],
            SIZE_CLASSES[size],
            className,
          )}
        >
          {content}
        </span>
      )}
    </span>
  )
}
