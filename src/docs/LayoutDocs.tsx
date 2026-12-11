import { useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarGroup,
  Breadcrumbs,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  type AccordionSize,
  type AccordionType,
  type AccordionVariant,
  type AvatarShape,
  type AvatarSize,
  type AvatarStatus,
  type BreadcrumbsSize,
  type CardSize,
  type CardVariant,
  type TabsOrientation,
  type TabsSize,
  type TabsVariant,
} from '@/components/ui'
import { OptionChipGroup, ShowcaseBlock } from './ShowcaseBlock'

export function CardDoc() {
  const [variant, setVariant] = useState<CardVariant>('default')
  const [size, setSize] = useState<CardSize>('md')
  const [withFooter, setWithFooter] = useState(true)

  const code = `<Card variant="${variant}"${size !== 'md' ? ` size="${size}"` : ''}>
  <CardHeader>
    <CardTitle>Design Tokens</CardTitle>
    <CardDescription>Semantic variables for theme consistency.</CardDescription>
  </CardHeader>
  <CardBody>
    Cards organize related actions and content into clear visual surfaces.
  </CardBody>${withFooter ? `\n  <CardFooter>\n    <span className="text-small text-text-muted">Updated 2m ago</span>\n    <Button size="sm" variant="outline">Inspect</Button>\n  </CardFooter>` : ''}
</Card>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Variant"
            value={variant}
            options={['default', 'elevated', 'outlined', 'interactive'] as const}
            onChange={setVariant}
          />
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <div className="pt-1">
            <Switch size="sm" label="Include footer" checked={withFooter} onCheckedChange={setWithFooter} />
          </div>
        </>
      }
    >
      <div className="w-full max-w-md">
        <Card variant={variant} size={size}>
          <CardHeader>
            <CardTitle>Design Tokens</CardTitle>
            <CardDescription>Semantic variables for theme consistency.</CardDescription>
          </CardHeader>
          <CardBody>
            Cards organize related actions and content into clear visual surfaces.
          </CardBody>
          {withFooter && (
            <CardFooter>
              <span className="text-small text-text-muted">Updated 2m ago</span>
              <Button size="sm" variant="outline">
                Inspect
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </ShowcaseBlock>
  )
}

export function TabsDoc() {
  const [variant, setVariant] = useState<TabsVariant>('underline')
  const [size, setSize] = useState<TabsSize>('md')
  const [orientation, setOrientation] = useState<TabsOrientation>('horizontal')

  const code = `<Tabs defaultValue="overview" variant="${variant}"${size !== 'md' ? ` size="${size}"` : ''}${orientation !== 'horizontal' ? ` orientation="${orientation}"` : ''}>
  <TabsList aria-label="Account sections">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="tokens">Tokens</TabsTrigger>
    <TabsTrigger value="a11y">Accessibility</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Overview content</TabsContent>
  <TabsContent value="tokens">Token mapping details</TabsContent>
  <TabsContent value="a11y">Keyboard and WCAG AA notes</TabsContent>
</Tabs>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      description="Use Arrow keys, Home, and End to move focus across tabs."
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Variant"
            value={variant}
            options={['underline', 'pills', 'enclosed'] as const}
            onChange={setVariant}
          />
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <OptionChipGroup
            label="Orientation"
            value={orientation}
            options={['horizontal', 'vertical'] as const}
            onChange={setOrientation}
          />
        </>
      }
    >
      <div className="w-full max-w-lg rounded-lg border border-border-subtle bg-bg-surface p-5 shadow-xs">
        <Tabs defaultValue="overview" variant={variant} size={size} orientation={orientation}>
          <TabsList aria-label="Account sections">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
            <TabsTrigger value="a11y">Accessibility</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="text-small text-text-secondary">
            Modular components built from foundational CSS variables and Tailwind utilities.
          </TabsContent>
          <TabsContent value="tokens" className="text-small text-text-secondary">
            Supports Light and Dark semantic tokens via <code className="font-code">.dark</code>.
          </TabsContent>
          <TabsContent value="a11y" className="text-small text-text-secondary">
            Full roving tabindex, ARIA selected/controls linking, and arrow-key navigation.
          </TabsContent>
        </Tabs>
      </div>
    </ShowcaseBlock>
  )
}

export function AccordionDoc() {
  const [variant, setVariant] = useState<AccordionVariant>('bordered')
  const [size, setSize] = useState<AccordionSize>('md')
  const [type, setType] = useState<AccordionType>('single')

  const code = `<Accordion type="${type}" variant="${variant}"${size !== 'md' ? ` size="${size}"` : ''} defaultValue="item-1">
  <AccordionItem value="item-1">
    <AccordionTrigger>How are themes switched?</AccordionTrigger>
    <AccordionContent>
      Toggle the .dark class on the root element to switch semantic CSS variables.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Is keyboard navigation supported?</AccordionTrigger>
    <AccordionContent>
      Use ArrowUp, ArrowDown, Home, and End across triggers, and Enter/Space to toggle.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

  return (
    <ShowcaseBlock
      title="Interactive Playground"
      code={code}
      controls={
        <>
          <OptionChipGroup
            label="Variant"
            value={variant}
            options={['bordered', 'default', 'separated'] as const}
            onChange={setVariant}
          />
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <OptionChipGroup
            label="Expansion Type"
            value={type}
            options={['single', 'multiple'] as const}
            onChange={setType}
          />
        </>
      }
    >
      <div className="w-full max-w-lg">
        <Accordion type={type} variant={variant} size={size} defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>How are themes switched?</AccordionTrigger>
            <AccordionContent>
              Toggle the <code className="font-code">.dark</code> class on the root element to
              switch semantic CSS variables.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is keyboard navigation supported?</AccordionTrigger>
            <AccordionContent>
              Use ArrowUp, ArrowDown, Home, and End across triggers, and Enter or Space to toggle.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" disabled>
            <AccordionTrigger>Disabled item</AccordionTrigger>
            <AccordionContent>Disabled content.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </ShowcaseBlock>
  )
}

export function BreadcrumbsDoc() {
  const [size, setSize] = useState<BreadcrumbsSize>('md')
  const [collapsed, setCollapsed] = useState(false)
  const [customSeparator, setCustomSeparator] = useState(false)

  const code = `<Breadcrumbs${size !== 'md' ? `\n  size="${size}"` : ''}${collapsed ? '\n  maxItems={3}' : ''}${customSeparator ? '\n  separator="/"' : ''}
  items={[
    { label: 'Home', href: '#' },
    { label: 'Workspace', href: '#' },
    { label: 'Design System', href: '#' },
    { label: 'Breadcrumbs', current: true },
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
          <div className="space-y-2.5 pt-1">
            <Switch size="sm" label="Collapse long path" checked={collapsed} onCheckedChange={setCollapsed} />
            <Switch
              size="sm"
              label="Slash separator"
              checked={customSeparator}
              onCheckedChange={setCustomSeparator}
            />
          </div>
        </>
      }
    >
      <div className="w-full max-w-lg rounded-md border border-border-subtle bg-bg-surface p-4 shadow-xs">
        <Breadcrumbs
          size={size}
          maxItems={collapsed ? 3 : undefined}
          separator={customSeparator ? <span className="text-text-muted">/</span> : undefined}
          items={[
            { label: 'Home', href: '#breadcrumbs' },
            { label: 'Workspace', href: '#breadcrumbs' },
            { label: 'Design System', href: '#breadcrumbs' },
            { label: 'Breadcrumbs', current: true },
          ]}
        />
      </div>
    </ShowcaseBlock>
  )
}

export function AvatarDoc() {
  const [size, setSize] = useState<AvatarSize>('md')
  const [shape, setShape] = useState<AvatarShape>('circle')
  const [status, setStatus] = useState<AvatarStatus | 'none'>('online')
  const [mode, setMode] = useState<'initials' | 'icon'>('initials')

  const code = `<Avatar${mode === 'initials' ? '\n  name="Ada Lovelace"' : ''}${size !== 'md' ? `\n  size="${size}"` : ''}${shape !== 'circle' ? `\n  shape="${shape}"` : ''}${status !== 'none' ? `\n  status="${status}"` : ''}
/>`

  return (
    <div className="space-y-8">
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
              label="Shape"
              value={shape}
              options={['circle', 'rounded'] as const}
              onChange={setShape}
            />
            <OptionChipGroup
              label="Status"
              value={status}
              options={['online', 'away', 'busy', 'offline', 'none'] as const}
              onChange={setStatus}
            />
            <OptionChipGroup
              label="Fallback"
              value={mode}
              options={['initials', 'icon'] as const}
              onChange={setMode}
            />
          </>
        }
      >
        <Avatar
          name={mode === 'initials' ? 'Ada Lovelace' : undefined}
          size={size}
          shape={shape}
          status={status === 'none' ? undefined : status}
        />
      </ShowcaseBlock>

      <ShowcaseBlock
        title="Avatar Group"
        code={`<AvatarGroup max={3}>
  <Avatar name="Ada Lovelace" />
  <Avatar name="Grace Hopper" />
  <Avatar name="Alan Turing" />
  <Avatar name="Margaret Hamilton" />
</AvatarGroup>`}
      >
        <AvatarGroup max={3}>
          <Avatar name="Ada Lovelace" />
          <Avatar name="Grace Hopper" />
          <Avatar name="Alan Turing" />
          <Avatar name="Margaret Hamilton" />
        </AvatarGroup>
      </ShowcaseBlock>
    </div>
  )
}
