import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { cn } from '@/lib/cn'
import { CheckIcon, ChevronDownIcon, SpinnerIcon } from './_icons'

export type SelectSize = 'sm' | 'md' | 'lg'

export interface SelectOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export interface SelectProps {
  id?: string
  name?: string
  label?: string
  helperText?: string
  error?: string | boolean
  placeholder?: string
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  size?: SelectSize
  disabled?: boolean
  isLoading?: boolean
  required?: boolean
  fullWidth?: boolean
  className?: string
  containerClassName?: string
}

const TRIGGER_SIZE_CLASSES: Record<SelectSize, string> = {
  sm: 'h-8 px-2.5 text-small rounded-sm',
  md: 'h-10 px-3 text-small rounded-md',
  lg: 'h-12 px-4 text-body rounded-md',
}

const OPTION_SIZE_CLASSES: Record<SelectSize, string> = {
  sm: 'px-2.5 py-1.5 text-small',
  md: 'px-3 py-2 text-small',
  lg: 'px-4 py-2.5 text-body',
}

/**
 * Accessible Select Dropdown implementing the WAI-ARIA Listbox pattern
 * with full keyboard navigation (Arrow keys, Home, End, Enter, Space, Escape).
 */
export function Select({
  id,
  name,
  label,
  helperText,
  error,
  placeholder = 'Select an option',
  options,
  value,
  defaultValue,
  onChange,
  size = 'md',
  disabled = false,
  isLoading = false,
  required = false,
  fullWidth = true,
  className,
  containerClassName,
}: SelectProps) {
  const generatedId = useId()
  const triggerId = id ?? generatedId
  const labelId = `${triggerId}-label`
  const listboxId = `${triggerId}-listbox`
  const helperId = `${triggerId}-helper`
  const errorId = `${triggerId}-error`

  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? '')
  const selectedValue = isControlled ? value : internalValue

  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number>(-1)

  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const isDisabled = disabled || isLoading
  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' ? error : undefined

  const selectedOption = options.find((opt) => opt.value === selectedValue)

  const getFirstEnabledIndex = () => options.findIndex((opt) => !opt.disabled)
  const getLastEnabledIndex = () => {
    for (let i = options.length - 1; i >= 0; i -= 1) {
      if (!options[i].disabled) return i
    }
    return -1
  }

  const getNextEnabledIndex = (start: number, step: 1 | -1) => {
    if (options.length === 0) return -1
    let idx = start
    for (let i = 0; i < options.length; i += 1) {
      idx = (idx + step + options.length) % options.length
      if (!options[idx].disabled) return idx
    }
    return -1
  }

  useEffect(() => {
    if (!isOpen) return
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [isOpen])

  const openMenu = (initialIndex?: number) => {
    if (isDisabled) return
    const currentIdx = options.findIndex((opt) => opt.value === selectedValue && !opt.disabled)
    const fallbackIdx = getFirstEnabledIndex()
    setActiveIndex(initialIndex !== undefined ? initialIndex : currentIdx >= 0 ? currentIdx : fallbackIdx)
    setIsOpen(true)
  }

  const selectOption = (opt: SelectOption) => {
    if (opt.disabled) return
    if (!isControlled) {
      setInternalValue(opt.value)
    }
    onChange?.(opt.value)
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (isDisabled) return

    switch (event.key) {
      case 'Enter':
      case ' ': {
        event.preventDefault()
        if (!isOpen) {
          openMenu()
        } else if (activeIndex >= 0 && options[activeIndex]) {
          selectOption(options[activeIndex])
        }
        break
      }
      case 'ArrowDown': {
        event.preventDefault()
        if (!isOpen) {
          openMenu()
        } else {
          setActiveIndex((prev) => getNextEnabledIndex(prev < 0 ? -1 : prev, 1))
        }
        break
      }
      case 'ArrowUp': {
        event.preventDefault()
        if (!isOpen) {
          openMenu(getLastEnabledIndex())
        } else {
          setActiveIndex((prev) => getNextEnabledIndex(prev < 0 ? 0 : prev, -1))
        }
        break
      }
      case 'Home': {
        if (isOpen) {
          event.preventDefault()
          setActiveIndex(getFirstEnabledIndex())
        }
        break
      }
      case 'End': {
        if (isOpen) {
          event.preventDefault()
          setActiveIndex(getLastEnabledIndex())
        }
        break
      }
      case 'Escape': {
        if (isOpen) {
          event.preventDefault()
          setIsOpen(false)
          triggerRef.current?.focus()
        }
        break
      }
      case 'Tab': {
        if (isOpen) {
          setIsOpen(false)
        }
        break
      }
      default: {
        // Basic type-ahead matching
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          const query = event.key.toLowerCase()
          const matchIdx = options.findIndex(
            (opt) => !opt.disabled && opt.label.toLowerCase().startsWith(query),
          )
          if (matchIdx >= 0) {
            if (!isOpen) {
              openMenu(matchIdx)
            } else {
              setActiveIndex(matchIdx)
            }
          }
        }
      }
    }
  }

  const describedBy =
    [errorMessage ? errorId : undefined, !errorMessage && helperText ? helperId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div
      ref={containerRef}
      className={cn('relative flex flex-col gap-1.5', fullWidth ? 'w-full' : 'w-auto', containerClassName)}
    >
      {label && (
        <label
          id={labelId}
          htmlFor={triggerId}
          onClick={() => triggerRef.current?.focus()}
          className={cn(
            'text-small font-medium text-text-primary',
            isDisabled && 'text-text-disabled cursor-not-allowed',
          )}
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-1 text-error-text">
              *
            </span>
          )}
        </label>
      )}

      {name && <input type="hidden" name={name} value={selectedValue} />}

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={isDisabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={label ? labelId : undefined}
        aria-activedescendant={
          isOpen && activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined
        }
        aria-invalid={hasError || undefined}
        aria-required={required || undefined}
        aria-busy={isLoading || undefined}
        aria-describedby={describedBy}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex w-full items-center justify-between gap-2 bg-bg-surface text-left',
          'border shadow-highlight-subtle transition-all duration-150 ease-linear-ui',
          'focus:outline-none focus-visible:bg-bg-surface-elevated focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
          hasError
            ? 'border-error focus-visible:border-error focus-visible:ring-error/35'
            : 'border-border-default hover:border-border-strong focus-visible:border-brand focus-visible:ring-ring-focus/35',
          'disabled:cursor-not-allowed disabled:bg-bg-subtle disabled:text-text-disabled disabled:border-border-subtle',
          TRIGGER_SIZE_CLASSES[size],
          className,
        )}
      >
        <span className={cn('truncate', !selectedOption && 'text-text-muted')}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        {isLoading ? (
          <SpinnerIcon className="h-4 w-4 shrink-0 animate-spin text-text-muted" />
        ) : (
          <ChevronDownIcon
            className={cn(
              'h-4 w-4 shrink-0 text-text-muted transition-transform duration-150 ease-linear-ui',
              isOpen && 'rotate-180',
            )}
          />
        )}
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={label ? labelId : triggerId}
          className={cn(
            'absolute top-full left-0 z-50 mt-1.5 max-h-60 w-full overflow-auto',
            'rounded-lg border border-border-default bg-bg-surface-elevated/90 backdrop-blur-xl p-1 shadow-lg',
          )}
        >
          {options.length === 0 ? (
            <li className="px-3 py-2 text-small text-text-muted">No options available</li>
          ) : (
            options.map((opt, idx) => {
              const isSelected = opt.value === selectedValue
              const isActive = idx === activeIndex
              return (
                <li
                  key={opt.value}
                  id={`${listboxId}-option-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={opt.disabled || undefined}
                  onMouseEnter={() => {
                    if (!opt.disabled) setActiveIndex(idx)
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    selectOption(opt)
                  }}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-2 rounded-sm select-none transition-colors',
                    OPTION_SIZE_CLASSES[size],
                    isActive && !opt.disabled && 'bg-bg-muted',
                    isSelected && 'font-medium text-brand-text bg-brand-subtle',
                    opt.disabled && 'cursor-not-allowed opacity-45',
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate">{opt.label}</div>
                    {opt.description && (
                      <div className="truncate text-small text-text-muted">{opt.description}</div>
                    )}
                  </div>
                  {isSelected && <CheckIcon className="h-4 w-4 shrink-0 text-brand-text" />}
                </li>
              )
            })
          )}
        </ul>
      )}

      {errorMessage ? (
        <p id={errorId} role="alert" className="text-small text-error-text">
          {errorMessage}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-small text-text-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
