import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui'
import { cn } from '@/lib/cn'

export interface ShowcaseBlockProps {
  title: string
  description?: string
  code: string
  controls?: ReactNode
  children: ReactNode
  previewClassName?: string
}

export function CopyCodeButton({
  code,
  label = 'Copy JSX Code',
}: {
  code: string
  label?: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = code
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <Button
      size="sm"
      variant={copied ? 'secondary' : 'outline'}
      onClick={handleCopy}
      aria-live="polite"
    >
      {copied ? 'Copied!' : label}
    </Button>
  )
}

/**
 * Interactive documentation card containing live component preview, prop controls, and copyable JSX snippet.
 */
export function ShowcaseBlock({
  title,
  description,
  code,
  controls,
  children,
  previewClassName,
}: ShowcaseBlockProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-bg-surface shadow-highlight-subtle">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-4">
        <div className="min-w-0">
          <h2 className="text-h4 text-text-primary">{title}</h2>
          {description && <p className="mt-0.5 text-small text-text-secondary">{description}</p>}
        </div>
        <CopyCodeButton code={code} />
      </div>

      <div className={cn('grid min-w-0', controls ? 'lg:grid-cols-[minmax(0,1fr)_280px]' : 'grid-cols-1')}>
        {/* Live Preview Area */}
        <div
          className={cn(
            'relative flex min-h-48 min-w-0 items-center justify-center bg-bg-canvas bg-glow-surface p-6 sm:p-8',
            previewClassName,
          )}
        >
          {children}
        </div>

        {/* Interactive Controls */}
        {controls && (
          <div className="min-w-0 border-t border-border-subtle bg-bg-surface p-5 lg:border-t-0 lg:border-l">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Interactive Controls
            </p>
            <div className="space-y-4">{controls}</div>
          </div>
        )}
      </div>

      {/* JSX Code Snippet */}
      <div className="min-w-0 border-t border-border-subtle bg-bg-subtle px-5 py-4 text-text-primary">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
            JSX
          </span>
        </div>
        <pre className="max-w-full overflow-x-auto font-code text-[13px] leading-relaxed text-text-primary">
          <code>{code}</code>
        </pre>
      </div>
    </section>
  )
}

export function ControlLabel({ children }: { children: ReactNode }) {
  return <span className="block text-small font-medium text-text-primary">{children}</span>
}

export function OptionChipGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
}) {
  return (
    <div className="space-y-1.5">
      <ControlLabel>{label}</ControlLabel>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = option === value
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={active}
              className={cn(
                'rounded-sm border px-2.5 py-1 text-[12px] font-medium transition-colors',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
                active
                  ? 'border-brand bg-brand-subtle text-brand-text'
                  : 'border-border-subtle bg-bg-surface text-text-secondary hover:bg-bg-muted hover:text-text-primary',
              )}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}
