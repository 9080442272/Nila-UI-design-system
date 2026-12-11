import { Fragment, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { ChevronRightIcon } from './_icons'

export type BreadcrumbsSize = 'sm' | 'md' | 'lg'

export interface BreadcrumbItemData {
  label: string
  href?: string
  onClick?: () => void
  icon?: ReactNode
  current?: boolean
}

export interface BreadcrumbsProps {
  items: BreadcrumbItemData[]
  separator?: ReactNode
  size?: BreadcrumbsSize
  maxItems?: number
  className?: string
}

const SIZE_CLASSES: Record<BreadcrumbsSize, string> = {
  sm: 'text-[12px] leading-4 gap-1.5',
  md: 'text-small gap-2',
  lg: 'text-body gap-2.5',
}

/**
 * Semantic Breadcrumbs navigation with `aria-label="Breadcrumb"`, `aria-current="page"`, and optional truncation.
 */
export function Breadcrumbs({
  items,
  separator,
  size = 'md',
  maxItems,
  className,
}: BreadcrumbsProps) {
  const displayedItems: Array<BreadcrumbItemData | { ellipsis: true }> =
    maxItems && maxItems >= 2 && items.length > maxItems
      ? [items[0], { ellipsis: true }, ...items.slice(-(maxItems - 1))]
      : items

  const sepNode = separator ?? <ChevronRightIcon className="h-3.5 w-3.5 text-text-muted" />

  return (
    <nav aria-label="Breadcrumb" className={cn('w-full', className)}>
      <ol className={cn('flex flex-wrap items-center text-text-secondary', SIZE_CLASSES[size])}>
        {displayedItems.map((entry, idx) => {
          const isLast = idx === displayedItems.length - 1

          return (
            <Fragment key={'ellipsis' in entry ? 'ellipsis' : `${entry.label}-${idx}`}>
              {idx > 0 && (
                <li aria-hidden="true" className="inline-flex shrink-0 items-center select-none">
                  {sepNode}
                </li>
              )}

              <li className="inline-flex items-center">
                {'ellipsis' in entry ? (
                  <span className="px-1 text-text-muted" aria-hidden="true">
                    ...
                  </span>
                ) : (
                  <BreadcrumbEntry item={entry} isCurrent={entry.current ?? isLast} />
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

function BreadcrumbEntry({
  item,
  isCurrent,
}: {
  item: BreadcrumbItemData
  isCurrent: boolean
}) {
  const content = (
    <span className="inline-flex items-center gap-1.5">
      {item.icon && (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {item.icon}
        </span>
      )}
      <span>{item.label}</span>
    </span>
  )

  if (isCurrent) {
    return (
      <span aria-current="page" className="font-semibold text-text-primary">
        {content}
      </span>
    )
  }

  if (item.href) {
    return (
      <a
        href={item.href}
        onClick={item.onClick}
        className={cn(
          'rounded-sm text-text-secondary transition-colors hover:text-brand-text',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
        )}
      >
        {content}
      </a>
    )
  }

  if (item.onClick) {
    return (
      <button
        type="button"
        onClick={item.onClick}
        className={cn(
          'rounded-sm text-text-secondary transition-colors hover:text-brand-text',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
        )}
      >
        {content}
      </button>
    )
  }

  return <span className="text-text-secondary">{content}</span>
}
