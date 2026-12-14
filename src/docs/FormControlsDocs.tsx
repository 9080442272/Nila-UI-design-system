import { useEffect, useRef, useState } from 'react'
import {
  Button,
  ButtonGroup,
  Checkbox,
  Input,
  RadioGroup,
  Select,
  SplitButton,
  Switch,
  Textarea,
  useToast,
  type ButtonSize,
  type ButtonStatus,
  type ButtonVariant,
  type CheckboxSize,
  type InputSize,
  type RadioOrientation,
  type RadioSize,
  type SelectSize,
  type SwitchSize,
  type TextareaResize,
  type TextareaSize,
} from '@/components/ui'
import { OptionChipGroup, ShowcaseBlock } from './ShowcaseBlock'

function SearchGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

function ArrowRightGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
      <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ButtonDoc() {
  const [variant, setVariant] = useState<ButtonVariant>('primary')
  const [size, setSize] = useState<ButtonSize>('md')
  const [status, setStatus] = useState<ButtonStatus>('idle')
  const [disabled, setDisabled] = useState(false)
  const [withIcon, setWithIcon] = useState(false)
  const [withShortcut, setWithShortcut] = useState(true)
  const [fullWidth, setFullWidth] = useState(false)

  const [viewMode, setViewMode] = useState('board')
  const [asyncStatus, setAsyncStatus] = useState<ButtonStatus>('idle')
  const asyncTimersRef = useRef<number[]>([])
  const { toast } = useToast()

  useEffect(() => {
    const timers = asyncTimersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const triggerAsyncSave = () => {
    if (asyncStatus !== 'idle') return
    asyncTimersRef.current.forEach((id) => window.clearTimeout(id))
    setAsyncStatus('loading')
    const t1 = window.setTimeout(() => {
      setAsyncStatus('success')
      const t2 = window.setTimeout(() => setAsyncStatus('idle'), 2000)
      asyncTimersRef.current.push(t2)
    }, 900)
    asyncTimersRef.current.push(t1)
  }

  const propsList = [
    variant !== 'primary' ? `variant="${variant}"` : '',
    size !== 'md' ? `size="${size}"` : '',
    status !== 'idle' ? `status="${status}"` : '',
    status === 'loading' ? 'loadingText="Saving..."' : '',
    disabled ? 'disabled' : '',
    withIcon ? 'rightIcon={<ArrowRightIcon />}' : '',
    withShortcut ? "shortcut={['⌘', 'S']}" : '',
    fullWidth ? 'fullWidth' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const code = `<Button${propsList ? ` ${propsList}` : ''}>\n  Save Changes\n</Button>`

  const advancedCode = `<Button variant="beam">Emerald Beam</Button>
<Button variant="glass">Obsidian Glass</Button>

<Button
  variant="outline"
  status={status} // 'idle' | 'loading' | 'success'
  loadingText="Saving..."
  successText="Saved"
  onClick={handleSave}
>
  Save Changes
</Button>

<SplitButton
  variant="primary"
  onClick={() => deploy('production')}
  options={[
    { id: 'staging', label: 'Deploy to Staging', shortcut: ['⌘', 'D'], onSelect: () => {} },
    { id: 'preview', label: 'Create Preview Link', shortcut: ['⌘', 'P'], onSelect: () => {} },
  ]}
>
  Deploy
</SplitButton>

<ButtonGroup
  value={viewMode}
  onValueChange={setViewMode}
  items={[
    { value: 'list', label: 'List', shortcut: ['1'] },
    { value: 'board', label: 'Board', shortcut: ['2'] },
    { value: 'timeline', label: 'Timeline', shortcut: ['3'] },
  ]}
/>`

  return (
    <div className="space-y-8">
      <ShowcaseBlock
        title="Interactive Playground"
        description="Toggle variants (including beam and glass), sizes, status (idle, loading, success), icon slots, and shortcut badges."
        code={code}
        controls={
          <>
            <OptionChipGroup
              label="Variant"
              value={variant}
              options={['primary', 'secondary', 'outline', 'ghost', 'danger', 'beam', 'glass'] as const}
              onChange={setVariant}
            />
            <OptionChipGroup
              label="Size"
              value={size}
              options={['sm', 'md', 'lg'] as const}
              onChange={setSize}
            />
            <OptionChipGroup
              label="Status"
              value={status}
              options={['idle', 'loading', 'success'] as const}
              onChange={setStatus}
            />
            <div className="space-y-2.5 pt-1">
              <Switch size="sm" label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
              <Switch size="sm" label="Trailing icon" checked={withIcon} onCheckedChange={setWithIcon} />
              <Switch size="sm" label="Shortcut badge" checked={withShortcut} onCheckedChange={setWithShortcut} />
              <Switch size="sm" label="Full width" checked={fullWidth} onCheckedChange={setFullWidth} />
            </div>
          </>
        }
      >
        <div className={fullWidth ? 'w-full max-w-sm' : undefined}>
          <Button
            variant={variant}
            size={size}
            status={status}
            loadingText="Saving..."
            successText="Saved"
            disabled={disabled}
            fullWidth={fullWidth}
            shortcut={withShortcut ? ['⌘', 'S'] : undefined}
            rightIcon={withIcon ? <ArrowRightGlyph /> : undefined}
          >
            Save Changes
          </Button>
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock
        title="Advanced Button Patterns"
        description="Rotating Emerald Mint beam, translucent glass, SplitButton, segmented ButtonGroup, and Idle → Loading → Success flow."
        code={advancedCode}
        previewClassName="block pb-24"
      >
        <div className="w-full space-y-6">
          {/* Row 1: Beam, Glass, & Async Idle -> Loading -> Success */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Beam, Glass &amp; Async Save Flow
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="beam" shortcut={['⌘', 'K']}>
                Emerald Beam
              </Button>
              <Button variant="glass">Obsidian Glass</Button>
              <Button
                variant="outline"
                status={asyncStatus}
                loadingText="Saving..."
                successText="Saved"
                onClick={triggerAsyncSave}
              >
                Save Changes
              </Button>
            </div>
          </div>

          {/* Row 2: SplitButton & ButtonGroup */}
          <div className="grid gap-6 border-t border-border-subtle pt-5 sm:grid-cols-2">
            <div className="space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                SplitButton
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <SplitButton
                  variant="primary"
                  onClick={() =>
                    toast({
                      title: 'Deploying to Production',
                      description: 'Triggered primary SplitButton action.',
                      variant: 'success',
                    })
                  }
                  options={[
                    {
                      id: 'staging',
                      label: 'Deploy to Staging',
                      description: 'Sync preview environment',
                      shortcut: ['⌘', 'D'],
                      onSelect: () =>
                        toast({ title: 'Deploying to Staging', variant: 'info' }),
                    },
                    {
                      id: 'preview',
                      label: 'Create Preview Link',
                      description: 'Shareable ephemeral URL',
                      shortcut: ['⌘', 'P'],
                      onSelect: () =>
                        toast({ title: 'Preview link copied', variant: 'neutral' }),
                    },
                  ]}
                >
                  Deploy
                </SplitButton>

                <SplitButton
                  variant="glass"
                  menuAlign="left"
                  onClick={() => toast({ title: 'Exporting JSON', variant: 'neutral' })}
                  options={[
                    {
                      id: 'css',
                      label: 'Export CSS Tokens',
                      onSelect: () => toast({ title: 'Exported CSS', variant: 'info' }),
                    },
                    {
                      id: 'figma',
                      label: 'Sync to Figma',
                      onSelect: () => toast({ title: 'Synced to Figma', variant: 'success' }),
                    },
                  ]}
                >
                  Export
                </SplitButton>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                ButtonGroup (Segmented Control)
              </p>
              <div>
                <ButtonGroup
                  ariaLabel="Workspace view mode"
                  value={viewMode}
                  onValueChange={setViewMode}
                  items={[
                    { value: 'list', label: 'List', shortcut: ['1'] },
                    { value: 'board', label: 'Board', shortcut: ['2'] },
                    { value: 'timeline', label: 'Timeline', shortcut: ['3'] },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock
        title="All Variants"
        code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
<Button variant="beam">Beam</Button>
<Button variant="glass">Glass</Button>`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="beam">Beam</Button>
          <Button variant="glass">Glass</Button>
        </div>
      </ShowcaseBlock>
    </div>
  )
}

export function InputDoc() {
  const [size, setSize] = useState<InputSize>('md')
  const [state, setState] = useState<'default' | 'error' | 'loading' | 'disabled'>('default')
  const [withIcon, setWithIcon] = useState(true)
  const [withShortcut, setWithShortcut] = useState(true)
  const [required, setRequired] = useState(false)
  const [val, setVal] = useState('')

  const propsLines = [
    '  label="Project Name"',
    '  placeholder="Filter issues or projects..."',
    size !== 'md' ? `  size="${size}"` : '',
    withIcon ? '  leftIcon={<SearchIcon />}' : '',
    withShortcut ? "  shortcut={['/']}" : '',
    required ? '  required' : '',
    state === 'error' ? '  error="Project name must be at least 3 characters."' : '  helperText="Visible to team members."',
    state === 'loading' ? '  isLoading' : '',
    state === 'disabled' ? '  disabled' : '',
  ].filter(Boolean)

  const code = `<Input\n${propsLines.join('\n')}\n/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      description="Supports label association, helper text, error alerts, icons, shortcut badges, and loading spinner."
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <OptionChipGroup
            label="State"
            value={state}
            options={['default', 'error', 'loading', 'disabled'] as const}
            onChange={setState}
          />
          <div className="space-y-2.5 pt-1">
            <Switch size="sm" label="Left icon" checked={withIcon} onCheckedChange={setWithIcon} />
            <Switch size="sm" label="Shortcut badge" checked={withShortcut} onCheckedChange={setWithShortcut} />
            <Switch size="sm" label="Required" checked={required} onCheckedChange={setRequired} />
          </div>
        </>
      }
    >
      <div className="w-full max-w-sm">
        <Input
          label="Project Name"
          placeholder="Filter issues or projects..."
          size={size}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          leftIcon={withIcon ? <SearchGlyph /> : undefined}
          shortcut={withShortcut ? '/' : undefined}
          required={required}
          isLoading={state === 'loading'}
          disabled={state === 'disabled'}
          error={state === 'error' ? 'Project name must be at least 3 characters.' : undefined}
          helperText={state === 'error' ? undefined : 'Visible to team members.'}
        />
      </div>
    </ShowcaseBlock>
  )
}

export function TextareaDoc() {
  const [size, setSize] = useState<TextareaSize>('md')
  const [resize, setResize] = useState<TextareaResize>('vertical')
  const [showCount, setShowCount] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [text, setText] = useState('Accessible multi-line text input powered by design tokens.')

  const code = `<Textarea
  label="Description"${size !== 'md' ? `\n  size="${size}"` : ''}${resize !== 'vertical' ? `\n  resize="${resize}"` : ''}${showCount ? '\n  maxLength={160}\n  showCount' : ''}${hasError ? '\n  error="Description cannot be empty."' : '\n  helperText="Markdown is supported."'}${disabled ? '\n  disabled' : ''}
/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <OptionChipGroup
            label="Resize"
            value={resize}
            options={['vertical', 'none', 'both'] as const}
            onChange={setResize}
          />
          <div className="space-y-2.5 pt-1">
            <Switch size="sm" label="Show character count" checked={showCount} onCheckedChange={setShowCount} />
            <Switch size="sm" label="Error state" checked={hasError} onCheckedChange={setHasError} />
            <Switch size="sm" label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </>
      }
    >
      <div className="w-full max-w-md">
        <Textarea
          label="Description"
          size={size}
          resize={resize}
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={160}
          showCount={showCount}
          disabled={disabled}
          error={hasError ? 'Description cannot be empty.' : undefined}
          helperText={hasError ? undefined : 'Markdown is supported.'}
        />
      </div>
    </ShowcaseBlock>
  )
}

export function SelectDoc() {
  const [size, setSize] = useState<SelectSize>('md')
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [value, setValue] = useState('react')

  const code = `<Select
  label="Framework"
  value={value}
  onChange={setValue}${size !== 'md' ? `\n  size="${size}"` : ''}${hasError ? '\n  error="Please choose a framework."' : '\n  helperText="Supports Arrow keys, Home/End, and type-ahead."'}${isLoading ? '\n  isLoading' : ''}${disabled ? '\n  disabled' : ''}
  options={[
    { value: 'react', label: 'React 19', description: 'UI component runtime' },
    { value: 'vite', label: 'Vite 6', description: 'Fast bundler' },
    { value: 'legacy', label: 'Legacy Engine', disabled: true },
  ]}
/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      description="Keyboard navigable listbox with descriptions, disabled options, and loading state."
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <div className="space-y-2.5 pt-1">
            <Switch size="sm" label="Error state" checked={hasError} onCheckedChange={setHasError} />
            <Switch size="sm" label="Loading" checked={isLoading} onCheckedChange={setIsLoading} />
            <Switch size="sm" label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </>
      }
    >
      <div className="w-full max-w-sm">
        <Select
          label="Framework"
          size={size}
          value={value}
          onChange={setValue}
          isLoading={isLoading}
          disabled={disabled}
          error={hasError ? 'Please choose a framework.' : undefined}
          helperText={hasError ? undefined : 'Supports Arrow keys, Home/End, and type-ahead.'}
          options={[
            { value: 'react', label: 'React 19', description: 'UI component runtime' },
            { value: 'vite', label: 'Vite 6', description: 'Fast bundler' },
            { value: 'legacy', label: 'Legacy Engine', disabled: true },
          ]}
        />
      </div>
    </ShowcaseBlock>
  )
}

export function CheckboxDoc() {
  const [size, setSize] = useState<CheckboxSize>('md')
  const [checked, setChecked] = useState(true)
  const [indeterminate, setIndeterminate] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = `<Checkbox
  label="Receive security updates"
  description="Sent only for critical vulnerability advisories."${size !== 'md' ? `\n  size="${size}"` : ''}${indeterminate ? '\n  indeterminate' : `\n  checked={${checked}}`}${hasError ? '\n  error="You must accept to proceed."' : ''}${disabled ? '\n  disabled' : ''}
/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <div className="space-y-2.5 pt-1">
            <Switch
              size="sm"
              label="Indeterminate"
              checked={indeterminate}
              onCheckedChange={setIndeterminate}
            />
            <Switch size="sm" label="Error state" checked={hasError} onCheckedChange={setHasError} />
            <Switch size="sm" label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </>
      }
    >
      <Checkbox
        label="Receive security updates"
        description="Sent only for critical vulnerability advisories."
        size={size}
        checked={checked}
        indeterminate={indeterminate}
        disabled={disabled}
        error={hasError ? 'You must accept to proceed.' : undefined}
        onChange={(e) => {
          setIndeterminate(false)
          setChecked(e.target.checked)
        }}
      />
    </ShowcaseBlock>
  )
}

export function RadioGroupDoc() {
  const [size, setSize] = useState<RadioSize>('md')
  const [orientation, setOrientation] = useState<RadioOrientation>('vertical')
  const [hasError, setHasError] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [value, setValue] = useState('standard')

  const code = `<RadioGroup
  label="Shipping Method"
  value={value}
  onValueChange={setValue}${size !== 'md' ? `\n  size="${size}"` : ''}${orientation !== 'vertical' ? `\n  orientation="${orientation}"` : ''}${hasError ? '\n  error="Select a shipping option."' : ''}${disabled ? '\n  disabled' : ''}
  options={[
    { value: 'standard', label: 'Standard', description: '3–5 business days' },
    { value: 'express', label: 'Express', description: 'Next-day delivery' },
  ]}
/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <OptionChipGroup
            label="Orientation"
            value={orientation}
            options={['vertical', 'horizontal'] as const}
            onChange={setOrientation}
          />
          <div className="space-y-2.5 pt-1">
            <Switch size="sm" label="Error state" checked={hasError} onCheckedChange={setHasError} />
            <Switch size="sm" label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </>
      }
    >
      <RadioGroup
        label="Shipping Method"
        value={value}
        onValueChange={setValue}
        size={size}
        orientation={orientation}
        disabled={disabled}
        error={hasError ? 'Select a shipping option.' : undefined}
        options={[
          { value: 'standard', label: 'Standard', description: '3–5 business days' },
          { value: 'express', label: 'Express', description: 'Next-day delivery' },
        ]}
      />
    </ShowcaseBlock>
  )
}

export function SwitchDoc() {
  const [size, setSize] = useState<SwitchSize>('md')
  const [labelPosition, setLabelPosition] = useState<'right' | 'left'>('right')
  const [checked, setChecked] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = `<Switch
  label="Auto-save workspace"
  description="Persist changes every 5 seconds."
  checked={${checked}}
  onCheckedChange={setChecked}${size !== 'md' ? `\n  size="${size}"` : ''}${labelPosition !== 'right' ? `\n  labelPosition="${labelPosition}"` : ''}${isLoading ? '\n  isLoading' : ''}${hasError ? '\n  error="Failed to update preference."' : ''}${disabled ? '\n  disabled' : ''}
/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <OptionChipGroup
            label="Label Position"
            value={labelPosition}
            options={['right', 'left'] as const}
            onChange={setLabelPosition}
          />
          <div className="space-y-2.5 pt-1">
            <Switch size="sm" label="Loading" checked={isLoading} onCheckedChange={setIsLoading} />
            <Switch size="sm" label="Error state" checked={hasError} onCheckedChange={setHasError} />
            <Switch size="sm" label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </>
      }
    >
      <Switch
        label="Auto-save workspace"
        description="Persist changes every 5 seconds."
        size={size}
        labelPosition={labelPosition}
        checked={checked}
        onCheckedChange={setChecked}
        isLoading={isLoading}
        disabled={disabled}
        error={hasError ? 'Failed to update preference.' : undefined}
      />
    </ShowcaseBlock>
  )
}
