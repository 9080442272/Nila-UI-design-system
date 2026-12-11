import {
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
} from 'react'
import { cn } from '@/lib/cn'

export type SpotlightCardVariant = 'default' | 'featured'
export type SpotlightCardSize = 'sm' | 'md' | 'lg'

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SpotlightCardVariant
  size?: SpotlightCardSize
  spotlightColor?: string
  borderSpotlightColor?: string
  interactive?: boolean
  contentClassName?: string
}

const SIZE_CLASSES: Record<SpotlightCardSize, string> = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

/**
 * High-craft SpotlightCard tracking cursor coordinates to illuminate its 1px translucent border
 * and noise-textured surface, with optional animated conic-gradient border for featured items.
 */
export function SpotlightCard({
  variant = 'default',
  size = 'md',
  spotlightColor = 'var(--ds-spotlight-surface)',
  borderSpotlightColor = 'var(--ds-spotlight-border)',
  interactive = false,
  className,
  contentClassName,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  children,
  style,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (rect) {
      setCoords({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      })
    }
    onMouseMove?.(event)
  }

  const spotlightVars = {
    '--spotlight-x': `${coords.x}px`,
    '--spotlight-y': `${coords.y}px`,
    ...style,
  } as CSSProperties

  return (
    <div
      ref={cardRef}
      style={spotlightVars}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
        setHovered(true)
        onMouseEnter?.(e)
      }}
      onMouseLeave={(e) => {
        setHovered(false)
        onMouseLeave?.(e)
      }}
      className={cn(
        'group relative overflow-hidden rounded-xl p-px',
        'bg-border-subtle transition-all duration-150 ease-out-expo',
        interactive && 'cursor-pointer active:scale-[0.98]',
        className,
      )}
      {...props}
    >
      {/* Featured animated conic-gradient border layer */}
      {variant === 'featured' && (
        <div
          aria-hidden="true"
          className="conic-border-animated pointer-events-none absolute inset-0 opacity-85"
        />
      )}

      {/* Cursor-tracked 1px border spotlight */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(240px circle at var(--spotlight-x) var(--spotlight-y), ${borderSpotlightColor}, transparent 75%)`,
        }}
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-150 ease-out-expo',
          hovered ? 'opacity-100' : 'opacity-0',
        )}
      />

      {/* Inner obsidian surface with SVG grain noise & top highlight */}
      <div
        className={cn(
          'relative z-10 h-full w-full overflow-hidden rounded-[11px]',
          'bg-bg-surface bg-noise shadow-highlight-subtle',
          SIZE_CLASSES[size],
          contentClassName,
        )}
      >
        {/* Cursor-tracked surface spotlight */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(320px circle at var(--spotlight-x) var(--spotlight-y), ${spotlightColor}, transparent 80%)`,
          }}
          className={cn(
            'pointer-events-none absolute inset-0 transition-opacity duration-150 ease-out-expo',
            hovered ? 'opacity-100' : 'opacity-0',
          )}
        />

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  )
}
