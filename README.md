# Nila UI

An Obsidian & Emerald Mint React + TypeScript + Tailwind CSS v4 Design System and accessible UI component library.

## Features

- **Dark-Mode First Obsidian Surfaces**: Layered `#08090A` canvas, `#101114` elevated surface, `#181A1F` interactive hover, translucent hairline borders, and inner top-edge highlights — with full Daylight mode support.
- **Signature Emerald Mint Accent**: `#34D399` Mint Glow / `#10B981` Emerald Base with `#03140E` deep forest foreground text for WCAG AAA contrast on primary surfaces.
- **High-Craft Signature Components**: `SpotlightCard`, `CommandMenu` (`Cmd+K` / `Ctrl+K`), `StatusIndicator` (14px SVG workflow & priority micro-icons), `InlineEditableText`, and `Kbd`.
- **Complete Core Library**: `Button`, `Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Badge`, `Alert`, `ToastProvider`/`useToast`, `Modal`, `Tooltip`, `Card`, `Tabs`, `Accordion`, `Breadcrumbs`, and `Avatar`.
- **Accessible & Typed**: WAI-ARIA keyboard navigation, focus trapping, and bundled TypeScript `.d.ts` / `.d.cts` declarations.

## Installation

```bash
npm install @your-username/nila-ui react react-dom
```

> **Note:** Update `@your-username` in `package.json` to your npm scope before publishing.

## Quick Start

Import Nila UI design tokens (or CSS bundle) once in your app entry file, then use any component:

```tsx
import '@your-username/nila-ui/tokens.css'
import {
  Button,
  CommandMenu,
  Kbd,
  SpotlightCard,
  StatusIndicator,
  InlineEditableText,
  ToastProvider,
} from '@your-username/nila-ui'
import { useState } from 'react'

export function App() {
  const [commandOpen, setCommandOpen] = useState(false)
  const [title, setTitle] = useState('Ship Nila UI v0.1.0')

  return (
    <ToastProvider>
      <div className="min-h-screen bg-bg-canvas p-8 text-text-primary">
        <SpotlightCard variant="featured" className="max-w-md">
          <div className="flex items-center justify-between">
            <StatusIndicator status="in-progress" />
            <Kbd keys={['⌘', 'K']} />
          </div>

          <div className="mt-3">
            <InlineEditableText value={title} onSave={setTitle} size="h4" />
          </div>

          <div className="mt-4 flex gap-3">
            <Button variant="primary" shortcut={['⌘', 'S']}>
              Save
            </Button>
            <Button variant="outline" onClick={() => setCommandOpen(true)}>
              Open Palette
            </Button>
          </div>
        </SpotlightCard>

        <CommandMenu
          open={commandOpen}
          onOpenChange={setCommandOpen}
          items={[
            {
              id: 'save',
              label: 'Save Changes',
              group: 'Actions',
              shortcut: ['⌘', 'S'],
              onSelect: () => console.log('Saved'),
            },
          ]}
        />
      </div>
    </ToastProvider>
  )
}
```

## Documentation

- [Component Size, Spacing & Usage Guide](./docs/COMPONENT_GUIDE.md) — Exact `sm`/`md`/`lg` dimensions, padding/gap tokens, radius alignment, purpose, where to use, and why to use each component.
- [LLM Reference (`public/llms.txt`)](./public/llms.txt) — Compact token & component API summary for AI coding tools.
- [W3C Design Tokens (`tokens.json`)](./tokens.json) — Machine-readable design token definitions synced with `src/styles/tokens.css`.

## Scripts

- `npm run dev` — Start the interactive Nila UI showcase dev server
- `npm run test` — Run Vitest + Testing Library component and keyboard smoke tests
- `npm run build` — Typecheck and build ESM/CJS library bundles + `.d.ts` declarations into `dist/`
- `npm run build:docs` — Build the static documentation showcase website into `dist-docs/`
- `npm run lint` — Run ESLint across the codebase
