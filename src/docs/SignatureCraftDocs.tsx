import { useState } from 'react'
import {
  Badge,
  Button,
  InlineEditableText,
  Kbd,
  SpotlightCard,
  StatusIndicator,
  Switch,
  useToast,
  type InlineEditableTextSize,
  type PriorityLevel,
  type SpotlightCardSize,
  type SpotlightCardVariant,
  type StatusIndicatorSize,
  type WorkflowStatus,
} from '@/components/ui'
import { CopyCodeButton, OptionChipGroup, ShowcaseBlock } from './ShowcaseBlock'

interface IssueRow {
  id: string
  key: string
  title: string
  status: WorkflowStatus
  priority: PriorityLevel
  tag: string
}

const STATUS_CYCLE: WorkflowStatus[] = ['backlog', 'todo', 'in-progress', 'done', 'canceled']

export function SignatureCraftDoc({
  onOpenCommandMenu,
}: {
  onOpenCommandMenu: () => void
}) {
  const { toast } = useToast()
  const [issues, setIssues] = useState<IssueRow[]>([
    {
      id: '1',
      key: 'NIL-104',
      title: 'Refine obsidian surface radial glow and conic border',
      status: 'in-progress',
      priority: 'high',
      tag: 'Tokens',
    },
    {
      id: '2',
      key: 'NIL-105',
      title: 'Ship Cmd+K CommandMenu with arrow-key scroll sync',
      status: 'done',
      priority: 'urgent',
      tag: 'Overlay',
    },
    {
      id: '3',
      key: 'NIL-106',
      title: 'Audit WCAG AA contrast across daylight overrides',
      status: 'todo',
      priority: 'medium',
      tag: 'A11y',
    },
    {
      id: '4',
      key: 'NIL-107',
      title: 'Add SVG fractal noise texture layer (.bg-noise)',
      status: 'backlog',
      priority: 'low',
      tag: 'Surface',
    },
  ])

  const cycleStatus = (id: string) => {
    setIssues((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row
        const nextIdx = (STATUS_CYCLE.indexOf(row.status) + 1) % STATUS_CYCLE.length
        return { ...row, status: STATUS_CYCLE[nextIdx] }
      }),
    )
  }

  const renameIssue = (id: string, nextTitle: string) => {
    setIssues((prev) => prev.map((row) => (row.id === id ? { ...row, title: nextTitle } : row)))
    toast({
      title: 'Issue title updated',
      description: nextTitle,
      variant: 'success',
      duration: 2200,
    })
  }

  const gridCode = `<div className="grid gap-4 md:grid-cols-3">
  <SpotlightCard>...</SpotlightCard>
  <SpotlightCard variant="featured">...</SpotlightCard>
  <SpotlightCard interactive onClick={() => setCommandOpen(true)}>...</SpotlightCard>
</div>`

  const rowsCode = `<div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-bg-surface bg-noise">
  <div className="flex items-center gap-3 px-4 py-3">
    <StatusIndicator priority="high" showLabel={false} />
    <StatusIndicator status="in-progress" interactive showLabel={false} onClick={cycleStatus} />
    <InlineEditableText value={title} onSave={setTitle} />
  </div>
</div>`

  return (
    <div className="space-y-8">
      {/* 1. SpotlightCard Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-h3 text-text-primary">Spotlight &amp; Conic Border Grid</h2>
            <p className="mt-1 text-small text-text-secondary">
              Move your cursor across the cards to illuminate their 1px translucent borders and
              grain-textured surfaces.
            </p>
          </div>
          <CopyCodeButton code={gridCode} />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <SpotlightCard size="md">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="neutral" size="sm">
                  Surface
                </Badge>
                <Kbd size="sm" variant="subtle">
                  .bg-noise
                </Kbd>
              </div>
              <h3 className="text-h4 text-text-primary">Tactile Grain Depth</h3>
              <p className="text-small text-text-secondary">
                Subtle 0.02 opacity fractal SVG noise adds physical materiality to deep obsidian
                surfaces without sacrificing text crispness.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard variant="featured" size="md">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="primary" size="sm" dot>
                  Featured
                </Badge>
                <Kbd size="sm" variant="brand">
                  conic
                </Kbd>
              </div>
              <h3 className="text-h4 text-text-primary">Animated Conic Border</h3>
              <p className="text-small text-text-secondary">
                CSS <code className="font-code">@property --ds-conic-angle</code> powers a
                6-second orbital 1px emerald/mint border highlight.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard interactive size="md" onClick={onOpenCommandMenu}>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="info" size="sm">
                  Navigation
                </Badge>
                <Kbd size="sm" keys={['⌘', 'K']} />
              </div>
              <h3 className="text-h4 text-text-primary">Command Palette</h3>
              <p className="text-small text-text-secondary">
                Click this card or press <Kbd size="sm" variant="subtle" keys={['⌘', 'K']} /> to
                jump instantly between any foundation or component.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 2. Live Issue Rows with StatusIndicator + InlineEditableText */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-h3 text-text-primary">
              Live Issue Rows (StatusIndicator + InlineEditableText)
            </h2>
            <p className="mt-1 text-small text-text-secondary">
              Click any status icon to cycle workflow state, or click an issue title to edit inline
              and save with <Kbd size="sm" variant="subtle">↵</Kbd>.
            </p>
          </div>
          <CopyCodeButton code={rowsCode} />
        </div>

        <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-surface bg-noise shadow-highlight-subtle">
          <div className="flex items-center justify-between border-b border-border-subtle bg-bg-subtle/60 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            <span>Active Sprint &middot; Click status or title</span>
            <span>Priority &amp; Tag</span>
          </div>
          <div className="divide-y divide-border-subtle">
            {issues.map((issue) => (
              <div
                key={issue.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 transition-colors duration-150 ease-out-expo hover:bg-bg-muted/40"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <StatusIndicator priority={issue.priority} showLabel={false} />
                  <span className="shrink-0 font-mono text-[12px] text-text-muted">
                    {issue.key}
                  </span>
                  <StatusIndicator
                    status={issue.status}
                    interactive
                    showLabel={false}
                    onClick={() => cycleStatus(issue.id)}
                    title="Click to cycle workflow status"
                  />
                  <div className="min-w-0 flex-1">
                    <InlineEditableText
                      value={issue.title}
                      size="sm"
                      ariaLabel={`Edit title for ${issue.key}`}
                      onSave={(val) => renameIssue(issue.id, val)}
                    />
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <StatusIndicator status={issue.status} size="sm" />
                  <Badge variant="neutral" size="sm">
                    {issue.tag}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Cmd+K Trigger Banner */}
      <SpotlightCard variant="featured" size="md">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h3 className="text-h4 text-text-primary">Navigate Anywhere with CommandMenu</h3>
            <p className="text-small text-text-secondary">
              Open the glassmorphic palette to filter components, switch themes, or trigger live
              notifications.
            </p>
          </div>
          <Button variant="primary" shortcut={['⌘', 'K']} onClick={onOpenCommandMenu}>
            Launch CommandMenu
          </Button>
        </div>
      </SpotlightCard>
    </div>
  )
}

export function SpotlightCardDoc() {
  const [variant, setVariant] = useState<SpotlightCardVariant>('default')
  const [size, setSize] = useState<SpotlightCardSize>('md')
  const [interactive, setInteractive] = useState(false)

  const code = `<SpotlightCard${variant !== 'default' ? ` variant="${variant}"` : ''}${size !== 'md' ? ` size="${size}"` : ''}${interactive ? ' interactive' : ''}>
  <h3 className="text-h4 text-text-primary">Obsidian Spotlight</h3>
  <p className="mt-1 text-small text-text-secondary">
    Cursor-tracked radial light across 1px border and grain surface.
  </p>
</SpotlightCard>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Variant"
            value={variant}
            options={['default', 'featured'] as const}
            onChange={setVariant}
          />
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <div className="pt-1">
            <Switch
              size="sm"
              label="Tactile press (interactive)"
              checked={interactive}
              onCheckedChange={setInteractive}
            />
          </div>
        </>
      }
    >
      <div className="w-full max-w-sm">
        <SpotlightCard variant={variant} size={size} interactive={interactive}>
          <h3 className="text-h4 text-text-primary">Obsidian Spotlight</h3>
          <p className="mt-1 text-small text-text-secondary">
            Cursor-tracked radial light across 1px border and grain surface.
          </p>
        </SpotlightCard>
      </div>
    </ShowcaseBlock>
  )
}

export function StatusIndicatorDoc() {
  const [mode, setMode] = useState<'status' | 'priority'>('status')
  const [status, setStatus] = useState<WorkflowStatus>('in-progress')
  const [priority, setPriority] = useState<PriorityLevel>('urgent')
  const [size, setSize] = useState<StatusIndicatorSize>('md')
  const [showLabel, setShowLabel] = useState(true)
  const [glow, setGlow] = useState(true)
  const [interactive, setInteractive] = useState(false)

  const code =
    mode === 'status'
      ? `<StatusIndicator status="${status}"${size !== 'md' ? ` size="${size}"` : ''}${!showLabel ? ' showLabel={false}' : ''}${!glow ? ' glow={false}' : ''}${interactive ? ' interactive' : ''} />`
      : `<StatusIndicator priority="${priority}"${size !== 'md' ? ` size="${size}"` : ''}${!showLabel ? ' showLabel={false}' : ''}${!glow ? ' glow={false}' : ''}${interactive ? ' interactive' : ''} />`

  return (
    <div className="space-y-8">
      <ShowcaseBlock
        title="Interactive Playground"
        code={code}
        controls={
          <>
            <OptionChipGroup
              label="Mode"
              value={mode}
              options={['status', 'priority'] as const}
              onChange={setMode}
            />
            {mode === 'status' ? (
              <OptionChipGroup
                label="Workflow Status"
                value={status}
                options={['backlog', 'todo', 'in-progress', 'done', 'canceled'] as const}
                onChange={setStatus}
              />
            ) : (
              <OptionChipGroup
                label="Priority Level"
                value={priority}
                options={['low', 'medium', 'high', 'urgent'] as const}
                onChange={setPriority}
              />
            )}
            <OptionChipGroup
              label="Size"
              value={size}
              options={['sm', 'md', 'lg'] as const}
              onChange={setSize}
            />
            <div className="space-y-2.5 pt-1">
              <Switch size="sm" label="Show label" checked={showLabel} onCheckedChange={setShowLabel} />
              <Switch size="sm" label="Subtle glow" checked={glow} onCheckedChange={setGlow} />
              <Switch size="sm" label="Interactive pill" checked={interactive} onCheckedChange={setInteractive} />
            </div>
          </>
        }
      >
        <StatusIndicator
          status={mode === 'status' ? status : undefined}
          priority={mode === 'priority' ? priority : undefined}
          size={size}
          showLabel={showLabel}
          glow={glow}
          interactive={interactive}
        />
      </ShowcaseBlock>

      <ShowcaseBlock
        title="All Workflow States & Priority Levels"
        code={`<StatusIndicator status="backlog" />
<StatusIndicator status="todo" />
<StatusIndicator status="in-progress" />
<StatusIndicator status="done" />
<StatusIndicator status="canceled" />
<StatusIndicator priority="low" />
<StatusIndicator priority="medium" />
<StatusIndicator priority="high" />
<StatusIndicator priority="urgent" />`}
        previewClassName="block"
      >
        <div className="w-full space-y-5">
          <div className="flex flex-wrap items-center gap-5">
            <StatusIndicator status="backlog" />
            <StatusIndicator status="todo" />
            <StatusIndicator status="in-progress" />
            <StatusIndicator status="done" />
            <StatusIndicator status="canceled" />
          </div>
          <div className="flex flex-wrap items-center gap-5 border-t border-border-subtle pt-4">
            <StatusIndicator priority="low" />
            <StatusIndicator priority="medium" />
            <StatusIndicator priority="high" />
            <StatusIndicator priority="urgent" />
          </div>
        </div>
      </ShowcaseBlock>
    </div>
  )
}

export function InlineEditableDoc() {
  const [size, setSize] = useState<InlineEditableTextSize>('h4')
  const [disabled, setDisabled] = useState(false)
  const [text, setText] = useState('Implement SpotlightCard border illumination')

  const code = `<InlineEditableText
  value={title}
  onSave={setTitle}${size !== 'md' ? `\n  size="${size}"` : ''}${disabled ? '\n  disabled' : ''}
/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      description="Click the text to edit inline. Press Enter or blur to save; Escape cancels."
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg', 'h4', 'h3'] as const}
            onChange={setSize}
          />
          <div className="pt-1">
            <Switch size="sm" label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </>
      }
    >
      <div className="w-full max-w-md rounded-lg border border-border-subtle bg-bg-surface p-4 shadow-highlight-subtle">
        <InlineEditableText
          value={text}
          onSave={setText}
          size={size}
          disabled={disabled}
        />
      </div>
    </ShowcaseBlock>
  )
}
