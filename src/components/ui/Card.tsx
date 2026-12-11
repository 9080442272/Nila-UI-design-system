import { createContext, useContext, type HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'interactive'
export type CardSize = 'sm' | 'md' | 'lg'

const CardSizeContext = createContext<CardSize>('md')

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  size?: CardSize
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: 'bg-bg-surface border border-border-subtle shadow-highlight-subtle',
  elevated: 'bg-bg-surface-elevated border border-border-default shadow-sm',
  outlined: 'bg-transparent border border-border-default shadow-none',
  interactive:
    'bg-bg-surface border border-border-subtle shadow-highlight-subtle transition-all duration-150 ease-linear-ui hover:bg-bg-surface-elevated hover:border-border-default focus-within:ring-2 focus-within:ring-ring-focus',
}

const HEADER_PADDING: Record<CardSize, string> = {
  sm: 'px-4 py-3',
  md: 'px-6 py-4',
  lg: 'px-8 py-5',
}

const BODY_PADDING: Record<CardSize, string> = {
  sm: 'px-4 py-3',
  md: 'px-6 py-5',
  lg: 'px-8 py-6',
}

const FOOTER_PADDING: Record<CardSize, string> = {
  sm: 'px-4 py-3',
  md: 'px-6 py-4',
  lg: 'px-8 py-5',
}

/**
 * Composable Card container with header, body, and footer sections.
 */
export function Card({
  variant = 'default',
  size = 'md',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <CardSizeContext.Provider value={size}>
      <div
        className={cn('overflow-hidden rounded-lg text-text-primary', VARIANT_CLASSES[variant], className)}
        {...props}
      >
        {children}
      </div>
    </CardSizeContext.Provider>
  )
}

export function CardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const size = useContext(CardSizeContext)
  return (
    <div
      className={cn('border-b border-border-subtle flex flex-col gap-1', HEADER_PADDING[size], className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('text-h4 text-text-primary', className)} {...props}>
      {children}
    </h3>
  )
}

export function CardDescription({ className, children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-small text-text-secondary', className)} {...props}>
      {children}
    </p>
  )
}

export function CardBody({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const size = useContext(CardSizeContext)
  return (
    <div className={cn('text-body text-text-secondary', BODY_PADDING[size], className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const size = useContext(CardSizeContext)
  return (
    <div
      className={cn(
        'border-t border-border-subtle bg-bg-subtle flex flex-wrap items-center justify-between gap-3',
        FOOTER_PADDING[size],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
