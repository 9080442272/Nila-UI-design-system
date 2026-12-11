import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/cn'
import { Kbd } from './Kbd'

export type CommandMenuSize = 'sm' | 'md' | 'lg'

export interface CommandItem {
  id: string
  label: string
  description?: string
  group?: string
  icon?: ReactNode
  shortcut?: string[]
  keywords?: string[]
  disabled?: boolean
  onSelect: () => void
}

export interface CommandMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: CommandItem[]
  placeholder?: string
  emptyMessage?: string
  size?: CommandMenuSize
  enableShortcut?: boolean
  className?: string
}

const SIZE_CLASSES: Record<CommandMenuSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-2xl',
}

function CommandSearchGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden="true"
      className="h-4 w-4 text-text-muted"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Linear-inspired `Cmd+K` / `Ctrl+K` Command Palette with glassmorphism, live search filtering,
 * grouped items, keyboard shortcut badges, and full arrow-key navigation.
 */
export function CommandMenu({
  open,
  onOpenChange,
  items,
  placeholder = 'Type a command or search...',
  emptyMessage = 'No matching commands found.',
  size = 'md',
  enableShortcut = true,
  className,
}: CommandMenuProps) {
  const inputId = useId()
  const listboxId = useId()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const inputRef = useRef<HTMLInputElement>(null)
  const listboxRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  // Global Cmd+K / Ctrl+K toggle
  useEffect(() => {
    if (!enableShortcut) return
    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [enableShortcut, open, onOpenChange])

  // Focus input + scroll lock + restore focus on close
  useEffect(() => {
    if (!open) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setQuery('')
    setActiveIndex(0)

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus()
    })

    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = originalOverflow
      previousFocusRef.current?.focus?.()
    }
  }, [open])

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    const matches = items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.group?.toLowerCase().includes(q) ||
        item.keywords?.some((kw) => kw.toLowerCase().includes(q)),
    )
    return matches.sort((a, b) => {
      const aLabel = a.label.toLowerCase()
      const bLabel = b.label.toLowerCase()
      const aStarts = aLabel.startsWith(q) ? 0 : aLabel.includes(q) ? 1 : 2
      const bStarts = bLabel.startsWith(q) ? 0 : bLabel.includes(q) ? 1 : 2
      return aStarts - bStarts
    })
  }, [items, query])

  // Keep keyboard-selected option scrolled into view
  useEffect(() => {
    if (!open || activeIndex < 0) return
    const activeItem = filteredItems[activeIndex]
    if (!activeItem) return
    const el = listboxRef.current?.querySelector<HTMLElement>(
      `[id="${listboxId}-item-${activeItem.id}"]`,
    )
    el?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, filteredItems, listboxId, open])

  const groupedSections = useMemo(() => {
    const groups = new Map<string, Array<{ item: CommandItem; flatIndex: number }>>()
    filteredItems.forEach((item, flatIndex) => {
      const groupName = item.group ?? 'Actions'
      const list = groups.get(groupName) ?? []
      list.push({ item, flatIndex })
      groups.set(groupName, list)
    })
    return Array.from(groups.entries())
  }, [filteredItems])

  const findNextEnabled = (start: number, step: 1 | -1) => {
    if (filteredItems.length === 0) return -1
    let idx = start
    for (let i = 0; i < filteredItems.length; i += 1) {
      idx = (idx + step + filteredItems.length) % filteredItems.length
      if (!filteredItems[idx].disabled) return idx
    }
    return -1
  }

  const executeItem = (item: CommandItem) => {
    if (item.disabled) return
    onOpenChange(false)
    item.onSelect()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'Escape': {
        event.preventDefault()
        event.stopPropagation()
        onOpenChange(false)
        break
      }
      case 'ArrowDown': {
        event.preventDefault()
        setActiveIndex((prev) => findNextEnabled(prev < 0 ? -1 : prev, 1))
        break
      }
      case 'ArrowUp': {
        event.preventDefault()
        setActiveIndex((prev) => findNextEnabled(prev < 0 ? 0 : prev, -1))
        break
      }
      case 'Home': {
        event.preventDefault()
        setActiveIndex(filteredItems.findIndex((item) => !item.disabled))
        break
      }
      case 'End': {
        event.preventDefault()
        for (let i = filteredItems.length - 1; i >= 0; i -= 1) {
          if (!filteredItems[i].disabled) {
            setActiveIndex(i)
            break
          }
        }
        break
      }
      case 'Enter': {
        const selected = filteredItems[activeIndex]
        if (selected && !selected.disabled) {
          event.preventDefault()
          executeItem(selected)
        }
        break
      }
    }
  }

  if (!open || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
      onKeyDown={handleKeyDown}
    >
      {/* Glassmorphic Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-150 ease-linear-ui"
      />

      {/* Command Palette Surface */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className={cn(
          'relative z-10 w-full overflow-hidden rounded-xl',
          'border border-border-default bg-bg-surface-elevated/90 bg-noise backdrop-blur-xl',
          'shadow-xl transition-all duration-150 ease-out-expo',
          SIZE_CLASSES[size],
          className,
        )}
      >
        {/* Subtle top radial accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-glow-brand"
        />

        {/* Search Input Row */}
        <div className="relative flex items-center gap-3 border-b border-border-subtle px-4 py-3.5">
          <CommandSearchGlyph />
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={
              activeIndex >= 0 && filteredItems[activeIndex]
                ? `${listboxId}-item-${filteredItems[activeIndex].id}`
                : undefined
            }
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder={placeholder}
            className="min-w-0 flex-1 bg-transparent text-body text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          <Kbd size="sm" variant="subtle">
            ESC
          </Kbd>
        </div>

        {/* Results List */}
        <div
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          aria-label="Commands"
          className="relative max-h-80 overflow-y-auto p-2"
        >
          {filteredItems.length === 0 ? (
            <div className="px-4 py-10 text-center text-small text-text-muted">
              {emptyMessage}
            </div>
          ) : (
            groupedSections.map(([groupName, entries]) => (
              <div key={groupName} className="mb-2 last:mb-0">
                <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  {groupName}
                </div>
                <div className="space-y-0.5">
                  {entries.map(({ item, flatIndex }) => {
                    const isActive = flatIndex === activeIndex
                    return (
                      <button
                        key={item.id}
                        id={`${listboxId}-item-${item.id}`}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        disabled={item.disabled}
                        onMouseEnter={() => {
                          if (!item.disabled) setActiveIndex(flatIndex)
                        }}
                        onClick={() => executeItem(item)}
                        className={cn(
                          'flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left',
                          'transition-all duration-150 ease-linear-ui',
                          'focus:outline-none disabled:cursor-not-allowed disabled:opacity-45',
                          isActive
                            ? 'bg-bg-muted text-text-primary shadow-highlight-subtle border border-border-subtle'
                            : 'border border-transparent text-text-secondary hover:text-text-primary',
                        )}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          {item.icon && (
                            <span
                              aria-hidden="true"
                              className={cn(
                                'inline-flex h-5 w-5 shrink-0 items-center justify-center',
                                isActive ? 'text-brand-text' : 'text-text-muted',
                              )}
                            >
                              {item.icon}
                            </span>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-small font-medium text-text-primary">
                              {item.label}
                            </div>
                            {item.description && (
                              <div className="truncate text-[12px] text-text-muted">
                                {item.description}
                              </div>
                            )}
                          </div>
                        </div>

                        {item.shortcut && item.shortcut.length > 0 && (
                          <Kbd
                            size="sm"
                            variant={isActive ? 'brand' : 'subtle'}
                            keys={item.shortcut}
                            className="shrink-0"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-border-subtle bg-bg-subtle/70 px-4 py-2 text-[11px] text-text-muted">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Kbd size="sm" variant="subtle">
                ↑
              </Kbd>
              <Kbd size="sm" variant="subtle">
                ↓
              </Kbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Kbd size="sm" variant="subtle">
                ↵
              </Kbd>
              <span>Select</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <Kbd size="sm" variant="subtle" keys={['⌘', 'K']} />
            <span>Toggle</span>
          </span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
