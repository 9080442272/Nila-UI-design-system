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
import { ChevronDownIcon } from './_icons'

export type AccordionType = 'single' | 'multiple'
export type AccordionVariant = 'default' | 'bordered' | 'separated'
export type AccordionSize = 'sm' | 'md' | 'lg'

interface AccordionContextValue {
  baseId: string
  openItems: string[]
  toggleItem: (value: string) => void
  variant: AccordionVariant
  size: AccordionSize
}

const AccordionContext = createContext<AccordionContextValue | null>(null)
const AccordionItemContext = createContext<{ value: string; disabled: boolean } | null>(null)

export interface AccordionProps {
  type?: AccordionType
  collapsible?: boolean
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: string[]) => void
  variant?: AccordionVariant
  size?: AccordionSize
  className?: string
  children: ReactNode
}

function normalizeValue(val?: string | string[]): string[] {
  if (val === undefined) return []
  return Array.isArray(val) ? val : val ? [val] : []
}

/**
 * Accessible Accordion supporting single/multiple expansion, variants, sizes, and keyboard navigation.
 */
export function Accordion({
  type = 'single',
  collapsible = true,
  value,
  defaultValue,
  onValueChange,
  variant = 'bordered',
  size = 'md',
  className,
  children,
}: AccordionProps) {
  const baseId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const isControlled = value !== undefined
  const [internalOpen, setInternalOpen] = useState<string[]>(() => normalizeValue(defaultValue))
  const openItems = isControlled ? normalizeValue(value) : internalOpen

  const toggleItem = (itemValue: string) => {
    const isCurrentlyOpen = openItems.includes(itemValue)
    let next: string[]

    if (type === 'single') {
      if (isCurrentlyOpen) {
        next = collapsible ? [] : openItems
      } else {
        next = [itemValue]
      }
    } else {
      next = isCurrentlyOpen
        ? openItems.filter((item) => item !== itemValue)
        : [...openItems, itemValue]
    }

    if (!isControlled) {
      setInternalOpen(next)
    }
    onValueChange?.(next)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const root = rootRef.current
    if (!root) return
    const target = event.target as HTMLElement
    if (!target.hasAttribute('data-accordion-trigger')) return

    const triggers = Array.from(
      root.querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]:not([disabled])'),
    )
    const idx = triggers.indexOf(target as HTMLButtonElement)
    if (idx < 0 || triggers.length === 0) return

    let nextIdx = -1
    if (event.key === 'ArrowDown') nextIdx = (idx + 1) % triggers.length
    else if (event.key === 'ArrowUp') nextIdx = (idx - 1 + triggers.length) % triggers.length
    else if (event.key === 'Home') nextIdx = 0
    else if (event.key === 'End') nextIdx = triggers.length - 1

    if (nextIdx >= 0) {
      event.preventDefault()
      triggers[nextIdx].focus()
    }
  }

  return (
    <AccordionContext.Provider value={{ baseId, openItems, toggleItem, variant, size }}>
      <div
        ref={rootRef}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex flex-col',
          variant === 'bordered' && 'divide-y divide-border-subtle rounded-lg border border-border-subtle bg-bg-surface shadow-xs overflow-hidden',
          variant === 'default' && 'divide-y divide-border-subtle',
          variant === 'separated' && 'gap-3',
          className,
        )}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  )
}

export interface AccordionItemProps {
  value: string
  disabled?: boolean
  className?: string
  children: ReactNode
}

export function AccordionItem({
  value,
  disabled = false,
  className,
  children,
}: AccordionItemProps) {
  const ctx = useContext(AccordionContext)
  if (!ctx) throw new Error('AccordionItem must be used within Accordion')

  return (
    <AccordionItemContext.Provider value={{ value, disabled }}>
      <div
        className={cn(
          ctx.variant === 'separated' &&
            'rounded-lg border border-border-subtle bg-bg-surface shadow-xs overflow-hidden',
          className,
        )}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  )
}

const TRIGGER_SIZE_CLASSES: Record<AccordionSize, string> = {
  sm: 'px-4 py-3 text-small',
  md: 'px-5 py-4 text-body',
  lg: 'px-6 py-5 text-h4',
}

const CONTENT_SIZE_CLASSES: Record<AccordionSize, string> = {
  sm: 'px-4 pb-3 text-small',
  md: 'px-5 pb-4 text-small',
  lg: 'px-6 pb-5 text-body',
}

export interface AccordionTriggerProps {
  className?: string
  children: ReactNode
}

export function AccordionTrigger({ className, children }: AccordionTriggerProps) {
  const accordion = useContext(AccordionContext)
  const item = useContext(AccordionItemContext)
  if (!accordion || !item) {
    throw new Error('AccordionTrigger must be used inside AccordionItem')
  }

  const isOpen = accordion.openItems.includes(item.value)
  const triggerId = `${accordion.baseId}-trigger-${item.value}`
  const panelId = `${accordion.baseId}-panel-${item.value}`

  return (
    <button
      id={triggerId}
      type="button"
      data-accordion-trigger=""
      disabled={item.disabled}
      aria-expanded={isOpen}
      aria-controls={panelId}
      onClick={() => accordion.toggleItem(item.value)}
      className={cn(
        'flex w-full items-center justify-between gap-4 text-left font-medium text-text-primary transition-colors',
        'hover:bg-bg-subtle',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring-focus',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent',
        TRIGGER_SIZE_CLASSES[accordion.size],
        className,
      )}
    >
      <span className="min-w-0 flex-1">{children}</span>
      <ChevronDownIcon
        className={cn(
          'h-4 w-4 shrink-0 text-text-muted transition-transform duration-150',
          isOpen && 'rotate-180',
        )}
      />
    </button>
  )
}

export interface AccordionContentProps {
  className?: string
  children: ReactNode
}

export function AccordionContent({ className, children }: AccordionContentProps) {
  const accordion = useContext(AccordionContext)
  const item = useContext(AccordionItemContext)
  if (!accordion || !item) {
    throw new Error('AccordionContent must be used inside AccordionItem')
  }

  const isOpen = accordion.openItems.includes(item.value)
  const triggerId = `${accordion.baseId}-trigger-${item.value}`
  const panelId = `${accordion.baseId}-panel-${item.value}`

  if (!isOpen) return null

  return (
    <div
      id={panelId}
      role="region"
      aria-labelledby={triggerId}
      className={cn('text-text-secondary', CONTENT_SIZE_CLASSES[accordion.size], className)}
    >
      {children}
    </div>
  )
}
