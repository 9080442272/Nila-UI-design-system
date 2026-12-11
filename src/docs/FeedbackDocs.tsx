import { useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  CommandMenu,
  Kbd,
  Modal,
  Switch,
  Tooltip,
  useToast,
  type AlertSize,
  type AlertVariant,
  type BadgeSize,
  type BadgeVariant,
  type CommandMenuSize,
  type KbdSize,
  type KbdVariant,
  type ModalSize,
  type ToastSize,
  type ToastVariant,
  type TooltipPlacement,
  type TooltipSize,
} from '@/components/ui'
import { OptionChipGroup, ShowcaseBlock } from './ShowcaseBlock'

export function BadgeDoc() {
  const [variant, setVariant] = useState<BadgeVariant>('primary')
  const [size, setSize] = useState<BadgeSize>('md')
  const [dot, setDot] = useState(true)
  const [removable, setRemovable] = useState(false)
  const [removed, setRemoved] = useState(false)

  const code = `<Badge variant="${variant}"${size !== 'md' ? ` size="${size}"` : ''}${dot ? ' dot' : ''}${removable ? ' onRemove={() => {}}' : ''}>
  Active Release
</Badge>`

  return (
    <div className="space-y-8">
      <ShowcaseBlock
        title="Interactive Playground"
        code={code}
        controls={
          <>
            <OptionChipGroup
              label="Variant"
              value={variant}
              options={['neutral', 'primary', 'success', 'warning', 'error', 'info', 'outline'] as const}
              onChange={setVariant}
            />
            <OptionChipGroup
              label="Size"
              value={size}
              options={['sm', 'md', 'lg'] as const}
              onChange={setSize}
            />
            <div className="space-y-2.5 pt-1">
              <Switch size="sm" label="Status dot" checked={dot} onCheckedChange={setDot} />
              <Switch
                size="sm"
                label="Removable tag"
                checked={removable}
                onCheckedChange={(v) => {
                  setRemovable(v)
                  setRemoved(false)
                }}
              />
            </div>
          </>
        }
      >
        {removed ? (
          <Button size="sm" variant="outline" onClick={() => setRemoved(false)}>
            Restore Badge
          </Button>
        ) : (
          <Badge
            variant={variant}
            size={size}
            dot={dot}
            onRemove={removable ? () => setRemoved(true) : undefined}
          >
            Active Release
          </Badge>
        )}
      </ShowcaseBlock>

      <ShowcaseBlock
        title="Semantic Palette"
        code={`<Badge variant="neutral">Neutral</Badge>
<Badge variant="primary" dot>Primary</Badge>
<Badge variant="success" dot>Success</Badge>
<Badge variant="warning" dot>Warning</Badge>
<Badge variant="error" dot>Error</Badge>
<Badge variant="info" dot>Info</Badge>
<Badge variant="outline">Outline</Badge>`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="primary" dot>
            Primary
          </Badge>
          <Badge variant="success" dot>
            Success
          </Badge>
          <Badge variant="warning" dot>
            Warning
          </Badge>
          <Badge variant="error" dot>
            Error
          </Badge>
          <Badge variant="info" dot>
            Info
          </Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </ShowcaseBlock>
    </div>
  )
}

export function AlertDoc() {
  const [variant, setVariant] = useState<AlertVariant>('info')
  const [size, setSize] = useState<AlertSize>('md')
  const [dismissible, setDismissible] = useState(true)
  const [withActions, setWithActions] = useState(true)
  const [dismissed, setDismissed] = useState(false)

  const code = `<Alert
  variant="${variant}"${size !== 'md' ? `\n  size="${size}"` : ''}
  title="Token synchronization complete"
  description="Light and dark mode variables are updated across all packages."${dismissible ? '\n  dismissible\n  onDismiss={() => {}}' : ''}${withActions ? '\n  actions={<Button size="sm" variant="outline">View Changelog</Button>}' : ''}
/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Variant"
            value={variant}
            options={['info', 'success', 'warning', 'error', 'neutral'] as const}
            onChange={setVariant}
          />
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <div className="space-y-2.5 pt-1">
            <Switch
              size="sm"
              label="Dismissible"
              checked={dismissible}
              onCheckedChange={(v) => {
                setDismissible(v)
                setDismissed(false)
              }}
            />
            <Switch size="sm" label="With action" checked={withActions} onCheckedChange={setWithActions} />
          </div>
        </>
      }
    >
      <div className="w-full max-w-lg">
        {dismissed ? (
          <div className="flex justify-center">
            <Button size="sm" variant="outline" onClick={() => setDismissed(false)}>
              Show Alert Again
            </Button>
          </div>
        ) : (
          <Alert
            variant={variant}
            size={size}
            title="Token synchronization complete"
            description="Light and dark mode variables are updated across all packages."
            dismissible={dismissible}
            onDismiss={() => setDismissed(true)}
            actions={
              withActions ? (
                <Button size="sm" variant="outline">
                  View Changelog
                </Button>
              ) : undefined
            }
          />
        )}
      </div>
    </ShowcaseBlock>
  )
}

export function ToastDoc() {
  const [variant, setVariant] = useState<ToastVariant>('success')
  const [size, setSize] = useState<ToastSize>('md')
  const [withAction, setWithAction] = useState(true)
  const { toast, dismissAll } = useToast()

  const code = `const { toast } = useToast()

toast({
  title: 'Deployment complete',
  description: 'Production build is live.',
  variant: '${variant}',${size !== 'md' ? `\n  size: '${size}',` : ''}${withAction ? "\n  action: { label: 'Undo', onClick: () => {} }," : ''}
})`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      description="Triggers live portal-rendered notifications with hover/focus timer pause and Escape support."
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Variant"
            value={variant}
            options={['info', 'success', 'warning', 'error', 'neutral'] as const}
            onChange={setVariant}
          />
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <div className="pt-1">
            <Switch size="sm" label="Include action" checked={withAction} onCheckedChange={setWithAction} />
          </div>
        </>
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <Button
          onClick={() =>
            toast({
              title: 'Deployment complete',
              description: 'Production build is live.',
              variant,
              size,
              action: withAction ? { label: 'Undo', onClick: () => {} } : undefined,
            })
          }
        >
          Trigger Toast
        </Button>
        <Button variant="ghost" onClick={dismissAll}>
          Clear All
        </Button>
      </div>
    </ShowcaseBlock>
  )
}

export function ModalDoc() {
  const [open, setOpen] = useState(false)
  const [size, setSize] = useState<ModalSize>('md')
  const [closeOnOverlayClick, setCloseOnOverlayClick] = useState(true)
  const [showCloseButton, setShowCloseButton] = useState(true)

  const code = `<Modal
  open={open}
  onClose={() => setOpen(false)}${size !== 'md' ? `\n  size="${size}"` : ''}${!closeOnOverlayClick ? '\n  closeOnOverlayClick={false}' : ''}${!showCloseButton ? '\n  showCloseButton={false}' : ''}
  title="Archive Design System"
  description="This action moves the package to read-only archive storage."
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="primary" onClick={() => setOpen(false)}>Confirm</Button>
    </>
  }
>
  <p>Keyboard focus stays trapped inside until closed with Escape or Cancel.</p>
</Modal>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      description="Tests focus trapping, Escape dismissal, and focus restoration to the trigger."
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
              label="Close on backdrop click"
              checked={closeOnOverlayClick}
              onCheckedChange={setCloseOnOverlayClick}
            />
            <Switch
              size="sm"
              label="Show close button"
              checked={showCloseButton}
              onCheckedChange={setShowCloseButton}
            />
          </div>
        </>
      }
    >
      <Button onClick={() => setOpen(true)}>Open Modal Dialog</Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        size={size}
        closeOnOverlayClick={closeOnOverlayClick}
        showCloseButton={showCloseButton}
        title="Archive Design System"
        description="This action moves the package to read-only archive storage."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-body text-text-secondary">
          Keyboard focus stays trapped inside while open, and pressing{' '}
          <code className="font-code">Escape</code> returns focus to the trigger button.
        </p>
      </Modal>
    </ShowcaseBlock>
  )
}

export function TooltipDoc() {
  const [placement, setPlacement] = useState<TooltipPlacement>('top')
  const [size, setSize] = useState<TooltipSize>('md')
  const [disabled, setDisabled] = useState(false)

  const code = `<Tooltip
  content="Keyboard focus & hover tooltip"
  placement="${placement}"${size !== 'md' ? `\n  size="${size}"` : ''}${disabled ? '\n  disabled' : ''}
>
  <Button variant="outline">Hover or Focus Me</Button>
</Tooltip>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Placement"
            value={placement}
            options={['top', 'bottom', 'left', 'right'] as const}
            onChange={setPlacement}
          />
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <div className="pt-1">
            <Switch size="sm" label="Disabled" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </>
      }
    >
      <Tooltip
        content="Keyboard focus & hover tooltip"
        placement={placement}
        size={size}
        disabled={disabled}
      >
        <Button variant="outline">Hover or Focus Me</Button>
      </Tooltip>
    </ShowcaseBlock>
  )
}

export function KbdDoc() {
  const [variant, setVariant] = useState<KbdVariant>('default')
  const [size, setSize] = useState<KbdSize>('md')

  const code = `<Kbd variant="${variant}"${size !== 'md' ? ` size="${size}"` : ''} keys={['⌘', 'K']} />`

  return (
    <div className="space-y-8">
      <ShowcaseBlock
        title="Interactive Playground"
        code={code}
        controls={
          <>
            <OptionChipGroup
              label="Variant"
              value={variant}
              options={['default', 'subtle', 'brand'] as const}
              onChange={setVariant}
            />
            <OptionChipGroup
              label="Size"
              value={size}
              options={['sm', 'md', 'lg'] as const}
              onChange={setSize}
            />
          </>
        }
      >
        <Kbd variant={variant} size={size} keys={['⌘', 'K']} />
      </ShowcaseBlock>

      <ShowcaseBlock
        title="Integrated in Buttons & Inputs"
        code={`<Button variant="primary" shortcut={['⌘', 'Enter']}>Publish</Button>
<Button variant="outline" shortcut="G">Go to Issue</Button>`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" shortcut={['⌘', '↵']}>
            Publish
          </Button>
          <Button variant="outline" shortcut="G">
            Go to Issue
          </Button>
        </div>
      </ShowcaseBlock>
    </div>
  )
}

export function CommandMenuDoc() {
  const [open, setOpen] = useState(false)
  const [size, setSize] = useState<CommandMenuSize>('md')
  const { toast } = useToast()

  const code = `<CommandMenu
  open={open}
  onOpenChange={setOpen}${size !== 'md' ? `\n  size="${size}"` : ''}
  items={[
    {
      id: 'new-issue',
      label: 'Create New Issue',
      description: 'Open the issue composer',
      group: 'Workspace',
      shortcut: ['C'],
      onSelect: () => {},
    },
    {
      id: 'toggle-theme',
      label: 'Toggle Color Theme',
      group: 'Preferences',
      shortcut: ['⌘', 'T'],
      onSelect: () => {},
    },
  ]}
/>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      description="Glassmorphic command palette supporting Cmd+K / Ctrl+K, live filtering, and arrow navigation."
      code={code}
      controls={
        <OptionChipGroup
          label="Size"
          value={size}
          options={['sm', 'md', 'lg'] as const}
          onChange={setSize}
        />
      }
    >
      <Button variant="outline" shortcut={['⌘', 'K']} onClick={() => setOpen(true)}>
        Open Command Menu
      </Button>

      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        size={size}
        enableShortcut={false}
        items={[
          {
            id: 'new-issue',
            label: 'Create New Issue',
            description: 'Open the issue composer',
            group: 'Workspace',
            shortcut: ['C'],
            onSelect: () =>
              toast({ title: 'Action executed', description: 'Create New Issue', variant: 'info' }),
          },
          {
            id: 'copy-tokens',
            label: 'Copy Design Tokens',
            description: 'Copy obsidian CSS variables to clipboard',
            group: 'Workspace',
            shortcut: ['⌘', '⇧', 'C'],
            onSelect: () =>
              toast({ title: 'Tokens copied', description: 'Obsidian tokens ready.', variant: 'success' }),
          },
          {
            id: 'toggle-theme',
            label: 'Toggle Color Theme',
            description: 'Switch between Obsidian Dark and Daylight',
            group: 'Preferences',
            shortcut: ['⌘', 'T'],
            onSelect: () =>
              toast({ title: 'Theme toggled', description: 'Theme preference updated.', variant: 'neutral' }),
          },
        ]}
      />
    </ShowcaseBlock>
  )
}
