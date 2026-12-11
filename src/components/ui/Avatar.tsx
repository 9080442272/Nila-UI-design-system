import { Children, useState, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { UserIcon } from './_icons'

export type AvatarSize = 'sm' | 'md' | 'lg'
export type AvatarShape = 'circle' | 'rounded'
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away'
export type AvatarVariant = 'primary' | 'neutral'

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  name?: string
  size?: AvatarSize
  shape?: AvatarShape
  variant?: AvatarVariant
  status?: AvatarStatus
}

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: 'h-8 w-8 text-[12px] font-semibold',
  md: 'h-10 w-10 text-small font-semibold',
  lg: 'h-12 w-12 text-body font-semibold',
}

const ICON_SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const STATUS_SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: 'h-2 w-2 border',
  md: 'h-2.5 w-2.5 border-2',
  lg: 'h-3 w-3 border-2',
}

const STATUS_COLOR_CLASSES: Record<AvatarStatus, string> = {
  online: 'bg-success',
  offline: 'bg-neutral-400',
  busy: 'bg-error',
  away: 'bg-warning',
}

const STATUS_LABELS: Record<AvatarStatus, string> = {
  online: 'Online',
  offline: 'Offline',
  busy: 'Busy',
  away: 'Away',
}

function getInitials(name?: string): string {
  if (!name) return ''
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase()
}

/**
 * Accessible Avatar component with image fallback to initials or silhouette icon, plus status indicator.
 */
export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  variant = 'primary',
  status,
  className,
  ...props
}: AvatarProps) {
  const [imgError, setImgError] = useState(false)
  const initials = getInitials(name)
  const showImage = Boolean(src && !imgError)
  const accessibleLabel = alt ?? name ?? 'User avatar'

  return (
    <div
      className={cn('relative inline-flex shrink-0', className)}
      {...props}
    >
      <div
        role={showImage ? undefined : 'img'}
        aria-label={showImage ? undefined : accessibleLabel}
        className={cn(
          'flex items-center justify-center overflow-hidden border border-border-subtle select-none',
          shape === 'circle' ? 'rounded-full' : 'rounded-md',
          variant === 'primary'
            ? 'bg-brand-subtle text-brand-text'
            : 'bg-bg-muted text-text-secondary',
          SIZE_CLASSES[size],
        )}
      >
        {showImage ? (
          <img
            src={src}
            alt={accessibleLabel}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : initials ? (
          <span aria-hidden="true">{initials}</span>
        ) : (
          <UserIcon className={ICON_SIZE_CLASSES[size]} />
        )}
      </div>

      {status && (
        <span
          role="status"
          aria-label={STATUS_LABELS[status]}
          title={STATUS_LABELS[status]}
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-bg-canvas',
            STATUS_SIZE_CLASSES[size],
            STATUS_COLOR_CLASSES[status],
          )}
        />
      )}
    </div>
  )
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  max?: number
  size?: AvatarSize
  children: ReactNode
}

export function AvatarGroup({
  max,
  size = 'md',
  className,
  children,
  ...props
}: AvatarGroupProps) {
  const items = Children.toArray(children)
  const visible = max !== undefined && items.length > max ? items.slice(0, max) : items
  const overflow = max !== undefined && items.length > max ? items.length - max : 0

  return (
    <div className={cn('flex items-center -space-x-2', className)} {...props}>
      {visible.map((child, idx) => (
        <div key={idx} className="rounded-full ring-2 ring-bg-canvas">
          {child}
        </div>
      ))}
      {overflow > 0 && (
        <div
          aria-label={`${overflow} more users`}
          className={cn(
            'flex items-center justify-center rounded-full border border-border-subtle bg-bg-muted text-text-secondary ring-2 ring-bg-canvas',
            SIZE_CLASSES[size],
          )}
        >
          +{overflow}
        </div>
      )}
    </div>
  )
}
