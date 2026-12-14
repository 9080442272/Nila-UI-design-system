import type { DocItemId } from './types'

export interface SizeSpecRow {
  size: string
  dimensions: string
  spacing: string
  typographyRadius: string
}

export interface ComponentSpec {
  id: DocItemId
  componentName: string
  purpose: string
  whereToUse: string[]
  whyToUse: string
  spacingTip: string
  radiusToken: string
  defaultSize: string
  sizes: SizeSpecRow[]
}

export const COMPONENT_SPECS: Partial<Record<DocItemId, ComponentSpec>> = {
  'signature-craft': {
    id: 'signature-craft',
    componentName: 'Signature Craft & Kbd',
    purpose:
      'Provides Nila UI’s tactile dark-mode primitives—monospace Kbd keycaps, .bg-noise texture, 1px hairline top highlights, and animated conic emerald borders.',
    whereToUse: [
      'Shortcut hints inside Buttons, Inputs, DatePickers, CommandMenu rows, and DataTable bulk bars',
      'Hero highlight cards and flagship workspace toolbars',
      'Dense keyboard-driven productivity headers',
    ],
    whyToUse:
      'Surfaces keyboard shortcuts organically using --ds-font-mono while 0.02-opacity SVG noise and inset top highlights create layered depth without heavy drop shadows.',
    spacingTip:
      'Group multi-key combinations with gap-1 (4px) inside Kbd and leave pr-14/pr-16/pr-20 right padding inside Inputs so keycaps never overlap text.',
    radiusToken: 'rounded-[4px] / rounded-sm',
    defaultSize: 'md (22px height)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'min-w-4.5 h-4.5 (18px)',
        spacing: 'px-1 (4px) · combo gap-1',
        typographyRadius: '10px mono · rounded-[4px]',
      },
      {
        size: 'md',
        dimensions: 'min-w-5.5 h-5.5 (22px)',
        spacing: 'px-1.5 (6px) · combo gap-1',
        typographyRadius: '11px mono · rounded-sm (4px)',
      },
      {
        size: 'lg',
        dimensions: 'min-w-6.5 h-6.5 (26px)',
        spacing: 'px-2 (8px) · combo gap-1',
        typographyRadius: '12px mono · rounded-sm (4px)',
      },
    ],
  },

  'spotlight-card': {
    id: 'spotlight-card',
    componentName: 'SpotlightCard',
    purpose:
      'Cursor-reactive obsidian surface container that illuminates a radial Emerald Mint surface glow and 1px translucent border highlight on pointer movement.',
    whereToUse: [
      '4-column hero pillar & capability grids',
      'Featured pricing plans or upgrade callouts (variant="featured")',
      'Interactive dashboard KPI or quick-launch tiles',
    ],
    whyToUse:
      'Draws visual focus using CSS custom properties and a 6s @property rotating conic-gradient emerald border without runtime animation libraries.',
    spacingTip:
      'Arrange multiple SpotlightCards in grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 with gap-4 (16px) and match internal content stacks to space-y-2.5 or space-y-4.',
    radiusToken: 'rounded-xl (16px)',
    defaultSize: 'md (24px padding)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Fluid width · 1px hairline border',
        spacing: 'p-4 (16px inner padding)',
        typographyRadius: 'rounded-xl (16px) · .bg-noise',
      },
      {
        size: 'md',
        dimensions: 'Fluid width · 1px hairline border',
        spacing: 'p-6 (24px inner padding)',
        typographyRadius: 'rounded-xl (16px) · .bg-noise',
      },
      {
        size: 'lg',
        dimensions: 'Fluid width · 1px hairline border',
        spacing: 'p-8 (32px inner padding)',
        typographyRadius: 'rounded-xl (16px) · .bg-noise',
      },
    ],
  },

  'status-indicator': {
    id: 'status-indicator',
    componentName: 'StatusIndicator',
    purpose:
      'Custom 14px SVG micro-icon primitive communicating workflow stage (backlog, todo, in-progress, done, canceled) and priority level (low, medium, high, urgent).',
    whereToUse: [
      'DataTable status and priority columns',
      'KanbanBoard column headers and issue card metadata rows',
      'Issue detail headers, drawers, and CommandMenu metadata',
    ],
    whyToUse:
      'Scannable at 12–16px scale with crisp geometric SVG paths and calibrated semantic glow instead of ambiguous plain colored dots.',
    spacingTip:
      'Use size="sm" inside dense table cells and Kanban card headers; enable showLabel={false} when paired next to an issue key like NIL-201.',
    radiusToken: 'rounded-full (interactive pill)',
    defaultSize: 'md (14px icon)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Icon 12×12px (h-3 w-3)',
        spacing: 'gap-1.5 (6px) · interactive px-2 py-0.5',
        typographyRadius: '12px font · rounded-full',
      },
      {
        size: 'md',
        dimensions: 'Icon 14×14px (h-3.5 w-3.5)',
        spacing: 'gap-2 (8px) · interactive px-2.5 py-1',
        typographyRadius: 'text-small (13px) · rounded-full',
      },
      {
        size: 'lg',
        dimensions: 'Icon 16×16px (h-4 w-4)',
        spacing: 'gap-2 (8px) · interactive px-3 py-1',
        typographyRadius: 'text-body (15px) · rounded-full',
      },
    ],
  },

  'inline-editable': {
    id: 'inline-editable',
    componentName: 'InlineEditableText',
    purpose:
      'Click-to-edit inline text button that transitions into an auto-focused borderless input and commits on Enter or blur (Escape cancels).',
    whereToUse: [
      'Editable task titles directly on KanbanBoard cards',
      'Page, project, or workspace document headings',
      'Quick sidebar item or list row renames',
    ],
    whyToUse:
      'Eliminates modal or drawer round-trips for single-field edits while matching typography sizes across display and edit modes to prevent layout shift.',
    spacingTip:
      'Wrap inside -mx-2 when aligning its px-2 button padding flush with surrounding text blocks (as used inside KanbanBoard cards).',
    radiusToken: 'rounded-md (8px)',
    defaultSize: 'md (15px body)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Inline button/input · auto width',
        spacing: 'px-2 py-1 · gap-2 hint',
        typographyRadius: 'text-small (13px) · rounded-md',
      },
      {
        size: 'md',
        dimensions: 'Inline button/input · auto width',
        spacing: 'px-2 py-1 · gap-2 hint',
        typographyRadius: 'text-body (15px) · rounded-md',
      },
      {
        size: 'lg / h4 / h3',
        dimensions: 'Heading-scale inline input',
        spacing: 'px-2 py-1 · gap-2 hint',
        typographyRadius: 'text-h4 (18px) / text-h3 (22px) · rounded-md',
      },
    ],
  },

  'data-table': {
    id: 'data-table',
    componentName: 'DataTable',
    purpose:
      'Keyboard-accessible structured data grid with sortable columns (aria-sort), live search filtering, Emerald Mint row selection, and a floating bulk-action bar.',
    whereToUse: [
      'Issue trackers, sprint backlogs, and audit logs',
      'Team member rosters, API keys, and billing/invoice tables',
      'Any multi-row dataset needing bulk state transitions',
    ],
    whyToUse:
      'Ships indeterminate Select All, StatusIndicator/Avatar cell composability, and an Escape-dismissible floating bulk bar without heavy table dependencies.',
    spacingTip:
      'Add whitespace-nowrap in widthClassName for ID, status, priority, and numeric columns so title/description columns stay readable without awkward wrapping.',
    radiusToken: 'rounded-xl (16px table & bulk bar)',
    defaultSize: 'md (16×12px cells)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Checkbox col w-10 (40px) · search sm (32px)',
        spacing: 'Header px-3 py-2 · cell px-3 py-2 · toolbar gap-3',
        typographyRadius: '11px header / 12px cell · rounded-xl',
      },
      {
        size: 'md',
        dimensions: 'Checkbox col w-10 (40px) · search sm (32px)',
        spacing: 'Header px-4 py-2.5 · cell px-4 py-3 · toolbar gap-3',
        typographyRadius: '11px header / 13px cell · rounded-xl',
      },
      {
        size: 'lg',
        dimensions: 'Checkbox col w-10 (40px) · search sm (32px)',
        spacing: 'Header px-5 py-3 · cell px-5 py-3.5 · toolbar gap-3',
        typographyRadius: '12px header / 15px cell · rounded-xl',
      },
    ],
  },

  'kanban-board': {
    id: 'kanban-board',
    componentName: 'KanbanBoard',
    purpose:
      'Linear-inspired workflow board with zero-dependency HTML5 drag-and-drop, emerald drop-zone glow, keyboard move arrows, priority icons, and inline editable titles.',
    whereToUse: [
      'Sprint issue pipelines (Backlog → Todo → In Progress → Done)',
      'Release checklists, design QA trackers, and recruiting funnels',
      'Visual task boards paired with StatusIndicator workflows',
    ],
    whyToUse:
      'Combines smooth drag-and-drop with accessible keyboard column move buttons (<- / ->) so keyboard-only users can move cards just as fast as mouse users.',
    spacingTip:
      'Give the board generous horizontal room (grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 with gap-4) so 4 columns stay uncrowded on desktop.',
    radiusToken: 'rounded-xl columns / rounded-lg cards',
    defaultSize: 'Fluid 4-column grid (min-h-64 columns)',
    sizes: [
      {
        size: 'Board Grid',
        dimensions: '1 col (<640px) · 2 cols (<1280px) · 4 cols (xl+)',
        spacing: 'Column gap-4 (16px) · card stack gap-2.5 (10px)',
        typographyRadius: 'rounded-xl column (p-3)',
      },
      {
        size: 'Kanban Card',
        dimensions: 'Full column width · grab cursor',
        spacing: 'p-3 (12px) · meta mb-1.5 · title mb-2 · footer pt-1',
        typographyRadius: '11px mono key · rounded-lg card',
      },
      {
        size: 'Header / Actions',
        dimensions: 'Count badge h-5 · add h-6 w-6 · move h-5 w-5',
        spacing: 'Header mb-3 px-1 · count px-1.5',
        typographyRadius: 'text-small header · rounded-full count',
      },
    ],
  },

  button: {
    id: 'button',
    componentName: 'Button, SplitButton & ButtonGroup',
    purpose:
      'Primary interactive action trigger supporting 7 visual variants (primary, secondary, outline, ghost, danger, beam, glass), async status transitions, SplitButton dropdowns, and ButtonGroup bars.',
    whereToUse: [
      'Form submissions (primary, FormSubmitButton) and destructive confirmations (danger)',
      'Hero upgrades or featured AI actions (beam) and translucent overlay toolbars (glass)',
      'Multi-action workflows (SplitButton) and view/density toggles (ButtonGroup)',
    ],
    whyToUse:
      'Matches Input/DatePicker heights cleanly across sm/md/lg, guarantees WCAG AAA contrast (#03140e on #34d399), and prevents double-submits via built-in loading lock.',
    spacingTip:
      'Pair action buttons with gap-2 (8px) or gap-3 (12px) inside FormActions and ModalFooter; keep Button size aligned with adjacent Inputs (sm=32px, md=36px, lg=44px).',
    radiusToken: 'rounded-sm (sm) / rounded-md (md, lg)',
    defaultSize: 'md (36px height)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'h-8 (32px) · icon 14px (Group item h-7 / 28px)',
        spacing: 'px-3 (12px) · gap-1.5 (6px)',
        typographyRadius: 'text-small (13px) · rounded-sm (4px)',
      },
      {
        size: 'md',
        dimensions: 'h-9 (36px) · icon 16px (Group item h-8 / 32px)',
        spacing: 'px-3.5 (14px) · gap-2 (8px)',
        typographyRadius: 'text-small (13px) · rounded-md (8px)',
      },
      {
        size: 'lg',
        dimensions: 'h-11 (44px) · icon 18px (Group item h-9 / 36px)',
        spacing: 'px-5 (20px) · gap-2.5 (10px)',
        typographyRadius: 'text-body (15px) · rounded-md (8px)',
      },
    ],
  },

  input: {
    id: 'input',
    componentName: 'Input',
    purpose:
      'Single-line text control with label, helper/error validation message, optional left/right icons, loading spinner, and trailing Kbd shortcut hint.',
    whereToUse: [
      'Search toolbars (size="sm", leftIcon + Kbd "/")',
      'Workspace settings, authentication, and entity creation forms (size="md")',
      'Hero or mobile-first signup forms requiring 44px touch targets (size="lg")',
    ],
    whyToUse:
      'Calibrated left/right padding prevents text from colliding with icons or shortcut badges while wiring aria-invalid and aria-describedby automatically.',
    spacingTip:
      'Stack form fields with space-y-4 (16px) or place side-by-side inside FormRow gap-4; keep Input size equal to neighboring Button height.',
    radiusToken: 'rounded-sm (sm) / rounded-md (md, lg)',
    defaultSize: 'md (36px height)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'h-8 (32px) · full width',
        spacing: 'px-2.5 · pl-8 leftIcon · pr-8 rightIcon · pr-14 Kbd',
        typographyRadius: 'text-small (13px) · rounded-sm (4px)',
      },
      {
        size: 'md',
        dimensions: 'h-9 (36px) · full width',
        spacing: 'px-3 · pl-9 leftIcon · pr-9 rightIcon · pr-16 Kbd',
        typographyRadius: 'text-small (13px) · rounded-md (8px)',
      },
      {
        size: 'lg',
        dimensions: 'h-11 (44px) · full width',
        spacing: 'px-4 · pl-11 leftIcon · pr-11 rightIcon · pr-20 Kbd',
        typographyRadius: 'text-body (15px) · rounded-md (8px)',
      },
    ],
  },

  textarea: {
    id: 'textarea',
    componentName: 'Textarea',
    purpose:
      'Multi-line text input with label, helper/error text, configurable resize direction, and optional live character counter (showCount).',
    whereToUse: [
      'Issue descriptions, release notes, and PR summaries',
      'Customer feedback dialogs or webhook payload editors',
      'Bio/workspace description fields with maxLength limits',
    ],
    whyToUse:
      'Shares exact border, focus ring, and error anatomy with Input while giving clear visual budget feedback via tabular-nums character counters.',
    spacingTip:
      'Default to resize="vertical" inside multi-column layouts so users cannot accidentally break horizontal grid tracks.',
    radiusToken: 'rounded-sm (sm) / rounded-md (md, lg)',
    defaultSize: 'md (96px min-height)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'min-h-20 (80px) · full width',
        spacing: 'px-2.5 py-1.5 (10×6px)',
        typographyRadius: 'text-small (13px) · rounded-sm (4px)',
      },
      {
        size: 'md',
        dimensions: 'min-h-24 (96px) · full width',
        spacing: 'px-3 py-2 (12×8px)',
        typographyRadius: 'text-small (13px) · rounded-md (8px)',
      },
      {
        size: 'lg',
        dimensions: 'min-h-32 (128px) · full width',
        spacing: 'px-4 py-3 (16×12px)',
        typographyRadius: 'text-body (15px) · rounded-md (8px)',
      },
    ],
  },

  select: {
    id: 'select',
    componentName: 'Select',
    purpose:
      'Custom WAI-ARIA listbox dropdown supporting keyboard navigation, disabled options, async loading state, and backdrop-blurred obsidian menus.',
    whereToUse: [
      'Role/permission selectors, workspace switches, and billing intervals',
      'Status/priority pickers inside forms and issue sidebars',
      'Filtering options where a custom dark-mode menu is needed',
    ],
    whyToUse:
      'Eliminates bright OS-native <select> popups on dark backgrounds and implements full ArrowUp/ArrowDown, Home/End, and Escape keyboard control.',
    spacingTip:
      'Use Select sm (32px) in dense sidebars alongside Button sm; use md (40px) or lg (48px) inside standalone forms.',
    radiusToken: 'rounded-sm (sm) / rounded-md (md, lg)',
    defaultSize: 'md (40px height)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Trigger h-8 (32px)',
        spacing: 'Trigger px-2.5 · option px-2.5 py-1.5',
        typographyRadius: 'text-small (13px) · rounded-sm (4px)',
      },
      {
        size: 'md',
        dimensions: 'Trigger h-10 (40px)',
        spacing: 'Trigger px-3 · option px-3 py-2',
        typographyRadius: 'text-small (13px) · rounded-md (8px)',
      },
      {
        size: 'lg',
        dimensions: 'Trigger h-12 (48px)',
        spacing: 'Trigger px-4 · option px-4 py-2.5',
        typographyRadius: 'text-body (15px) · rounded-md (8px)',
      },
    ],
  },

  checkbox: {
    id: 'checkbox',
    componentName: 'Checkbox',
    purpose:
      'Binary and indeterminate (-) selection control with accessible label, optional description, and inline validation feedback.',
    whereToUse: [
      'DataTable row selection & indeterminate Select All headers (size="sm")',
      'Multi-permission checklists and filter facets',
      'Form consent or terms agreement boxes (Submit-gated)',
    ],
    whyToUse:
      'Natively supports visual + ARIA indeterminate state with crisp Emerald Mint active fill and focus-visible halo.',
    spacingTip:
      'Use Checkbox for multi-select or submit-gated choices; prefer Switch when toggling an instant preference that saves immediately.',
    radiusToken: 'rounded-sm (sm, md) / rounded-md (lg)',
    defaultSize: 'md (20×20px box)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Box 16×16px (h-4 w-4) · icon 12px',
        spacing: 'Label-control gap-2.5 (10px)',
        typographyRadius: 'text-small (13px) · rounded-sm (4px)',
      },
      {
        size: 'md',
        dimensions: 'Box 20×20px (h-5 w-5) · icon 14px',
        spacing: 'Label-control gap-2.5 (10px)',
        typographyRadius: 'text-small (13px) · rounded-sm (4px)',
      },
      {
        size: 'lg',
        dimensions: 'Box 24×24px (h-6 w-6) · icon 16px',
        spacing: 'Label-control gap-3 (12px)',
        typographyRadius: 'text-body (15px) · rounded-md (8px)',
      },
    ],
  },

  'radio-group': {
    id: 'radio-group',
    componentName: 'RadioGroup',
    purpose:
      'Mutually exclusive choice selector supporting vertical or horizontal layouts and rich per-option descriptions.',
    whereToUse: [
      'Plan tiers (Free / Pro / Enterprise) and billing cycles',
      'Project visibility scopes (Private / Team / Public)',
      'Small fixed choice sets (2–5 options) where all choices should stay visible',
    ],
    whyToUse:
      'Roving arrow-key navigation inside role="radiogroup" keeps selection fast while letting users compare every option at a glance (unlike a collapsed Select).',
    spacingTip:
      'Use orientation="horizontal" only for 2–3 short labels; switch to vertical stack (space-y-3) whenever options include descriptions.',
    radiusToken: 'rounded-full',
    defaultSize: 'md (20×20px circle)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Circle 16×16px (h-4 w-4) · dot 6px',
        spacing: 'Group gap-2.5 · label-circle gap-2.5',
        typographyRadius: 'text-small (13px) · rounded-full',
      },
      {
        size: 'md',
        dimensions: 'Circle 20×20px (h-5 w-5) · dot 8px',
        spacing: 'Group gap-3 · label-circle gap-3',
        typographyRadius: 'text-small (13px) · rounded-full',
      },
      {
        size: 'lg',
        dimensions: 'Circle 24×24px (h-6 w-6) · dot 10px',
        spacing: 'Group gap-3.5 · label-circle gap-3',
        typographyRadius: 'text-body (15px) · rounded-full',
      },
    ],
  },

  switch: {
    id: 'switch',
    componentName: 'Switch',
    purpose:
      'Immediate binary role="switch" toggle with optional async isLoading spinner, left/right label alignment, and helper description.',
    whereToUse: [
      'Feature flags, dark/light theme toggles, and telemetry preferences',
      'Interactive showcase controls and filter toggles',
      'Settings rows that persist immediately on click without Submit',
    ],
    whyToUse:
      'Clearly signals instant activation via ARIA switch semantics and embeds a loading spinner inside the thumb during async API mutations.',
    spacingTip:
      'Use labelPosition="left" inside settings rows with justify-between so toggles align down a clean right edge.',
    radiusToken: 'rounded-full',
    defaultSize: 'md (44×24px track)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Track 36×20px (h-5 w-9) · thumb 16px (h-4 w-4)',
        spacing: 'Translate 2px → 18px · spinner 10px',
        typographyRadius: 'text-small (13px) · rounded-full',
      },
      {
        size: 'md',
        dimensions: 'Track 44×24px (h-6 w-11) · thumb 20px (h-5 w-5)',
        spacing: 'Translate 2px → 22px · spinner 12px',
        typographyRadius: 'text-small (13px) · rounded-full',
      },
      {
        size: 'lg',
        dimensions: 'Track 56×28px (h-7 w-14) · thumb 24px (h-6 w-6)',
        spacing: 'Translate 2px → 30px · spinner 14px',
        typographyRadius: 'text-body (15px) · rounded-full',
      },
    ],
  },

  calendar: {
    id: 'calendar',
    componentName: 'Calendar & DatePicker',
    purpose:
      '7-column tabular-num date and date-range picker with quick presets, disabled date guards, keyboard grid navigation, and glassmorphic popover trigger.',
    whereToUse: [
      'Sprint start/end date ranges and milestone due dates',
      'Analytics filter windows (showPresets: Today, Next 7 Days, End of Month)',
      'Scheduling inputs inside Form and Modal dialogs',
    ],
    whyToUse:
      'Eliminates heavy date-picker dependencies while enforcing monospace column alignment (tabular-nums) and full ArrowLeft/Right/Up/Down grid navigation.',
    spacingTip:
      'Use inline <Calendar /> inside sidebars or report builders; use <DatePicker /> inside FormRow grids where its 32/36/44px trigger matches Input and Button.',
    radiusToken: 'rounded-xl container / rounded-md day cells',
    defaultSize: 'md (296px grid / 36px trigger)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Calendar w-[264px] · cell 32×32px · trigger h-8 (32px)',
        spacing: 'Container p-4 (16px) · row space-y-1 · trigger px-2.5',
        typographyRadius: '12px cells / text-small trigger · rounded-sm trigger',
      },
      {
        size: 'md',
        dimensions: 'Calendar w-[296px] · cell 36×36px · trigger h-9 (36px)',
        spacing: 'Container p-4 (16px) · row space-y-1 · trigger px-3',
        typographyRadius: 'text-small (13px) · rounded-md cells & trigger',
      },
      {
        size: 'lg',
        dimensions: 'Calendar w-[328px] · cell 40×40px · trigger h-11 (44px)',
        spacing: 'Container p-4 (16px) · row space-y-1 · trigger px-4',
        typographyRadius: 'text-body (15px) · rounded-md cells & trigger',
      },
    ],
  },

  form: {
    id: 'form',
    componentName: 'Form & FormField System',
    purpose:
      'Zero-dependency managed form container with field/schema validation, accessible FormErrorSummary banner, responsive FormRow grids, and async FormSubmitButton.',
    whereToUse: [
      'Workspace settings, profile forms, and billing configurations',
      'Modal creation flows (New Project, Invite Member, Create Webhook)',
      'Multi-section forms requiring coordinated submit/reset state',
    ],
    whyToUse:
      'Removes external form-library boilerplate while keeping consistent 16px/24px structural spacing and auto-wiring Alert-backed validation summaries.',
    spacingTip:
      'Use variant="surface" for standalone page cards (p-6); switch to variant="plain" when nesting <Form> inside a ModalBody or CardBody to avoid double borders/padding.',
    radiusToken: 'rounded-xl (surface variant)',
    defaultSize: 'Flexible width (24px section rhythm)',
    sizes: [
      {
        size: 'Form / Surface',
        dimensions: 'Full container width · max-w configurable',
        spacing: 'space-y-6 (24px) · surface p-6 (24px)',
        typographyRadius: 'rounded-xl border border-border-subtle',
      },
      {
        size: 'FormSection & FormRow',
        dimensions: '1, 2 (sm:grid-cols-2), or 3 (lg:grid-cols-3) columns',
        spacing: 'Section space-y-4 (16px) · bordered pb-6 · Row gap-4 (16px)',
        typographyRadius: 'text-h4 legend · text-small description',
      },
      {
        size: 'FormActions',
        dimensions: 'Full width action footer (left | right | between)',
        spacing: 'pt-5 (20px) · flex-wrap gap-3 (12px) · top hairline border',
        typographyRadius: 'Pairs with Button / FormSubmitButton',
      },
    ],
  },

  badge: {
    id: 'badge',
    componentName: 'Badge',
    purpose:
      'Compact pill status or category tag (neutral, primary, success, warning, error, info, outline) with optional status dot and dismiss button.',
    whereToUse: [
      'KanbanBoard issue tags and DataTable point counters',
      'Version headers (v0.1.0), Beta tags, and active filter chips (onRemove)',
      'Category indicators next to page titles',
    ],
    whyToUse:
      'Uses subtle translucent tints with calibrated foreground contrast rather than loud solid pills that compete with primary Emerald CTAs.',
    spacingTip:
      'Use size="sm" inside cards, table cells, and compact headers; reserve md/lg for standalone tag clouds or dismissible filter toolbars.',
    radiusToken: 'rounded-full',
    defaultSize: 'md (22–24px pill)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Inline pill · dot 6px',
        spacing: 'px-2 py-0.5 (8×2px) · gap-1 (4px)',
        typographyRadius: '12px leading-4 · rounded-full',
      },
      {
        size: 'md',
        dimensions: 'Inline pill · dot 6px',
        spacing: 'px-2.5 py-0.5 (10×2px) · gap-1.5 (6px)',
        typographyRadius: 'text-small (13px) · rounded-full',
      },
      {
        size: 'lg',
        dimensions: 'Prominent chip · dot 8px',
        spacing: 'px-3 py-1 (12×4px) · gap-1.5 (6px)',
        typographyRadius: 'text-small (13px) · rounded-full',
      },
    ],
  },

  alert: {
    id: 'alert',
    componentName: 'Alert',
    purpose:
      'Persistent inline contextual banner (info, success, warning, error, neutral) with icon, title, description, optional actions, and dismiss button.',
    whereToUse: [
      'Form validation summaries (FormErrorSummary uses Alert sm)',
      'Plan limits, deprecation notices, and billing alerts',
      'Inline confirmation/warning callouts inside documentation or settings',
    ],
    whyToUse:
      'Preserves user context inside the page flow (unlike temporary Toasts) and enforces WCAG AA contrast across both Obsidian dark and Daylight modes.',
    spacingTip:
      'Place Alert above or immediately below the affected section with mb-4/mt-4; keep actions concise (size="sm" Buttons).',
    radiusToken: 'rounded-md (sm) / rounded-lg (md, lg)',
    defaultSize: 'md (16px padding)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Full container width',
        spacing: 'p-3 (12px) · gap-2.5 (10px)',
        typographyRadius: 'text-small (13px) · rounded-md (8px)',
      },
      {
        size: 'md',
        dimensions: 'Full container width',
        spacing: 'p-4 (16px) · gap-3 (12px)',
        typographyRadius: 'text-small (13px) · rounded-lg (12px)',
      },
      {
        size: 'lg',
        dimensions: 'Full container width',
        spacing: 'p-5 (20px) · gap-3.5 (14px)',
        typographyRadius: 'text-body (15px) · rounded-lg (12px)',
      },
    ],
  },

  toast: {
    id: 'toast',
    componentName: 'Toast & ToastProvider',
    purpose:
      'Portal-rendered ephemeral notification stack supporting 6 viewport positions, auto-dismiss timers, semantic variants, and undo/action buttons.',
    whereToUse: [
      'Confirming clipboard copy, saved settings, or bulk row updates',
      'Reporting non-blocking background job completion',
      'Transient status feedback triggered via useToast()',
    ],
    whyToUse:
      'Keeps notifications out of layout flow, clamps safely to mobile viewports (max-w-[calc(100vw-2rem)]), and exposes a zero-boilerplate useToast() hook.',
    spacingTip:
      'Mount a single <ToastProvider position="bottom-right"> at the app root; avoid stacking more than 3–4 concurrent toasts (maxToasts).',
    radiusToken: 'rounded-lg / rounded-xl',
    defaultSize: 'md (352px width)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'w-72 (288px)',
        spacing: 'p-3 (12px) · gap-2.5 (10px)',
        typographyRadius: 'text-small (13px) · viewport gap-2',
      },
      {
        size: 'md',
        dimensions: 'w-88 (352px) · max-w-[calc(100vw-2rem)]',
        spacing: 'p-4 (16px) · gap-3 (12px)',
        typographyRadius: 'text-small (13px) · viewport gap-2.5',
      },
      {
        size: 'lg',
        dimensions: 'w-96 (384px) · max-w-[calc(100vw-2rem)]',
        spacing: 'p-5 (20px) · gap-3.5 (14px)',
        typographyRadius: 'text-body (15px) · viewport gap-3',
      },
    ],
  },

  modal: {
    id: 'modal',
    componentName: 'Modal',
    purpose:
      'Glassmorphic dialog overlay (backdrop-blur-xl) with focus trapping, body scroll locking, top emerald glow, and ModalHeader/Body/Footer slots.',
    whereToUse: [
      'Destructive delete/revoke confirmations (size="sm")',
      'Focused entity creation or invite forms (size="md")',
      'Detailed previews, diffs, or multi-column dialogs (size="lg")',
    ],
    whyToUse:
      'Prevents background interaction and keyboard focus escape automatically while rendering a crisp layered obsidian surface over blurred content.',
    spacingTip:
      'Place scrollable content inside ModalBody (px-6 py-5) and keep primary/cancel actions right-aligned inside ModalFooter (px-6 py-4 gap-3).',
    radiusToken: 'rounded-xl (16px)',
    defaultSize: 'md (512px max-width)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'max-w-sm (384px) · max-h-[90vh]',
        spacing: 'Header/Footer px-6 py-4 · Body px-6 py-5 · viewport p-4',
        typographyRadius: 'text-h4 title · rounded-xl (16px)',
      },
      {
        size: 'md',
        dimensions: 'max-w-lg (512px) · max-h-[90vh]',
        spacing: 'Header/Footer px-6 py-4 · Body px-6 py-5 · Footer gap-3',
        typographyRadius: 'text-h4 title · rounded-xl (16px)',
      },
      {
        size: 'lg',
        dimensions: 'max-w-2xl (672px) · max-h-[90vh]',
        spacing: 'Header/Footer px-6 py-4 · Body px-6 py-5 · Footer gap-3',
        typographyRadius: 'text-h4 title · rounded-xl (16px)',
      },
    ],
  },

  tooltip: {
    id: 'tooltip',
    componentName: 'Tooltip',
    purpose:
      'Hover- and focus-triggered glassmorphic micro-hint (top | bottom | left | right) with optional shortcut hint.',
    whereToUse: [
      'Icon-only toolbar buttons (move arrows, close, copy, command triggers)',
      'Explaining why a button is disabled',
      'Showing full timestamps or truncated values on hover/focus',
    ],
    whyToUse:
      'Opens on both mouse hover and keyboard focus so keyboard users never miss essential hints, while staying concise and non-interactive.',
    spacingTip:
      'Keep tooltip copy to 1–6 words; never place clickable links or forms inside a Tooltip (use a Modal or Popover instead).',
    radiusToken: 'rounded-sm (sm) / rounded-md (md, lg)',
    defaultSize: 'md (10×6px padding)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Compact content-fit width',
        spacing: 'px-2 py-1 (8×4px)',
        typographyRadius: '12px leading-4 · rounded-sm (4px)',
      },
      {
        size: 'md',
        dimensions: 'Standard content-fit width',
        spacing: 'px-2.5 py-1.5 (10×6px)',
        typographyRadius: 'text-small (13px) · rounded-md (8px)',
      },
      {
        size: 'lg',
        dimensions: 'Multi-line max-w-xs (320px)',
        spacing: 'px-3 py-2 (12×8px)',
        typographyRadius: 'text-small (13px) · rounded-md (8px)',
      },
    ],
  },

  'command-menu': {
    id: 'command-menu',
    componentName: 'CommandMenu',
    purpose:
      'Global Cmd+K / Ctrl+K command palette with instant search filtering, grouped commands, arrow-key selection, and Kbd shortcut hints.',
    whereToUse: [
      'App-wide instant navigation across pages, projects, and settings',
      'Quick workspace actions (Switch Theme, Create Issue, Jump to Token)',
      'Power-user workflows eliminating multi-click menus',
    ],
    whyToUse:
      'Implements full combobox/listbox ARIA roles, automatic Cmd/Ctrl+K binding, ArrowUp/ArrowDown/Enter/Escape navigation, and active-row auto-scroll.',
    spacingTip:
      'Pair with a visible header trigger button showing Kbd keys={["⌘","K"]} so discoverability stays high for first-time users.',
    radiusToken: 'rounded-xl (16px)',
    defaultSize: 'md (576px max-width)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'max-w-md (448px) · list max-h-80 (320px)',
        spacing: 'Search px-4 py-3.5 gap-3 · list p-2 · group px-2.5 py-1.5',
        typographyRadius: 'text-body input · rounded-xl (16px)',
      },
      {
        size: 'md',
        dimensions: 'max-w-xl (576px) · list max-h-80 (320px)',
        spacing: 'Search px-4 py-3.5 gap-3 · list p-2 · item space-y-0.5',
        typographyRadius: 'text-body input · rounded-xl (16px)',
      },
      {
        size: 'lg',
        dimensions: 'max-w-2xl (672px) · list max-h-80 (320px)',
        spacing: 'Search px-4 py-3.5 gap-3 · list p-2 · item space-y-0.5',
        typographyRadius: 'text-body input · rounded-xl (16px)',
      },
    ],
  },

  card: {
    id: 'card',
    componentName: 'Card',
    purpose:
      'Structured content container with default, elevated, outlined, and interactive styles plus composable Header, Body, and Footer padding slots.',
    whereToUse: [
      'Settings groups, billing summaries, and profile panels',
      'Clickable dashboard list cards (variant="interactive")',
      'Grouping related metrics, charts, or form sections',
    ],
    whyToUse:
      'Enforces uniform internal padding ratios across CardHeader, CardBody, and CardFooter so nested layouts never drift in spacing.',
    spacingTip:
      'Use Card for static or standard interactive panels; reach for SpotlightCard when highlighting flagship or hero feature grids.',
    radiusToken: 'rounded-xl (16px)',
    defaultSize: 'md (24×20px body)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Full container width',
        spacing: 'Header/Body/Footer px-4 py-3 (16×12px)',
        typographyRadius: 'rounded-xl (16px) · 1px hairline border',
      },
      {
        size: 'md',
        dimensions: 'Full container width',
        spacing: 'Header/Footer px-6 py-4 (24×16px) · Body px-6 py-5 (24×20px)',
        typographyRadius: 'rounded-xl (16px) · 1px hairline border',
      },
      {
        size: 'lg',
        dimensions: 'Full container width',
        spacing: 'Header/Footer px-8 py-5 (32×20px) · Body px-8 py-6 (32×24px)',
        typographyRadius: 'rounded-xl (16px) · 1px hairline border',
      },
    ],
  },

  tabs: {
    id: 'tabs',
    componentName: 'Tabs',
    purpose:
      'Accessible multi-view switcher supporting underline, pills, and enclosed variants plus horizontal/vertical orientation with roving tabIndex.',
    whereToUse: [
      'Settings sub-sections (General | Security | Billing)',
      'Preview vs. Code vs. Props view toggles',
      'Vertical inspector navigation panels (orientation="vertical")',
    ],
    whyToUse:
      'Follows full WAI-ARIA Tabs pattern (ArrowLeft/Right or Up/Down + Home/End) and prevents unstyled layout jumps between tab panels.',
    spacingTip:
      'Use variant="underline" across full-width page headers; use variant="pills" inside narrow cards or compact sub-panels.',
    radiusToken: 'rounded-lg (pills track)',
    defaultSize: 'md (16×8px triggers)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Inline/fit list · gap-1 (4px)',
        spacing: 'Trigger px-3 py-1.5 (12×6px) · pills p-1',
        typographyRadius: 'text-small (13px) · rounded-lg pills',
      },
      {
        size: 'md',
        dimensions: 'Inline/fit list · gap-1 (4px)',
        spacing: 'Trigger px-4 py-2 (16×8px) · pills p-1',
        typographyRadius: 'text-small (13px) · rounded-lg pills',
      },
      {
        size: 'lg',
        dimensions: 'Inline/fit list · gap-1 (4px)',
        spacing: 'Trigger px-5 py-2.5 (20×10px) · pills p-1',
        typographyRadius: 'text-body (15px) · rounded-lg pills',
      },
    ],
  },

  accordion: {
    id: 'accordion',
    componentName: 'Accordion',
    purpose:
      'Expandable disclosure stack (single or multiple open) in default, bordered, and separated variants.',
    whereToUse: [
      'FAQ sections, API documentation disclosures, and changelogs',
      'Advanced configuration drawers inside forms or inspectors',
      'Compact mobile filter groups',
    ],
    whyToUse:
      'Reduces vertical cognitive overload while maintaining full keyboard focus and aria-expanded/aria-controls accessibility.',
    spacingTip:
      'Use variant="bordered" for cohesive specification lists; switch to variant="separated" when each collapsible card holds distinct metadata.',
    radiusToken: 'rounded-lg / rounded-xl',
    defaultSize: 'md (20×16px trigger)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Full container width',
        spacing: 'Trigger px-4 py-3 · Content px-4 pb-3',
        typographyRadius: 'text-small trigger & content',
      },
      {
        size: 'md',
        dimensions: 'Full container width',
        spacing: 'Trigger px-5 py-4 · Content px-5 pb-4',
        typographyRadius: 'text-body trigger · text-small content',
      },
      {
        size: 'lg',
        dimensions: 'Full container width',
        spacing: 'Trigger px-6 py-5 · Content px-6 pb-5',
        typographyRadius: 'text-h4 trigger · text-body content',
      },
    ],
  },

  breadcrumbs: {
    id: 'breadcrumbs',
    componentName: 'Breadcrumbs',
    purpose:
      'Hierarchical navigation trail (<nav aria-label="Breadcrumb">) with custom separators and automatic middle-item collapsing via maxItems.',
    whereToUse: [
      'Documentation section headers (Nila UI > Category > Page)',
      'Workspace/team/folder drill-downs',
      'Deep settings routes to preserve parent context',
    ],
    whyToUse:
      'Sets aria-current="page" on the active segment and safely collapses long nested paths (...) before overflowing mobile headers.',
    spacingTip:
      'Pair Breadcrumbs size="sm" right above an h1/h2 page title with mb-3 spacing (as demonstrated in this showcase header).',
    radiusToken: 'rounded-sm focus ring',
    defaultSize: 'md (8px gap)',
    sizes: [
      {
        size: 'sm',
        dimensions: 'Inline wrapping flex row',
        spacing: 'gap-1.5 (6px between crumbs & separators)',
        typographyRadius: '12px leading-4',
      },
      {
        size: 'md',
        dimensions: 'Inline wrapping flex row',
        spacing: 'gap-2 (8px between crumbs & separators)',
        typographyRadius: 'text-small (13px)',
      },
      {
        size: 'lg',
        dimensions: 'Inline wrapping flex row',
        spacing: 'gap-2.5 (10px between crumbs & separators)',
        typographyRadius: 'text-body (15px)',
      },
    ],
  },

  avatar: {
    id: 'avatar',
    componentName: 'Avatar & AvatarGroup',
    purpose:
      'User identity emblem supporting image loading, automatic initials/silhouette fallback, presence indicators (online, offline, busy, away), and overlapping AvatarGroup stacks.',
    whereToUse: [
      'Assignee cells in DataTable and KanbanBoard cards (size="sm")',
      'Header account menus and collaborator rows (size="md")',
      'Profile headers and team overview cards (size="lg" / AvatarGroup)',
    ],
    whyToUse:
      'Handles broken or missing image URLs gracefully with deterministic uppercase initials and ring-offset presence badges without layout flicker.',
    spacingTip:
      'Use shape="circle" for people and shape="rounded" (rounded-lg) for workspaces/organizations; stack collaborators with AvatarGroup max={3–5}.',
    radiusToken: 'rounded-full (circle) / rounded-lg (rounded)',
    defaultSize: 'md (40×40px)',
    sizes: [
      {
        size: 'sm',
        dimensions: '32×32px (h-8 w-8) · icon 16px · dot 8px',
        spacing: 'Stack overlap -space-x-2',
        typographyRadius: '12px semibold initials · full / lg',
      },
      {
        size: 'md',
        dimensions: '40×40px (h-10 w-10) · icon 20px · dot 10px',
        spacing: 'Stack overlap -space-x-2.5',
        typographyRadius: 'text-small semibold initials · full / lg',
      },
      {
        size: 'lg',
        dimensions: '48×48px (h-12 w-12) · icon 24px · dot 12px',
        spacing: 'Stack overlap -space-x-3',
        typographyRadius: 'text-body semibold initials · full / lg',
      },
    ],
  },
}
