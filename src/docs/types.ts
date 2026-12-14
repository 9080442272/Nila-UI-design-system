export type DocCategory =
  | 'Signature Craft'
  | 'Workspace Primitives'
  | 'Foundations'
  | 'Form Controls'
  | 'Feedback & Overlays'
  | 'Layout & Navigation'

export type DocItemId =
  | 'signature-craft'
  | 'spotlight-card'
  | 'status-indicator'
  | 'inline-editable'
  | 'data-table'
  | 'kanban-board'
  | 'colors'
  | 'typography'
  | 'spacing'
  | 'button'
  | 'input'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio-group'
  | 'switch'
  | 'calendar'
  | 'form'
  | 'badge'
  | 'alert'
  | 'toast'
  | 'modal'
  | 'tooltip'
  | 'command-menu'
  | 'card'
  | 'tabs'
  | 'accordion'
  | 'breadcrumbs'
  | 'avatar'

export interface DocNavItem {
  id: DocItemId
  title: string
  category: DocCategory
  description: string
  keywords: string[]
}

export const DOC_ITEMS: DocNavItem[] = [
  // Signature Craft
  {
    id: 'signature-craft',
    title: 'Signature Craft',
    category: 'Signature Craft',
    description:
      'High-craft tactile surfaces, cursor-tracked SpotlightCard grids, live StatusIndicator issue rows, InlineEditableText, and Cmd+K navigation.',
    keywords: ['linear', 'spotlight', 'craft', 'noise', 'conic', 'cmd+k', 'status'],
  },
  {
    id: 'spotlight-card',
    title: 'Spotlight Card',
    category: 'Signature Craft',
    description:
      'Cursor-tracked radial light across 1px translucent borders and noise-textured surfaces, with animated conic-gradient featured mode.',
    keywords: ['spotlight', 'glow', 'border', 'conic', 'card', 'hover'],
  },
  {
    id: 'status-indicator',
    title: 'Status Indicator',
    category: 'Signature Craft',
    description:
      'Custom 14px SVG micro-icons for workflow states (backlog, todo, in-progress, done, canceled) and priority levels with subtle glows.',
    keywords: ['workflow', 'priority', 'issue', 'svg', 'glow', 'badge'],
  },
  {
    id: 'inline-editable',
    title: 'Inline Editable Text',
    category: 'Signature Craft',
    description:
      'Borderless inline text that transforms into an auto-focused input on click and commits on Enter or blur.',
    keywords: ['inline', 'edit', 'title', 'rename', 'input'],
  },

  // Workspace Primitives
  {
    id: 'data-table',
    title: 'DataTable',
    category: 'Workspace Primitives',
    description:
      'Keyboard-accessible data grid with column sorting, live search filtering, Emerald Mint checkboxes, and floating bulk-action bar.',
    keywords: ['table', 'grid', 'sort', 'filter', 'selection', 'bulk', 'csv'],
  },
  {
    id: 'kanban-board',
    title: 'KanbanBoard',
    category: 'Workspace Primitives',
    description:
      'Zero-dependency drag-and-drop workflow board with emerald drop-zone glow, StatusIndicator priorities, and InlineEditableText titles.',
    keywords: ['kanban', 'board', 'drag', 'drop', 'workflow', 'sprint', 'columns'],
  },

  // Foundations
  {
    id: 'colors',
    title: 'Colors',
    category: 'Foundations',
    description:
      'Nila UI Emerald Mint brand palette (#34D399 / #10B981), Obsidian gray scale, and WCAG AA/AAA semantic colors.',
    keywords: ['palette', 'emerald', 'mint', 'neutral', 'semantic', 'theme', 'dark mode', 'tokens'],
  },
  {
    id: 'typography',
    title: 'Typography',
    category: 'Foundations',
    description:
      'Inter sans-serif and JetBrains Mono type scales covering Display, H1–H4, Body, Small, and Code styles.',
    keywords: ['font', 'inter', 'mono', 'heading', 'scale', 'text'],
  },
  {
    id: 'spacing',
    title: 'Spacing, Radius & Shadows',
    category: 'Foundations',
    description:
      '4px/8px grid spacing tokens, border-radius scale (sm, md, lg, full), and subtle theme-adaptive elevation shadows.',
    keywords: ['grid', 'padding', 'margin', 'radius', 'elevation', 'shadow'],
  },

  // Form Controls
  {
    id: 'button',
    title: 'Button',
    category: 'Form Controls',
    description:
      'Interactive action trigger supporting five semantic variants, three sizes, icons, disabled, and loading states.',
    keywords: ['cta', 'submit', 'action', 'primary', 'danger', 'loading'],
  },
  {
    id: 'input',
    title: 'Input',
    category: 'Form Controls',
    description:
      'Accessible single-line text input with label association, helper text, error feedback, icon slots, and loading indicator.',
    keywords: ['text', 'field', 'form', 'validation', 'label', 'error'],
  },
  {
    id: 'textarea',
    title: 'Textarea',
    category: 'Form Controls',
    description:
      'Multi-line text area with configurable resize behavior, character count, helper text, and error validation.',
    keywords: ['multiline', 'comment', 'bio', 'form', 'count'],
  },
  {
    id: 'select',
    title: 'Select Dropdown',
    category: 'Form Controls',
    description:
      'WAI-ARIA Listbox dropdown with full keyboard navigation (Arrow keys, Home/End, Escape, type-ahead) and option descriptions.',
    keywords: ['dropdown', 'combobox', 'listbox', 'options', 'picker'],
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    category: 'Form Controls',
    description:
      'Accessible checkbox supporting checked, unchecked, indeterminate, description text, and validation error states.',
    keywords: ['check', 'indeterminate', 'multi-select', 'form'],
  },
  {
    id: 'radio-group',
    title: 'Radio Group',
    category: 'Form Controls',
    description:
      'Single-choice selection group with vertical or horizontal layout, keyboard arrow navigation, and option descriptions.',
    keywords: ['radio', 'choice', 'option', 'group'],
  },
  {
    id: 'switch',
    title: 'Toggle Switch',
    category: 'Form Controls',
    description:
      'WAI-ARIA role="switch" control for binary preferences with loading indicator and left/right label alignment.',
    keywords: ['toggle', 'boolean', 'settings', 'on', 'off'],
  },
  {
    id: 'calendar',
    title: 'Calendar & DatePicker',
    category: 'Form Controls',
    description:
      'Obsidian 7-column calendar and glassmorphic DatePicker popover with single/range modes, quick presets, and keyboard navigation.',
    keywords: ['date', 'calendar', 'datepicker', 'range', 'presets', 'schedule'],
  },
  {
    id: 'form',
    title: 'Form',
    category: 'Form Controls',
    description:
      'Composable Form system with built-in validation rules, error summary banner, responsive rows, and async submit/reset actions.',
    keywords: ['form', 'validation', 'submit', 'field', 'error', 'schema'],
  },

  // Feedback & Overlays
  {
    id: 'badge',
    title: 'Badge / Tag',
    category: 'Feedback & Overlays',
    description:
      'Compact status pill and removable tag chip with semantic color variants and optional status dot.',
    keywords: ['tag', 'chip', 'pill', 'status', 'label'],
  },
  {
    id: 'alert',
    title: 'Alert Banner',
    category: 'Feedback & Overlays',
    description:
      'Contextual inline notification banner with semantic icons, action slots, and optional dismissal.',
    keywords: ['banner', 'callout', 'warning', 'error', 'info', 'success'],
  },
  {
    id: 'toast',
    title: 'Toast Notification',
    category: 'Feedback & Overlays',
    description:
      'Portal-rendered live toast notifications with auto-dismiss pause on hover/focus, Escape dismissal, and action support.',
    keywords: ['snackbar', 'notification', 'live', 'popup'],
  },
  {
    id: 'modal',
    title: 'Modal Dialog',
    category: 'Feedback & Overlays',
    description:
      'Accessible dialog overlay with focus trapping, focus restoration, Escape closing, and scroll locking.',
    keywords: ['dialog', 'popup', 'overlay', 'focus trap'],
  },
  {
    id: 'tooltip',
    title: 'Tooltip',
    category: 'Feedback & Overlays',
    description:
      'Glassmorphic floating hint triggered on hover and keyboard focus with configurable placement and Escape dismissal.',
    keywords: ['hint', 'popover', 'hover', 'aria-describedby', 'glass'],
  },
  {
    id: 'command-menu',
    title: 'Command Menu',
    category: 'Feedback & Overlays',
    description:
      'Linear-inspired Cmd+K / Ctrl+K command palette with backdrop-blur glassmorphism, grouped actions, and arrow navigation.',
    keywords: ['cmd+k', 'palette', 'spotlight', 'search', 'actions'],
  },

  // Layout & Navigation
  {
    id: 'card',
    title: 'Card',
    category: 'Layout & Navigation',
    description:
      'Composable surface container with header, title, description, body, and footer slots across four surface variants.',
    keywords: ['panel', 'surface', 'container', 'elevated'],
  },
  {
    id: 'tabs',
    title: 'Tabs',
    category: 'Layout & Navigation',
    description:
      'WAI-ARIA Tabs supporting underline, pills, and enclosed variants, horizontal/vertical orientation, and roving tabindex.',
    keywords: ['tabpanel', 'navigation', 'sections', 'switch'],
  },
  {
    id: 'accordion',
    title: 'Accordion',
    category: 'Layout & Navigation',
    description:
      'Collapsible disclosure sections supporting single or multiple expansion and keyboard navigation across triggers.',
    keywords: ['collapse', 'faq', 'disclosure', 'expand'],
  },
  {
    id: 'breadcrumbs',
    title: 'Breadcrumbs',
    category: 'Layout & Navigation',
    description:
      'Semantic hierarchical trail with aria-current="page", customizable separators, and automatic ellipsis truncation.',
    keywords: ['trail', 'hierarchy', 'path', 'navigation'],
  },
  {
    id: 'avatar',
    title: 'Avatar',
    category: 'Layout & Navigation',
    description:
      'User identity emblem with image error fallback to initials or icon, presence status dots, and AvatarGroup overflow.',
    keywords: ['profile', 'user', 'initials', 'status', 'group'],
  },
]

export const DOC_CATEGORIES: DocCategory[] = [
  'Signature Craft',
  'Workspace Primitives',
  'Foundations',
  'Form Controls',
  'Feedback & Overlays',
  'Layout & Navigation',
]
