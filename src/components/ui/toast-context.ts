import { createContext, useContext } from 'react'

export type ToastVariant = 'info' | 'success' | 'warning' | 'error' | 'neutral'
export type ToastSize = 'sm' | 'md' | 'lg'
export type ToastPosition =
  | 'top-right'
  | 'top-left'
  | 'top-center'
  | 'bottom-right'
  | 'bottom-left'
  | 'bottom-center'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastOptions {
  id?: string
  title: string
  description?: string
  variant?: ToastVariant
  size?: ToastSize
  duration?: number
  dismissible?: boolean
  action?: ToastAction
}

export interface ToastItem extends Required<Pick<ToastOptions, 'id' | 'title' | 'variant' | 'size' | 'duration' | 'dismissible'>> {
  description?: string
  action?: ToastAction
}

export interface ToastContextValue {
  toast: (options: ToastOptions) => string
  dismiss: (id: string) => void
  dismissAll: () => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return ctx
}
