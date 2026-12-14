import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'
import { Kbd } from './Kbd'
import { CheckIcon, ChevronDownIcon, SpinnerIcon } from './_icons'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'beam'
  | 'glass'

export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonStatus = 'idle' | 'loading' | 'success'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  status?: ButtonStatus
  isLoading?: boolean
  loadingText?: string
  successText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  shortcut?: string | string[]
  fullWidth?: boolean
}

const VARIANT_CLASSES: Record<Exclude<ButtonVariant, 'beam'>, string> = {
  primary:
    'bg-brand text-brand-foreground border border-white/15 shadow-highlight hover:bg-brand-hover active:bg-brand-active',
  secondary:
    'bg-bg-muted text-text-primary border border-border-subtle shadow-highlight-subtle hover:bg-neutral-700/60 light:hover:bg-neutral-200 hover:border-border-default',
  outline:
    'bg-bg-surface text-text-primary border border-border-default shadow-highlight-subtle hover:bg-bg-muted hover:border-border-strong',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:bg-bg-muted hover:text-text-primary',
  danger:
    'bg-error text-error-foreground border border-white/15 shadow-highlight hover:bg-error-hover active:opacity-95',
  glass:
    'bg-white/[0.04] light:bg-neutral-900/[0.04] backdrop-blur-md text-text-primary border border-white/10 light:border-neutral-900/12 shadow-highlight-subtle hover:bg-white/[0.08] light:hover:bg-neutral-900/[0.08] hover:border-white/20 light:hover:border-neutral-900/20',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 gap-1.5 text-small rounded-sm',
  md: 'h-9 px-3.5 gap-2 text-small rounded-md',
  lg: 'h-11 px-5 gap-2.5 text-body rounded-md',
}

const BEAM_OUTER_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 rounded-sm text-small',
  md: 'h-9 rounded-md text-small',
  lg: 'h-11 rounded-md text-body',
}

const BEAM_INNER_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3 gap-1.5 rounded-[3px]',
  md: 'px-3.5 gap-2 rounded-[7px]',
  lg: 'px-5 gap-2.5 rounded-[7px]',
}

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-4.5 w-4.5',
}

/**
 * High-craft button component with obsidian/emerald variants (`beam`, `glass`),
 * hairline borders, inner top highlights, shortcut badges, loading, and `status="success"` states.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    type = 'button',
    status = 'idle',
    isLoading = false,
    loadingText,
    successText = 'Saved',
    leftIcon,
    rightIcon,
    shortcut,
    fullWidth = false,
    disabled,
    className,
    children,
    ...props
  },
  ref,
) {
  const resolvedLoading = isLoading || status === 'loading'
  const isSuccess = status === 'success' && !resolvedLoading
  const isDisabled = Boolean(disabled || resolvedLoading)
  const shortcutKeys = Array.isArray(shortcut) ? shortcut : shortcut ? [shortcut] : undefined

  const innerContent = (
    <>
      {resolvedLoading ? (
        <SpinnerIcon className={cn('animate-spin shrink-0', ICON_SIZE_CLASSES[size])} />
      ) : isSuccess ? (
        <span
          key="success-icon"
          className="inline-flex shrink-0 items-center animate-[ds-pop_220ms_cubic-bezier(0.16,1,0.3,1)]"
        >
          <CheckIcon
            className={cn(
              ICON_SIZE_CLASSES[size],
              variant === 'primary' ? 'text-brand-foreground' : 'text-primary-400',
            )}
          />
        </span>
      ) : (
        leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>
      )}

      <span
        key={isSuccess ? 'success-label' : 'default-label'}
        className={cn(
          isSuccess && 'animate-[ds-pop_220ms_cubic-bezier(0.16,1,0.3,1)]',
        )}
      >
        {resolvedLoading && loadingText
          ? loadingText
          : isSuccess
            ? successText || children
            : children}
      </span>

      {!resolvedLoading && !isSuccess && rightIcon && (
        <span className="inline-flex shrink-0 items-center">{rightIcon}</span>
      )}

      {!resolvedLoading && !isSuccess && shortcutKeys && (
        <Kbd
          size="sm"
          variant={variant === 'primary' || variant === 'danger' ? 'subtle' : 'default'}
          keys={shortcutKeys}
          className={cn(
            'ml-0.5',
            variant === 'primary' &&
              '[&_kbd]:border-brand-foreground/25 [&_kbd]:bg-brand-foreground/12 [&_kbd]:text-brand-foreground',
            variant === 'danger' &&
              '[&_kbd]:border-white/25 [&_kbd]:bg-white/15 [&_kbd]:text-white',
          )}
        />
      )}
    </>
  )

  if (variant === 'beam') {
    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={resolvedLoading || undefined}
        className={cn(
          'group relative inline-flex overflow-hidden p-px font-medium select-none',
          'shadow-[0_0_20px_rgba(52,211,153,0.16)] hover:shadow-[0_0_26px_rgba(52,211,153,0.28)]',
          'transition-all duration-150 ease-out-expo active:scale-[0.98]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-canvas',
          'disabled:pointer-events-none disabled:opacity-45 disabled:active:scale-100',
          BEAM_OUTER_SIZE_CLASSES[size],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className="conic-border-animated pointer-events-none absolute inset-0 opacity-90"
        />
        <span
          className={cn(
            'relative z-10 inline-flex h-full w-full items-center justify-center',
            'bg-bg-surface bg-noise text-text-primary shadow-highlight-subtle',
            'transition-colors duration-150 ease-out-expo group-hover:bg-bg-surface-elevated',
            isSuccess && 'text-brand-text',
            BEAM_INNER_SIZE_CLASSES[size],
          )}
        >
          {innerContent}
        </span>
      </button>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={resolvedLoading || undefined}
      className={cn(
        'inline-flex items-center justify-center font-medium select-none',
        'transition-all duration-150 ease-out-expo active:scale-[0.98]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-canvas',
        'disabled:pointer-events-none disabled:opacity-45 disabled:active:scale-100',
        VARIANT_CLASSES[variant],
        isSuccess &&
          variant !== 'primary' &&
          'border-primary-400/45 bg-brand-subtle text-brand-text',
        SIZE_CLASSES[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {innerContent}
    </button>
  )
})

/* ============================================================================
   SPLIT BUTTON
   ============================================================================ */

export type SplitButtonVariant = 'primary' | 'secondary' | 'outline' | 'glass' | 'danger'

export interface SplitButtonOption {
  id: string
  label: string
  description?: string
  icon?: ReactNode
  shortcut?: string[]
  disabled?: boolean
  onSelect: () => void
}

export interface SplitButtonProps {
  children: ReactNode
  onClick?: () => void
  options: SplitButtonOption[]
  variant?: SplitButtonVariant
  size?: ButtonSize
  status?: ButtonStatus
  isLoading?: boolean
  loadingText?: string
  successText?: string
  leftIcon?: ReactNode
  disabled?: boolean
  menuAlign?: 'left' | 'right'
  menuAriaLabel?: string
  className?: string
}

const SPLIT_TRIGGER_WIDTH: Record<ButtonSize, string> = {
  sm: 'w-7 rounded-r-sm rounded-l-none',
  md: 'w-8 rounded-r-md rounded-l-none',
  lg: 'w-10 rounded-r-md rounded-l-none',
}

const SPLIT_DIVIDER_CLASSES: Record<SplitButtonVariant, string> = {
  primary: 'border-l border-brand-foreground/20',
  secondary: 'border-l border-border-default',
  outline: 'border-l border-border-default',
  glass: 'border-l border-white/15 light:border-neutral-900/15',
  danger: 'border-l border-white/20',
}

/**
 * SplitButton combining a primary action trigger and an attached glassmorphic dropdown menu
 * separated by a 1px translucent hairline divider.
 */
export function SplitButton({
  children,
  onClick,
  options,
  variant = 'primary',
  size = 'md',
  status = 'idle',
  isLoading = false,
  loadingText,
  successText = 'Saved',
  leftIcon,
  disabled = false,
  menuAlign = 'left',
  menuAriaLabel = 'More actions',
  className,
}: SplitButtonProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const menuId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const menuTriggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const resolvedLoading = isLoading || status === 'loading'
  const isDisabled = disabled || resolvedLoading

  useEffect(() => {
    if (!open) return
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setOpen(false)
        menuTriggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const firstEnabled = options.findIndex((opt) => !opt.disabled)
    setActiveIndex(firstEnabled >= 0 ? firstEnabled : -1)
    window.requestAnimationFrame(() => {
      const firstBtn = menuRef.current?.querySelector<HTMLButtonElement>(
        '[role="menuitem"]:not([disabled])',
      )
      firstBtn?.focus()
    })
  }, [open, options])

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not([disabled])') ?? [],
    )
    if (items.length === 0) return

    const currentIdx = items.findIndex((el) => el === document.activeElement)
    let nextIdx = -1

    if (event.key === 'ArrowDown') nextIdx = (currentIdx + 1) % items.length
    else if (event.key === 'ArrowUp') nextIdx = (currentIdx - 1 + items.length) % items.length
    else if (event.key === 'Home') nextIdx = 0
    else if (event.key === 'End') nextIdx = items.length - 1

    if (nextIdx >= 0) {
      event.preventDefault()
      items[nextIdx].focus()
      setActiveIndex(nextIdx)
    }
  }

  return (
    <div ref={containerRef} className={cn('relative inline-flex items-stretch', className)}>
      <Button
        variant={variant}
        size={size}
        status={status}
        isLoading={isLoading}
        loadingText={loadingText}
        successText={successText}
        leftIcon={leftIcon}
        disabled={disabled}
        onClick={onClick}
        className="rounded-r-none border-r-0"
      >
        {children}
      </Button>

      <button
        ref={menuTriggerRef}
        type="button"
        disabled={isDisabled}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={menuAriaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'inline-flex shrink-0 items-center justify-center font-medium select-none',
          'transition-all duration-150 ease-out-expo active:scale-[0.97]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-canvas',
          'disabled:pointer-events-none disabled:opacity-45 disabled:active:scale-100',
          VARIANT_CLASSES[variant],
          SPLIT_DIVIDER_CLASSES[variant],
          SIZE_CLASSES[size],
          'px-0',
          SPLIT_TRIGGER_WIDTH[size],
        )}
      >
        <ChevronDownIcon
          className={cn(
            'h-3.5 w-3.5 transition-transform duration-150 ease-out-expo',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          onKeyDown={handleMenuKeyDown}
          className={cn(
            'absolute top-full z-50 mt-1.5 min-w-56 overflow-hidden rounded-lg p-1',
            'border border-border-default bg-bg-surface-elevated/95 bg-noise backdrop-blur-xl shadow-xl',
            menuAlign === 'right' ? 'right-0' : 'left-0',
          )}
        >
          {options.map((opt, idx) => (
            <button
              key={opt.id}
              type="button"
              role="menuitem"
              disabled={opt.disabled}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => {
                if (opt.disabled) return
                setOpen(false)
                opt.onSelect()
                menuTriggerRef.current?.focus()
              }}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left',
                'transition-colors duration-150 ease-out-expo',
                'focus:outline-none focus-visible:bg-bg-muted',
                'disabled:cursor-not-allowed disabled:opacity-45',
                activeIndex === idx
                  ? 'bg-bg-muted text-text-primary'
                  : 'text-text-secondary hover:bg-bg-muted hover:text-text-primary',
              )}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                {opt.icon && (
                  <span aria-hidden="true" className="inline-flex shrink-0 items-center text-text-muted">
                    {opt.icon}
                  </span>
                )}
                <div className="min-w-0">
                  <div className="truncate text-small font-medium text-text-primary">{opt.label}</div>
                  {opt.description && (
                    <div className="truncate text-[11px] text-text-muted">{opt.description}</div>
                  )}
                </div>
              </div>
              {opt.shortcut && opt.shortcut.length > 0 && (
                <Kbd size="sm" variant="subtle" keys={opt.shortcut} className="shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   BUTTON GROUP (SEGMENTED CONTROL BAR)
   ============================================================================ */

export interface ButtonGroupItem {
  value: string
  label: ReactNode
  icon?: ReactNode
  shortcut?: string[]
  disabled?: boolean
}

export interface ButtonGroupProps {
  items: ButtonGroupItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  size?: ButtonSize
  ariaLabel?: string
  className?: string
}

const GROUP_ITEM_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-7 px-2.5 gap-1.5 text-[12px] rounded-[5px]',
  md: 'h-8 px-3 gap-1.5 text-small rounded-sm',
  lg: 'h-9 px-4 gap-2 text-small rounded-md',
}

/**
 * Segmented ButtonGroup control bar with obsidian track and elevated active indicator.
 */
export function ButtonGroup({
  items,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  ariaLabel = 'Button group',
  className,
}: ButtonGroupProps) {
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue ?? items[0]?.value ?? '')
  const activeValue = isControlled ? value : internalValue
  const groupRef = useRef<HTMLDivElement>(null)

  const handleSelect = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue)
    }
    onValueChange?.(nextValue)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const buttons = Array.from(
      groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]:not([disabled])') ?? [],
    )
    if (buttons.length === 0) return

    const idx = buttons.findIndex((btn) => btn === document.activeElement)
    let nextIdx = -1

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % buttons.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + buttons.length) % buttons.length
    } else if (event.key === 'Home') {
      nextIdx = 0
    } else if (event.key === 'End') {
      nextIdx = buttons.length - 1
    }

    if (nextIdx >= 0) {
      event.preventDefault()
      buttons[nextIdx].focus()
      const nextVal = buttons[nextIdx].dataset.groupValue
      if (nextVal !== undefined) handleSelect(nextVal)
    }
  }

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-lg border border-border-subtle',
        'bg-bg-subtle bg-noise p-1 shadow-highlight-subtle',
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.value === activeValue
        return (
          <button
            key={item.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            data-group-value={item.value}
            tabIndex={isActive ? 0 : -1}
            disabled={item.disabled}
            onClick={() => handleSelect(item.value)}
            className={cn(
              'inline-flex items-center justify-center font-medium select-none whitespace-nowrap',
              'transition-all duration-150 ease-out-expo active:scale-[0.98]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
              'disabled:pointer-events-none disabled:opacity-45',
              GROUP_ITEM_SIZE_CLASSES[size],
              isActive
                ? 'border border-border-default bg-bg-surface-elevated text-text-primary shadow-highlight-subtle'
                : 'border border-transparent text-text-secondary hover:bg-bg-muted/50 hover:text-text-primary',
            )}
          >
            {isActive && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_6px_rgba(52,211,153,0.8)]"
              />
            )}
            {item.icon && (
              <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                {item.icon}
              </span>
            )}
            <span>{item.label}</span>
            {item.shortcut && item.shortcut.length > 0 && (
              <Kbd size="sm" variant="subtle" keys={item.shortcut} />
            )}
          </button>
        )
      })}
    </div>
  )
}
