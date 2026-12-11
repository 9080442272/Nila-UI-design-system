import { Badge, Card, CardBody, CardHeader, CardTitle, useToast } from '@/components/ui'
import { CopyCodeButton, ShowcaseBlock } from './ShowcaseBlock'

const PRIMARY_PALETTE = [
  { shade: '50', hex: '#ecfdf5', cls: 'bg-primary-50 text-neutral-950' },
  { shade: '100', hex: '#d1fae5', cls: 'bg-primary-100 text-neutral-950' },
  { shade: '200', hex: '#a7f3d0', cls: 'bg-primary-200 text-neutral-950' },
  { shade: '300', hex: '#6ee7b7', cls: 'bg-primary-300 text-neutral-950' },
  { shade: '400', hex: '#34d399', cls: 'bg-primary-400 text-primary-950' },
  { shade: '500', hex: '#10b981', cls: 'bg-primary-500 text-primary-950' },
  { shade: '600', hex: '#059669', cls: 'bg-primary-600 text-neutral-0' },
  { shade: '700', hex: '#047857', cls: 'bg-primary-700 text-neutral-0' },
  { shade: '800', hex: '#065f46', cls: 'bg-primary-800 text-neutral-0' },
  { shade: '900', hex: '#064e3b', cls: 'bg-primary-900 text-neutral-0' },
]

const NEUTRAL_PALETTE = [
  { shade: '50', hex: '#f7f8f8', cls: 'bg-neutral-50 text-neutral-950 border border-border-subtle' },
  { shade: '100', hex: '#e5e7eb', cls: 'bg-neutral-100 text-neutral-950' },
  { shade: '200', hex: '#c8ccd4', cls: 'bg-neutral-200 text-neutral-950' },
  { shade: '300', hex: '#9da3ae', cls: 'bg-neutral-300 text-neutral-950' },
  { shade: '400', hex: '#7c828d', cls: 'bg-neutral-400 text-neutral-0' },
  { shade: '500', hex: '#5a5f6a', cls: 'bg-neutral-500 text-neutral-0' },
  { shade: '600', hex: '#3d414a', cls: 'bg-neutral-600 text-neutral-0' },
  { shade: '700', hex: '#262930', cls: 'bg-neutral-700 text-neutral-0' },
  { shade: '800', hex: '#181a1f', cls: 'bg-neutral-800 text-neutral-0 border border-border-subtle' },
  { shade: '900', hex: '#101114', cls: 'bg-neutral-900 text-neutral-0 border border-border-subtle' },
]

const SEMANTIC_COLORS = [
  {
    name: 'Success',
    token: '--ds-success',
    solidCls: 'bg-success text-success-foreground',
    subtleCls: 'bg-success-subtle text-success-text border border-success-border',
  },
  {
    name: 'Warning',
    token: '--ds-warning',
    solidCls: 'bg-warning text-warning-foreground',
    subtleCls: 'bg-warning-subtle text-warning-text border border-warning-border',
  },
  {
    name: 'Error',
    token: '--ds-error',
    solidCls: 'bg-error text-error-foreground',
    subtleCls: 'bg-error-subtle text-error-text border border-error-border',
  },
  {
    name: 'Info',
    token: '--ds-info',
    solidCls: 'bg-info text-info-foreground',
    subtleCls: 'bg-info-subtle text-info-text border border-info-border',
  },
]

const TYPE_SCALE = [
  {
    name: 'Display',
    cls: 'text-display',
    spec: '48px / 1.1 / -0.025em / 700',
    sample: 'Design System',
  },
  {
    name: 'H1',
    cls: 'text-h1',
    spec: '36px / 1.2 / -0.02em / 700',
    sample: 'Heading Level One',
  },
  {
    name: 'H2',
    cls: 'text-h2',
    spec: '30px / 1.25 / -0.015em / 600',
    sample: 'Heading Level Two',
  },
  {
    name: 'H3',
    cls: 'text-h3',
    spec: '24px / 1.3 / -0.01em / 600',
    sample: 'Heading Level Three',
  },
  {
    name: 'H4',
    cls: 'text-h4',
    spec: '20px / 1.35 / -0.005em / 600',
    sample: 'Heading Level Four',
  },
  {
    name: 'Body',
    cls: 'text-body',
    spec: '16px / 1.5 / 0em / 400',
    sample: 'Clean, accessible UI copy built on Inter with balanced vertical rhythm.',
  },
  {
    name: 'Small',
    cls: 'text-small text-text-secondary',
    spec: '14px / 1.45 / 0em / 400',
    sample: 'Supporting metadata, labels, and helper descriptions.',
  },
  {
    name: 'Code',
    cls: 'font-code bg-bg-muted px-2 py-1 rounded-sm',
    spec: '14px / 1.5 / JetBrains Mono',
    sample: 'const primary = "var(--ds-brand)";',
  },
]

const SPACING_TOKENS = [
  { token: '1', px: '4px', rem: '0.25rem', widthCls: 'w-1' },
  { token: '2', px: '8px', rem: '0.5rem', widthCls: 'w-2' },
  { token: '3', px: '12px', rem: '0.75rem', widthCls: 'w-3' },
  { token: '4', px: '16px', rem: '1rem', widthCls: 'w-4' },
  { token: '6', px: '24px', rem: '1.5rem', widthCls: 'w-6' },
  { token: '8', px: '32px', rem: '2rem', widthCls: 'w-8' },
  { token: '12', px: '48px', rem: '3rem', widthCls: 'w-12' },
  { token: '16', px: '64px', rem: '4rem', widthCls: 'w-16' },
  { token: '24', px: '96px', rem: '6rem', widthCls: 'w-24' },
]

export function ColorsDoc() {
  const { toast } = useToast()

  const copyToken = async (tokenName: string) => {
    try {
      await navigator.clipboard.writeText(tokenName)
      toast({ title: 'Token copied', description: tokenName, variant: 'info', duration: 2200 })
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Obsidian Surface Depth &amp; Highlights</CardTitle>
            <p className="mt-1 text-small text-text-secondary">
              Layered background tokens (<code className="font-code">#08090A</code> base &rarr;{' '}
              <code className="font-code">#101114</code> elevated &rarr;{' '}
              <code className="font-code">#181A1F</code> hover) with translucent hairline borders and
              inner top-edge highlights.
            </p>
          </div>
          <Badge variant="primary">Dark-First</Badge>
        </CardHeader>
        <CardBody>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-border-subtle bg-bg-canvas p-4">
              <p className="text-small font-semibold text-text-primary">Canvas Base</p>
              <p className="mt-1 font-code text-[12px] text-text-muted">--ds-bg-canvas (#08090A)</p>
            </div>
            <div className="rounded-lg border border-border-default bg-bg-surface p-4 shadow-highlight-subtle">
              <p className="text-small font-semibold text-text-primary">Elevated Surface</p>
              <p className="mt-1 font-code text-[12px] text-text-muted">--ds-bg-surface (#101114)</p>
            </div>
            <div className="rounded-lg border border-border-strong bg-bg-muted p-4 shadow-highlight">
              <p className="text-small font-semibold text-text-primary">Interactive Hover</p>
              <p className="mt-1 font-code text-[12px] text-text-muted">--ds-bg-muted (#181A1F)</p>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Primary Brand Palette (Nila UI Emerald Mint 50–900)</CardTitle>
            <p className="mt-1 text-small text-text-secondary">
              Centered on <code className="font-code">#34D399</code> Mint Glow &amp;{' '}
              <code className="font-code">#10B981</code> Emerald Base with{' '}
              <code className="font-code">#03140E</code> WCAG AAA foreground text.
            </p>
          </div>
          <Badge variant="primary">Emerald Mint</Badge>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
            {PRIMARY_PALETTE.map((item) => (
              <button
                key={item.shade}
                type="button"
                onClick={() => copyToken(`bg-primary-${item.shade}`)}
                className={`group flex h-20 flex-col justify-between rounded-md p-2.5 text-left shadow-xs transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus ${item.cls}`}
              >
                <span className="text-small font-semibold">{item.shade}</span>
                <span className="font-code text-[11px] opacity-85">{item.hex}</span>
              </button>
            ))}
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Neutral Gray Scale (50–900)</CardTitle>
            <p className="mt-1 text-small text-text-secondary">
              Foundational Slate neutrals powering Light &amp; Dark surface tokens.
            </p>
          </div>
          <Badge variant="neutral">Slate</Badge>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
            {NEUTRAL_PALETTE.map((item) => (
              <button
                key={item.shade}
                type="button"
                onClick={() => copyToken(`bg-neutral-${item.shade}`)}
                className={`flex h-20 flex-col justify-between rounded-md p-2.5 text-left shadow-xs transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus ${item.cls}`}
              >
                <span className="text-small font-semibold">{item.shade}</span>
                <span className="font-code text-[11px] opacity-85">{item.hex}</span>
              </button>
            ))}
          </div>
        </CardBody>
      </Card>

      <ShowcaseBlock
        title="Semantic Colors (Light & Dark Adaptive)"
        description="Theme-aware status tokens engineered for WCAG AA >= 4.5:1 contrast."
        code={`<div className="bg-success text-success-foreground">Success</div>
<div className="bg-success-subtle text-success-text border border-success-border">Subtle</div>
<div className="bg-warning text-warning-foreground">Warning</div>
<div className="bg-error text-error-foreground">Error</div>
<div className="bg-info text-info-foreground">Info</div>`}
        previewClassName="block"
      >
        <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SEMANTIC_COLORS.map((item) => (
            <div
              key={item.name}
              className="space-y-2.5 rounded-lg border border-border-subtle bg-bg-surface p-4 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-small font-semibold text-text-primary">{item.name}</span>
                <code className="font-code text-[11px] text-text-muted">{item.token}</code>
              </div>
              <div className={`rounded-md px-3 py-2 text-small font-semibold ${item.solidCls}`}>
                Solid Fill
              </div>
              <div className={`rounded-md px-3 py-2 text-small font-medium ${item.subtleCls}`}>
                Subtle Surface
              </div>
            </div>
          ))}
        </div>
      </ShowcaseBlock>
    </div>
  )
}

export function TypographyDoc() {
  return (
    <ShowcaseBlock
      title="Type Scale"
      description="Inter font family for UI text and JetBrains Mono for code blocks."
      code={`<h1 className="text-display">Design System</h1>
<h2 className="text-h1">Heading Level One</h2>
<p className="text-body text-text-secondary">Body copy</p>
<p className="text-small text-text-muted">Helper text</p>
<code className="font-code">const token = "var(--ds-brand)";</code>`}
      previewClassName="block bg-bg-surface"
    >
      <div className="w-full divide-y divide-border-subtle">
        {TYPE_SCALE.map((item) => (
          <div
            key={item.name}
            className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <div className="w-48 shrink-0">
              <p className="text-small font-semibold text-text-primary">{item.name}</p>
              <p className="font-code text-[12px] text-text-muted">{item.spec}</p>
            </div>
            <div className="min-w-0 flex-1">
              <span className={item.cls}>{item.sample}</span>
            </div>
          </div>
        ))}
      </div>
    </ShowcaseBlock>
  )
}

export function SpacingDoc() {
  const radiusSnippet = `<div className="rounded-sm">sm (4px)</div>
<div className="rounded-md">md (8px)</div>
<div className="rounded-lg">lg (12px)</div>
<div className="rounded-full">full (9999px)</div>`

  const shadowSnippet = `<div className="shadow-xs">xs</div>
<div className="shadow-sm">sm</div>
<div className="shadow-md">md</div>
<div className="shadow-lg">lg</div>
<div className="shadow-xl">xl</div>`

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>4px / 8px Grid Spacing Scale</CardTitle>
            <p className="mt-1 text-small text-text-secondary">
              Base unit <code className="font-code">--ds-space-unit: 0.25rem</code> (4px).
            </p>
          </div>
          <CopyCodeButton code={`<div className="p-4 gap-2 mb-6">4px/8px grid spacing</div>`} />
        </CardHeader>
        <CardBody className="space-y-3">
          {SPACING_TOKENS.map((sp) => (
            <div key={sp.token} className="flex items-center gap-4">
              <div className="w-28 shrink-0 font-code text-[12px] text-text-secondary">
                space-{sp.token} ({sp.px})
              </div>
              <div className="flex-1">
                <div className={`h-4 rounded-sm bg-brand ${sp.widthCls}`} />
              </div>
              <span className="font-code text-[12px] text-text-muted">{sp.rem}</span>
            </div>
          ))}
        </CardBody>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <ShowcaseBlock
          title="Border Radius Tokens"
          code={radiusSnippet}
          previewClassName="justify-start"
        >
          <div className="flex flex-wrap items-center gap-4">
            {(['sm', 'md', 'lg', 'full'] as const).map((r) => (
              <div
                key={r}
                className={`flex h-16 w-20 items-center justify-center border border-border-default bg-bg-surface text-small font-medium shadow-xs rounded-${r}`}
              >
                {r}
              </div>
            ))}
          </div>
        </ShowcaseBlock>

        <ShowcaseBlock
          title="Elevation Shadows"
          code={shadowSnippet}
          previewClassName="justify-start"
        >
          <div className="flex flex-wrap items-center gap-4">
            {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((sh) => (
              <div
                key={sh}
                className={`flex h-16 w-16 items-center justify-center rounded-md border border-border-subtle bg-bg-surface-elevated text-small font-medium shadow-${sh}`}
              >
                {sh}
              </div>
            ))}
          </div>
        </ShowcaseBlock>
      </div>
    </div>
  )
}
