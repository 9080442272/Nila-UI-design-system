import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type KbdSize = 'sm' | 'md' | 'lg'
export type KbdVariant = 'default' | 'subtle' | 'brand'

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  size?: KbdSize
  variant?: KbdVariant
  keys?: string[]
}

const SIZE_CLASSES: Record<KbdSize, string> = {
  sm: 'min-w-4.5 h-4.5 px-1 text-[10px] leading-none rounded-[4px]',
  md: 'min-w-5.5 h-5.5 px-1.5 text-[11px] leading-none rounded-sm',
  lg: 'min-w-6.5 h-6.5 px-2 text-[12px] leading-none rounded-sm',
}

const VARIANT_CLASSES: Record<KbdVariant, string> = {
  default:
    'bg-bg-surface-elevated text-text-secondary border-border-default shadow-xs',
  subtle:
    'bg-bg-muted/80 text-text-muted border-border-subtle shadow-highlight-subtle',
  brand:
    'bg-brand-subtle text-brand-text border-primary-500/30 shadow-highlight-subtle',
}

/**
 * Technical monospace keyboard shortcut badge with hairline border and inner top-edge highlight.
 */
export function Kbd({
  size = 'md',
  variant = 'default',
  keys,
  className,
  children,
  ...props
}: KbdProps) {
  if (keys && keys.length > 0) {
    return (
      <span className={cn('inline-flex items-center gap-1', className)} {...props}>
        {keys.map((keyLabel, idx) => (
          <kbd
            key={`${keyLabel}-${idx}`}
            className={cn(
              'inline-flex items-center justify-center border font-mono font-medium select-none tracking-tight',
              'transition-colors duration-150 ease-linear-ui',
              SIZE_CLASSES[size],
              VARIANT_CLASSES[variant],
            )}
          >
            {keyLabel}
          </kbd>
        ))}
      </span>
    )
  }

  return (
    <kbd
      className={cn(
        'inline-flex items-center justify-center border font-mono font-medium select-none tracking-tight',
        'transition-colors duration-150 ease-linear-ui',
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </kbd>
  )
}
