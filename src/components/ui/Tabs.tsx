import {
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'

export type TabsVariant = 'underline' | 'pills' | 'enclosed'
export type TabsSize = 'sm' | 'md' | 'lg'
export type TabsOrientation = 'horizontal' | 'vertical'

interface TabsContextValue {
  baseId: string
  activeValue: string
  setActiveValue: (value: string) => void
  variant: TabsVariant
  size: TabsSize
  orientation: TabsOrientation
}

const TabsContext = createContext<TabsContextValue | null>(null)

export interface TabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  variant?: TabsVariant
  size?: TabsSize
  orientation?: TabsOrientation
  className?: string
  children: ReactNode
}

/**
 * Accessible Tabs container implementing the WAI-ARIA Tabs pattern with roving tabindex and arrow navigation.
 */
export function Tabs({
  value,
  defaultValue = '',
  onValueChange,
  variant = 'underline',
  size = 'md',
  orientation = 'horizontal',
  className,
  children,
}: TabsProps) {
  const baseId = useId()
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue)
  const activeValue = isControlled ? value : internalValue

  const setActiveValue = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue)
    }
    onValueChange?.(nextValue)
  }

  return (
    <TabsContext.Provider
      value={{
        baseId,
        activeValue,
        setActiveValue,
        variant,
        size,
        orientation,
      }}
    >
      <div
        className={cn(
          'flex',
          orientation === 'vertical' ? 'flex-col gap-4 md:flex-row' : 'flex-col gap-4',
          className,
        )}
      >
        {children}
      </div>
    </TabsContext.Provider>
  )
}

export interface TabsListProps {
  'aria-label'?: string
  className?: string
  children: ReactNode
}

const LIST_VARIANT_CLASSES: Record<TabsVariant, string> = {
  underline: 'border-b border-border-subtle gap-1',
  pills: 'bg-bg-muted p-1 rounded-lg gap-1 w-fit',
  enclosed: 'border-b border-border-subtle gap-1',
}

export function TabsList({ 'aria-label': ariaLabel, className, children }: TabsListProps) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsList must be used within Tabs')

  const listRef = useRef<HTMLDivElement>(null)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const list = listRef.current
    if (!list) return
    const tabs = Array.from(
      list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'),
    )
    if (tabs.length === 0) return

    const currentIndex = tabs.findIndex((tab) => tab === document.activeElement)
    const isHorizontal = ctx.orientation === 'horizontal'

    let nextIndex = -1
    if ((isHorizontal && event.key === 'ArrowRight') || (!isHorizontal && event.key === 'ArrowDown')) {
      nextIndex = (currentIndex + 1) % tabs.length
    } else if ((isHorizontal && event.key === 'ArrowLeft') || (!isHorizontal && event.key === 'ArrowUp')) {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1
    }

    if (nextIndex >= 0) {
      event.preventDefault()
      const nextTab = tabs[nextIndex]
      nextTab.focus()
      const nextValue = nextTab.dataset.tabValue
      if (nextValue !== undefined) {
        ctx.setActiveValue(nextValue)
      }
    }
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      aria-orientation={ctx.orientation}
      onKeyDown={handleKeyDown}
      className={cn(
        'flex',
        ctx.orientation === 'vertical'
          ? 'flex-row overflow-x-auto md:flex-col md:border-b-0 md:border-r md:border-border-subtle md:pr-2'
          : 'flex-row flex-wrap items-center',
        LIST_VARIANT_CLASSES[ctx.variant],
        className,
      )}
    >
      {children}
    </div>
  )
}

export interface TabsTriggerProps {
  value: string
  disabled?: boolean
  icon?: ReactNode
  className?: string
  children: ReactNode
}

const TRIGGER_SIZE_CLASSES: Record<TabsSize, string> = {
  sm: 'px-3 py-1.5 text-small',
  md: 'px-4 py-2 text-small',
  lg: 'px-5 py-2.5 text-body',
}

export function TabsTrigger({
  value,
  disabled = false,
  icon,
  className,
  children,
}: TabsTriggerProps) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsTrigger must be used within Tabs')

  const isSelected = ctx.activeValue === value
  const tabId = `${ctx.baseId}-tab-${value}`
  const panelId = `${ctx.baseId}-panel-${value}`

  const variantClasses = (() => {
    if (ctx.variant === 'pills') {
      return cn(
        'rounded-md',
        isSelected
          ? 'bg-bg-surface text-text-primary shadow-xs'
          : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface/60',
      )
    }
    if (ctx.variant === 'enclosed') {
      return cn(
        '-mb-px rounded-t-md border',
        isSelected
          ? 'border-border-subtle border-b-bg-surface bg-bg-surface text-brand-text'
          : 'border-transparent text-text-secondary hover:text-text-primary hover:bg-bg-subtle',
      )
    }
    // underline
    return cn(
      '-mb-px border-b-2 rounded-t-sm',
      isSelected
        ? 'border-brand text-brand-text'
        : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border-default',
    )
  })()

  return (
    <button
      id={tabId}
      type="button"
      role="tab"
      data-tab-value={value}
      aria-selected={isSelected}
      aria-controls={panelId}
      tabIndex={isSelected ? 0 : -1}
      disabled={disabled}
      onClick={() => {
        if (!disabled) ctx.setActiveValue(value)
      }}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-150',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
        'disabled:cursor-not-allowed disabled:opacity-45',
        TRIGGER_SIZE_CLASSES[ctx.size],
        variantClasses,
        className,
      )}
    >
      {icon && (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </button>
  )
}

export interface TabsContentProps {
  value: string
  className?: string
  children: ReactNode
}

export function TabsContent({ value, className, children }: TabsContentProps) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsContent must be used within Tabs')

  const isSelected = ctx.activeValue === value
  const tabId = `${ctx.baseId}-tab-${value}`
  const panelId = `${ctx.baseId}-panel-${value}`

  if (!isSelected) return null

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      className={cn(
        'flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus rounded-md',
        className,
      )}
    >
      {children}
    </div>
  )
}
