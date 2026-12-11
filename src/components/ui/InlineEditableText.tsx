import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { cn } from '@/lib/cn'

export type InlineEditableTextSize = 'sm' | 'md' | 'lg' | 'h3' | 'h4'

export interface InlineEditableTextProps {
  value?: string
  defaultValue?: string
  onSave?: (value: string) => void
  placeholder?: string
  size?: InlineEditableTextSize
  allowEmpty?: boolean
  disabled?: boolean
  maxLength?: number
  ariaLabel?: string
  className?: string
}

const SIZE_CLASSES: Record<InlineEditableTextSize, string> = {
  sm: 'text-small',
  md: 'text-body',
  lg: 'text-h4',
  h4: 'text-h4',
  h3: 'text-h3',
}

/**
 * Text element that smoothly transforms into a borderless, auto-focused input on click
 * and commits changes on Enter or blur (reverting on Escape).
 */
export function InlineEditableText({
  value,
  defaultValue = '',
  onSave,
  placeholder = 'Click to edit...',
  size = 'md',
  allowEmpty = false,
  disabled = false,
  maxLength,
  ariaLabel = 'Edit text',
  className,
}: InlineEditableTextProps) {
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue)
  const committedValue = isControlled ? value : internalValue

  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(committedValue)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isEditing) {
      setDraft(committedValue)
    }
  }, [committedValue, isEditing])

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const startEditing = () => {
    if (disabled) return
    setDraft(committedValue)
    setIsEditing(true)
  }

  const commitEdit = () => {
    const trimmed = draft.trim()
    const nextValue = !allowEmpty && trimmed === '' ? committedValue : draft
    if (!isControlled) {
      setInternalValue(nextValue)
    }
    if (nextValue !== committedValue) {
      onSave?.(nextValue)
    }
    setIsEditing(false)
  }

  const cancelEdit = () => {
    setDraft(committedValue)
    setIsEditing(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      commitEdit()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      cancelEdit()
    }
  }

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={draft}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-label={ariaLabel}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commitEdit}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full rounded-md bg-bg-muted/80 px-2 py-1 text-text-primary',
          'border-0 outline-none ring-1 ring-brand/60 shadow-highlight-subtle',
          'transition-all duration-150 ease-out-expo',
          'placeholder:text-text-muted',
          SIZE_CLASSES[size],
          className,
        )}
      />
    )
  }

  const isEmpty = committedValue.trim().length === 0

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={startEditing}
      aria-label={`${ariaLabel}: ${committedValue || placeholder}`}
      className={cn(
        'group inline-flex max-w-full items-center gap-2 rounded-md px-2 py-1 text-left',
        'transition-all duration-150 ease-out-expo',
        'hover:bg-bg-muted/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent',
        SIZE_CLASSES[size],
        isEmpty ? 'text-text-muted' : 'text-text-primary',
        className,
      )}
    >
      <span className="truncate">{isEmpty ? placeholder : committedValue}</span>
      {!disabled && (
        <span
          aria-hidden="true"
          className="text-[11px] font-medium text-text-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          Edit
        </span>
      )}
    </button>
  )
}
