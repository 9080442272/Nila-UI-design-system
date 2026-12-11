import {
  useEffect,
  useId,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/cn'
import { CloseIcon } from './_icons'

export type ModalSize = 'sm' | 'md' | 'lg'

export interface ModalProps {
  open: boolean
  onClose: () => void
  size?: ModalSize
  title?: ReactNode
  description?: ReactNode
  footer?: ReactNode
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
  showCloseButton?: boolean
  className?: string
  children?: ReactNode
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

/**
 * Glassmorphic Modal Dialog with backdrop-blur, hairline border, top highlight, focus trap, and Escape handling.
 */
export function Modal({
  open,
  onClose,
  size = 'md',
  title,
  description,
  footer,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  className,
  children,
}: ModalProps) {
  const titleId = useId()
  const descriptionId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.requestAnimationFrame(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      if (focusable.length > 0) {
        focusable[0].focus()
      } else {
        dialog.focus()
      }
    })

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.body.style.overflow = originalOverflow
      previousFocusRef.current?.focus?.()
    }
  }, [open])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && closeOnEscape) {
      event.stopPropagation()
      onClose()
      return
    }

    if (event.key === 'Tab') {
      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  if (!open || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onKeyDown={handleKeyDown}
    >
      {/* Glassmorphic Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => {
          if (closeOnOverlayClick) onClose()
        }}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-150 ease-linear-ui"
      />

      {/* Glassmorphic Dialog Surface */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(
          'relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-xl',
          'border border-border-default bg-bg-surface-elevated/90 backdrop-blur-xl',
          'shadow-xl transition-all duration-150 ease-linear-ui',
          'focus:outline-none',
          SIZE_CLASSES[size],
          className,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-glow-brand"
        />

        {(title || description || showCloseButton) && (
          <ModalHeader className="relative flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-1">
              {title && (
                <h2 id={titleId} className="text-h4 text-text-primary">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descriptionId} className="text-small text-text-secondary">
                  {description}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className={cn(
                  '-mr-1 -mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md',
                  'text-text-muted transition-colors duration-150 ease-linear-ui',
                  'hover:bg-bg-muted hover:text-text-primary',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
                )}
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            )}
          </ModalHeader>
        )}

        {children && <ModalBody className="relative">{children}</ModalBody>}

        {footer && <ModalFooter className="relative">{footer}</ModalFooter>}
      </div>
    </div>,
    document.body,
  )
}

export function ModalHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('border-b border-border-subtle px-6 py-4', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function ModalBody({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex-1 overflow-y-auto px-6 py-5 text-body text-text-secondary', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function ModalFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle bg-bg-subtle/70 px-6 py-4',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
