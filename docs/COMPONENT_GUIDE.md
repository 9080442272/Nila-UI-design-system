# Nila UI — Component Size, Spacing & Usage Guide

Comprehensive reference covering **foundational dimensions, spacing scales, component size variants (`sm` / `md` / `lg`), layout pairing, purpose, where to use, and why to use** every exported component in `@your-username/nila-ui`.

> Every measurement below matches the exact CSS tokens in [`src/styles/tokens.css`](../src/styles/tokens.css) and Tailwind classes in [`src/components/ui/`](../src/components/ui/).

---

## 1. Foundational Grid, Spacing & Size Rules

Nila UI is built on a **4px / 8px spatial grid** (`--ds-space-unit: 0.25rem` / `4px`) with dark-mode-first **Obsidian** layers (`#08090a` canvas → `#101114` surface → `#14161b` elevated → `#181a1f` muted hover) and **Emerald Mint** (`#34d399`) active indicators.

### 1.1 Spacing Tokens (`src/styles/tokens.css`)

| Token | Value | Pixels | Recommended Usage |
| :--- | :--- | :--- | :--- |
| `--ds-space-1` | `0.25rem` | `4px` | Micro gaps between inline icons, badges, `Kbd` keycaps |
| `--ds-space-2` | `0.5rem` | `8px` | Compact control groups, checkbox/switch label-to-input gap, button icon gap |
| `--ds-space-3` | `0.75rem` | `12px` | Inline toolbar actions (`ModalFooter`, `FormActions`), table toolbar gap, Kanban card padding |
| `--ds-space-4` | `1rem` | `16px` | Default form field spacing (`FormSection`, `FormRow`), Kanban column grid gap, card headers |
| `--ds-space-5` | `1.25rem` | `20px` | Card body & modal body vertical padding (`py-5`), section divider spacing |
| `--ds-space-6` | `1.5rem` | `24px` | Form stack rhythm (`space-y-6`), `Form` surface padding (`p-6`), modal horizontal padding (`px-6`) |
| `--ds-space-8` | `2rem` | `32px` | Large container padding (`SpotlightCard` / `Card` `lg`), major page band breaks |
| `--ds-space-12`–`24` | `3rem`–`6rem` | `48px`–`96px` | Hero sections, page vertical landmarks |

### 1.2 Border Radius & Alignment Matrix

| Token | Size | Components Using It |
| :--- | :--- | :--- |
| `--ds-radius-sm` (`rounded-sm`) | `4px` (`0.25rem`) | `sm` Buttons/Inputs/Selects/Textareas, Checkboxes (`sm`/`md`), `Kbd` (`md`/`lg`), Kanban move buttons |
| `--ds-radius-md` (`rounded-md`) | `8px` (`0.5rem`) | `md`/`lg` Buttons, `SplitButton`, `ButtonGroup`, `Input`, `Select`, `Textarea`, `DatePicker` trigger, Calendar day cells, `Checkbox` (`lg`), `Tooltip` (`md`/`lg`) |
| `--ds-radius-lg` (`rounded-lg`) | `12px` (`0.75rem`) | `Alert` (`md`/`lg`), `Tabs` (`pills` track), `KanbanBoard` cards, inline error callouts |
| `rounded-xl` | `16px` (`1rem`) | `Card`, `SpotlightCard`, `Modal`, `CommandMenu`, `DataTable` surface, `Calendar`, `KanbanBoard` columns, `Form` (`surface`) |
| `--ds-radius-full` (`rounded-full`) | `9999px` | `Badge`, `Switch` track/thumb, `RadioGroup` circle, `Avatar` (`circle`), Kanban count pills |

### 1.3 Control Height Alignment Across Siblings

To keep toolbars, inline forms, and action bars aligned vertically:

| Size Tier | `Button` | `Input` | `DatePicker` | `Select` | Recommended Context |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`sm`** | `32px` (`h-8`) | `32px` (`h-8`) | `32px` (`h-8`) | `32px` (`h-8`) | Dense tables (`DataTable`), filter bars, inspector sidebars, inline card actions |
| **`md` (Default)** | `36px` (`h-9`) | `36px` (`h-9`) | `36px` (`h-9`) | `40px` (`h-10`) | Standard forms, settings panels, modals, navigation headers |
| **`lg`** | `44px` (`h-11`) | `44px` (`h-11`) | `44px` (`h-11`) | `48px` (`h-12`) | Hero CTAs, onboarding flows, touch-friendly mobile forms (`>= 44px` tap target) |

---

## 2. Signature Craft Components

### `SpotlightCard` (`src/components/ui/SpotlightCard.tsx`)

- **Purpose:** Tactile surface container that tracks cursor coordinates to illuminate a radial Emerald Mint surface glow (`--ds-spotlight-surface`) and 1px border highlight (`--ds-spotlight-border`).
- **Sizes & Spacing:**
  - `sm`: `p-4` (`16px`)
  - `md`: `p-6` (`24px`, default)
  - `lg`: `p-8` (`32px`)
  - Container: `rounded-xl` (`16px`), `.bg-noise` surface texture, `1px` border (`border-border-subtle`, or `.conic-border-animated` when `variant="featured"`).
- **Where to Use:** Feature showcase grids, pricing/plan tiers, dashboard summary tiles, interactive capability highlights.
- **Why to Use:** Delivers high-craft visual hierarchy on dark obsidian backgrounds without heavy drop shadows; `variant="featured"` draws immediate focus using a CSS-animated conic emerald border (`6s` loop) with zero JS animation overhead.

### `CommandMenu` (`src/components/ui/CommandMenu.tsx`)

- **Purpose:** Global `Cmd+K` / `Ctrl+K` modal command palette for instant search filtering, grouped navigation, and keyboard-first action execution.
- **Sizes & Spacing:**
  - Dialog widths: `sm` (`max-w-md` / `448px`), `md` (`max-w-xl` / `576px`, default), `lg` (`max-w-2xl` / `672px`)
  - Viewport wrapper: `p-4 pt-[12vh]`, `rounded-xl`, `backdrop-blur-xl`
  - Search row: `px-4 py-3.5` with `gap-3` between search icon, combobox input, and `ESC` `<Kbd size="sm">`
  - Listbox: `max-h-80` (`320px`) scrollable, `p-2`; section headings `px-2.5 py-1.5` (`11px` uppercase); items spaced `space-y-0.5`
- **Where to Use:** App-wide quick navigation, jumping between issues/documents/components, executing workspace commands without touching the mouse.
- **Why to Use:** Implements full `role="dialog"` + `role="combobox"` + `role="listbox"` semantics, automatic `Cmd+K`/`Ctrl+K` listener, `ArrowUp`/`ArrowDown`/`Enter`/`Escape` handling, and active-item `scrollIntoView` out of the box.

### `StatusIndicator` (`src/components/ui/StatusIndicator.tsx`)

- **Purpose:** Compact semantic SVG micro-icon indicator for workflow states (`backlog`, `todo`, `in-progress`, `done`, `canceled`) and priority tiers (`low`, `medium`, `high`, `urgent`).
- **Sizes & Spacing:**
  - `sm`: icon `12px` (`h-3 w-3`), text `12px` (`text-[12px]`)
  - `md`: icon `14px` (`h-3.5 w-3.5`, default), text `text-small` (`13px`)
  - `lg`: icon `16px` (`h-4 w-4`), text `text-body` (`15px`)
  - Supports `glow` (ambient status shadow), `showLabel`, and `interactive` hover pill states.
- **Where to Use:** Inside `DataTable` cells, `KanbanBoard` cards/column headers, issue rows, and inspection drawers.
- **Why to Use:** Communicates state and urgency instantaneously at 12–16px scale using crisp custom SVGs instead of generic colored dots, preserving scannability in dense lists.

### `InlineEditableText` (`src/components/ui/InlineEditableText.tsx`)

- **Purpose:** Click-to-edit text trigger that smoothly swaps into an auto-focused borderless input on activation and saves on `Enter` or blur (`Escape` reverts).
- **Sizes & Spacing:**
  - `sm`: `text-small` (`13px`)
  - `md`: `text-body` (`15px`, default)
  - `lg` / `h4`: `text-h4` (`18px`)
  - `h3`: `text-h3` (`22px`)
  - Trigger/input padding: `px-2 py-1 rounded-md` with `gap-2` (`Edit` hint badge on hover/focus).
- **Where to Use:** Issue titles inside `KanbanBoard` cards, editable section/document headers, sidebar workspace names.
- **Why to Use:** Eliminates modal round-trips for single-field renames while keeping layout shift minimal via matched typography sizes between read and edit states.

### `Kbd` (`src/components/ui/Kbd.tsx`)

- **Purpose:** Monospace keyboard shortcut keycap badge (`⌘`, `K`, `ESC`, `/`).
- **Sizes & Spacing:**
  - `sm`: `min-w-4.5 h-4.5 px-1 text-[10px] rounded-[4px]`
  - `md`: `min-w-5.5 h-5.5 px-1.5 text-[11px] rounded-sm` (default)
  - `lg`: `min-w-6.5 h-6.5 px-2 text-[12px] rounded-sm`
  - Key combo wrapper gap: `gap-1`. Variants: `default`, `subtle`, `brand`.
- **Where to Use:** Trailing hints inside `Button`, `Input`, `DatePicker`, `CommandMenu` rows, and floating bulk bars.
- **Why to Use:** Surfaces keyboard shortcuts subtly using `--ds-font-mono` and 3D hairline shadows (`shadow-xs`), training power users organically.

---

## 3. Workspace Primitives

### `DataTable<T>` (`src/components/ui/DataTable.tsx`)

- **Purpose:** Keyboard-accessible data grid with client-side column sorting, search filtering, multi-row checkboxes, and a floating bulk-action bar.
- **Sizes & Spacing:**
  - `sm`: header `px-3 py-2 text-[11px]`, cell `px-3 py-2 text-[12px]`
  - `md`: header `px-4 py-2.5 text-[11px]`, cell `px-4 py-3 text-small` (default)
  - `lg`: header `px-5 py-3 text-[12px]`, cell `px-5 py-3.5 text-body`
  - Toolbar spacing: `gap-3` above a `rounded-xl border border-border-subtle` table surface; checkbox column `w-10`; search input `max-w-xs` (`size="sm"`).
  - Tip: Apply `whitespace-nowrap` in `widthClassName` for short ID, status, priority, and numeric cells so descriptions get full width.
- **Where to Use:** Issue trackers, user/member rosters, audit logs, billing/invoice tables, deployment histories.
- **Why to Use:** Ships `aria-sort`, indeterminate Select All, Emerald Mint active row highlight, and a contextual bulk bar (`Escape` clears selection) with zero heavy third-party table dependencies.

### `KanbanBoard` (`src/components/ui/KanbanBoard.tsx`)

- **Purpose:** Linear-inspired workflow board with HTML5 drag-and-drop, emerald drop-zone glow, keyboard column move buttons, priority icons, and inline title editing.
- **Sizes & Spacing:**
  - Responsive board grid: `grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4` (`16px` gap between columns)
  - Column shell: `min-h-64 p-3 rounded-xl`, header `mb-3 px-1 gap-2`, card stack `gap-2.5` (`10px`)
  - Card container: `p-3 rounded-lg bg-noise`, top meta `mb-1.5 gap-2`, move controls `h-5 w-5 rounded-sm`, title margin `mb-2`, footer `pt-1 gap-2`
- **Where to Use:** Sprint/issue pipelines (`Backlog → Todo → In Progress → Done`), release checklists, hiring/CRM stage boards.
- **Why to Use:** Zero drag-and-drop library bloat, keyboard-accessible `<-` / `->` column move controls alongside mouse drag-and-drop, and native composition with `StatusIndicator`, `InlineEditableText`, `Badge`, and `Avatar`.

### `Calendar` & `DatePicker` (`src/components/ui/Calendar.tsx`)

- **Purpose:** Single-date and date-range picker with `tabular-nums` alignment, quick presets, disabled dates, full arrow-key grid navigation, and a popover input trigger.
- **Sizes & Spacing:**
  - `Calendar` container widths & day cells (`rounded-md`, `p-4` container padding, `space-y-1` week rows):
    - `sm`: container `264px` (`w-[264px]`), day cell `32×32px` (`h-8 w-8 text-[12px]`)
    - `md`: container `296px` (`w-[296px]`), day cell `36×36px` (`h-9 w-9 text-small`, default)
    - `lg`: container `328px` (`w-[328px]`), day cell `40×40px` (`h-10 w-10 text-body`)
  - `DatePicker` trigger button:
    - `sm`: `h-8 px-2.5 text-small rounded-sm`
    - `md`: `h-9 px-3 text-small rounded-md`
    - `lg`: `h-11 px-4 text-body rounded-md`
- **Where to Use:** Booking ranges, due-date selectors, analytics filter windows, scheduling forms (`FormField` compatible).
- **Why to Use:** Guarantees monospace-grade numeric grid alignment (`tabular-nums`), accessible `role="grid"` arrow-key movement (`ArrowLeft`/`Right`/`Up`/`Down`, `Home`/`End`, `PageUp`/`PageDown`), and Emerald Mint `#34d399` range highlights.

---

## 4. Form Controls

### `Button`, `SplitButton` & `ButtonGroup` (`src/components/ui/Button.tsx`)

- **Purpose:** Core action trigger supporting 7 visual variants (`primary`, `secondary`, `outline`, `ghost`, `danger`, `beam`, `glass`), async lifecycle `status` (`idle` | `loading` | `success`), `SplitButton` action menus, and segmented `ButtonGroup` bars.
- **Sizes & Spacing:**
  - `Button` & `beam` heights/padding/radius:
    - `sm`: `h-8` (`32px`), `px-3`, `gap-1.5` (`6px`), `text-small`, `rounded-sm`, icon `14px` (`h-3.5 w-3.5`)
    - `md`: `h-9` (`36px`), `px-3.5`, `gap-2` (`8px`), `text-small`, `rounded-md`, icon `16px` (`h-4 w-4`) (default)
    - `lg`: `h-11` (`44px`), `px-5`, `gap-2.5` (`10px`), `text-body`, `rounded-md`, icon `18px` (`h-4.5 w-4.5`)
  - `ButtonGroup` items (nested inside `p-1` segmented bar with `gap-0.5`):
    - `sm`: `h-7 px-2.5 gap-1.5 text-[12px] rounded-[5px]`
    - `md`: `h-8 px-3 gap-1.5 text-small rounded-sm`
    - `lg`: `h-9 px-4 gap-2 text-small rounded-md`
- **Where to Use:** Primary form submits (`primary`, `FormSubmitButton`), hero/featured upgrades (`beam`), overlay toolbars (`glass`), multi-mode actions (`SplitButton`), view/density toggles (`ButtonGroup`).
- **Why to Use:** Keeps interactive micro-feedback (`active:scale-[0.98]`, rotating emerald beam, inline `status="success"` checkmark confirmation) consistent and accessible (`WCAG AAA` `#03140e` text on `#34d399` emerald).

### `Form`, `FormSection`, `FormRow`, `FormField`, `FormErrorSummary`, `FormActions`, `FormSubmitButton`, `FormResetButton` (`src/components/ui/Form.tsx`)

- **Purpose:** Zero-dependency managed form container with field-level & schema validation, accessible error summary banner, responsive grids, and automatic async submit state.
- **Sizes & Spacing:**
  - `<Form>`: vertical section rhythm `space-y-6` (`24px`); `variant="surface"` adds `rounded-xl border p-6` (`24px` padding)
  - `<FormSection>`: field spacing `space-y-4` (`16px`); `bordered` adds `pb-6` (`24px`) bottom hairline divider; heading stack `space-y-1`
  - `<FormRow>`: `grid gap-4` (`16px`) supporting `columns={1 | 2 | 3}` (`sm:grid-cols-2`, `lg:grid-cols-3`)
  - `<FormActions>`: `pt-5 border-t flex flex-wrap gap-3` (`20px` top separation, `12px` button gap)
- **Where to Use:** Account/workspace settings, onboarding wizards, modal creation forms, multi-field validation workflows.
- **Why to Use:** Connects Nila UI controls cleanly without extra bundle dependencies while keeping consistent 16px/24px spacing and accessible `Alert`-backed error summaries.

### `Input` (`src/components/ui/Input.tsx`)

- **Purpose:** Single-line text field with label, helper/error messaging, left/right icons, loading spinner, and trailing keyboard shortcut (`Kbd`).
- **Sizes & Spacing:**
  - `sm`: `h-8` (`32px`), `px-2.5` (`pl-8` with left icon, `pr-8` right icon, `pr-14` shortcut), `text-small`, `rounded-sm`
  - `md`: `h-9` (`36px`), `px-3` (`pl-9` left icon, `pr-9` right icon, `pr-16` shortcut), `text-small`, `rounded-md` (default)
  - `lg`: `h-11` (`44px`), `px-4` (`pl-11` left icon, `pr-11` right icon, `pr-20` shortcut), `text-body`, `rounded-md`
- **Where to Use:** Search filters, credentials, URL/slug fields, inline toolbars (`size="sm"`).
- **Why to Use:** Prevents icon/shortcut text overlap via dedicated left/right padding tokens and wires `aria-invalid` + `aria-describedby` automatically.

### `Textarea` (`src/components/ui/Textarea.tsx`)

- **Purpose:** Multi-line text input with label, resize behavior (`none` | `vertical` | `horizontal` | `both`), helper/error text, and optional live character counter (`showCount`).
- **Sizes & Spacing:**
  - `sm`: `min-h-20` (`80px`), `px-2.5 py-1.5 text-small rounded-sm`
  - `md`: `min-h-24` (`96px`), `px-3 py-2 text-small rounded-md` (default)
  - `lg`: `min-h-32` (`128px`), `px-4 py-3 text-body rounded-md`
- **Where to Use:** Issue descriptions, release notes, feedback boxes, webhook payload templates.
- **Why to Use:** Shares exact border, focus ring, and error anatomy with `Input` while managing character budget hints cleanly.

### `Select` (`src/components/ui/Select.tsx`)

- **Purpose:** Custom WAI-ARIA `listbox` dropdown supporting keyboard navigation, disabled options, loading state, and glassmorphic menu elevation.
- **Sizes & Spacing:**
  - Trigger:
    - `sm`: `h-8` (`32px`), `px-2.5 text-small rounded-sm`
    - `md`: `h-10` (`40px`), `px-3 text-small rounded-md` (default)
    - `lg`: `h-12` (`48px`), `px-4 text-body rounded-md`
  - Dropdown option rows:
    - `sm`: `px-2.5 py-1.5 text-small`
    - `md`: `px-3 py-2 text-small`
    - `lg`: `px-4 py-2.5 text-body`
- **Where to Use:** Role assignment, priority/status selection, billing intervals, timezone pickers.
- **Why to Use:** Avoids OS-inconsistent native `<select>` popups in dark mode while supporting full arrow-key, `Home`/`End`, and typeahead/escape behavior.

### `Checkbox` (`src/components/ui/Checkbox.tsx`)

- **Purpose:** Binary or `indeterminate` (`-`) selection control with optional label, description, and validation error.
- **Sizes & Spacing:**
  - `sm`: box `16×16px` (`h-4 w-4 rounded-sm`), icon `12px`, label `text-small`
  - `md`: box `20×20px` (`h-5 w-5 rounded-sm`), icon `14px`, label `text-small` (default)
  - `lg`: box `24×24px` (`h-6 w-6 rounded-md`), icon `16px`, label `text-body`
- **Where to Use:** Multi-row selection (`DataTable` uses `sm`), consent terms, feature permission checklists.
- **Why to Use:** Supports true visual/ARIA `indeterminate` state cleanly with high-contrast Emerald Mint active fill.

### `RadioGroup` (`src/components/ui/RadioGroup.tsx`)

- **Purpose:** Mutually exclusive choice group supporting `vertical` or `horizontal` orientation and optional option descriptions.
- **Sizes & Spacing:**
  - `sm`: circle `16×16px` (`h-4 w-4`), inner dot `6px`, label `text-small`
  - `md`: circle `20×20px` (`h-5 w-5`), inner dot `8px`, label `text-small` (default)
  - `lg`: circle `24×24px` (`h-6 w-6`), inner dot `10px`, label `text-body`
- **Where to Use:** Plan tier selection, visibility scopes (`Private` / `Team` / `Public`), notification cadence.
- **Why to Use:** Roving arrow-key navigation inside `role="radiogroup"` keeps keyboard switching intuitive and fast.

### `Switch` (`src/components/ui/Switch.tsx`)

- **Purpose:** Immediate binary `role="switch"` toggle with optional `isLoading` spinner, left/right label placement, and description.
- **Sizes & Spacing:**
  - `sm`: track `36×20px` (`h-5 w-9`), thumb `16×16px` (`h-4 w-4`, translate `2px` → `18px`), spinner `10px`
  - `md`: track `44×24px` (`h-6 w-11`), thumb `20×20px` (`h-5 w-5`, translate `2px` → `22px`), spinner `12px` (default)
  - `lg`: track `56×28px` (`h-7 w-14`), thumb `24×24px` (`h-6 w-6`, translate `2px` → `30px`), spinner `14px`
- **Where to Use:** Feature flags, dark/light theme toggles, instant preference switches that apply without a Submit button.
- **Why to Use:** Clearly differentiates instant state changes from form checkboxes (`role="switch"` + `aria-checked`) and handles async toggling with an inline thumb spinner.

---

## 5. Feedback & Overlays

### `Badge` (`src/components/ui/Badge.tsx`)

- **Purpose:** Compact pill label (`neutral`, `primary`, `success`, `warning`, `error`, `info`, `outline`) with optional status `dot` and dismiss (`onRemove`) action.
- **Sizes & Spacing:**
  - `sm`: `px-2 py-0.5 text-[12px] leading-4 gap-1 rounded-full`
  - `md`: `px-2.5 py-0.5 text-small gap-1.5 rounded-full` (default)
  - `lg`: `px-3 py-1 text-small gap-1.5 rounded-full`
- **Where to Use:** Issue tags inside `KanbanBoard` cards, version pills (`v0.1.0`), category chips, numeric counters (`Pts`).
- **Why to Use:** Provides calibrated subtle dark-mode tinted surfaces (`bg-brand-subtle`, `bg-success-subtle`) with accessible text contrast and optional filter-chip removal.

### `Alert` (`src/components/ui/Alert.tsx`)

- **Purpose:** Inline contextual callout banner (`info`, `success`, `warning`, `error`, `neutral`) with title, body, action slot, and optional dismiss control.
- **Sizes & Spacing:**
  - `sm`: `p-3` (`12px`), `gap-2.5` (`10px`), `rounded-md`, `text-small`
  - `md`: `p-4` (`16px`), `gap-3` (`12px`), `rounded-lg`, `text-small` (default)
  - `lg`: `p-5` (`20px`), `gap-3.5` (`14px`), `rounded-lg`, `text-body`
- **Where to Use:** Validation error summaries (`FormErrorSummary` uses `sm`), billing warnings, inline breaking-change notices, success confirmations.
- **Why to Use:** Anchors persistent feedback cleanly inside page/form flow without hijacking attention like a modal.

### `Toast` (`ToastProvider`, `useToast`) (`src/components/ui/Toast.tsx`)

- **Purpose:** Portal-rendered transient notification stack supporting 6 viewport positions, auto-dismiss timers, and action buttons.
- **Sizes & Spacing:**
  - `sm`: `w-72` (`288px`), `p-3` (`12px`), `gap-2.5`, `text-small`
  - `md`: `w-88` (`352px`, `max-w-[calc(100vw-2rem)]`), `p-4` (`16px`), `gap-3`, `text-small` (default)
  - `lg`: `w-96` (`384px`, `max-w-[calc(100vw-2rem)]`), `p-5` (`20px`), `gap-3.5`, `text-body`
- **Where to Use:** Confirming background mutations (`Saved`, `Moved 2 issues`, `Copied to clipboard`), non-blocking error alerts.
- **Why to Use:** Safe mobile viewport clamping (`calc(100vw - 2rem)`), pause/dismiss support, and ergonomic `toast({ title, variant })` hook API.

### `Modal` (`ModalHeader`, `ModalBody`, `ModalFooter`) (`src/components/ui/Modal.tsx`)

- **Purpose:** Glassmorphic dialog overlay (`backdrop-blur-xl`) with focus trapping, body scroll locking, top emerald glow, and `Escape`/backdrop close controls.
- **Sizes & Spacing:**
  - Dialog max-widths (`max-h-[90vh]`, `rounded-xl`, outer viewport padding `p-4`):
    - `sm`: `max-w-sm` (`384px`) — destructive confirm dialogs
    - `md`: `max-w-lg` (`512px`) — standard creation/edit forms (default)
    - `lg`: `max-w-2xl` (`672px`) — rich previews, multi-column settings
  - Sub-sections: `ModalHeader` (`px-6 py-4`), `ModalBody` (`px-6 py-5 overflow-y-auto`), `ModalFooter` (`px-6 py-4 gap-3`).
- **Where to Use:** Focused creation workflows, destructive confirmations (`Confirm Delete`), detail inspection without route changes.
- **Why to Use:** Solves accessibility edge cases automatically (focus restoration, Tab loop inside modal, background scroll lock) with Nila UI's obsidian glass aesthetic.

### `Tooltip` (`src/components/ui/Tooltip.tsx`)

- **Purpose:** Lightweight hover/focus micro-popover (`top` | `bottom` | `left` | `right`) with optional shortcut badge.
- **Sizes & Spacing:**
  - `sm`: `px-2 py-1 text-[12px] leading-4 rounded-sm`
  - `md`: `px-2.5 py-1.5 text-small rounded-md` (default)
  - `lg`: `px-3 py-2 text-small max-w-xs rounded-md`
- **Where to Use:** Icon-only toolbar buttons, truncated labels, explaining disabled action reasons or keyboard shortcuts.
- **Why to Use:** Opens cleanly on both pointer hover and keyboard `focus`, avoiding hidden explanations for keyboard-only users.

---

## 6. Layout & Navigation

### `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardBody`, `CardFooter`) (`src/components/ui/Card.tsx`)

- **Purpose:** Structured surface container with `default`, `elevated`, `outlined`, and `interactive` styles.
- **Sizes & Spacing:**
  - `sm`: header/body/footer `px-4 py-3` (`16×12px`)
  - `md`: header/footer `px-6 py-4` (`24×16px`), body `px-6 py-5` (`24×20px`) (default)
  - `lg`: header/footer `px-8 py-5` (`32×20px`), body `px-8 py-6` (`32×24px`)
- **Where to Use:** Standard settings panels, detail cards, static dashboard containers, clickable index cards (`interactive`).
- **Why to Use:** Composable sub-regions ensure consistent internal padding and hairline borders (`--ds-border-subtle`) across every screen without per-page CSS overrides.

### `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`) (`src/components/ui/Tabs.tsx`)

- **Purpose:** View switcher supporting `underline`, `pills`, and `enclosed` styles plus `horizontal` or `vertical` orientation with roving `tabIndex`.
- **Sizes & Spacing:**
  - Trigger padding:
    - `sm`: `px-3 py-1.5 text-small`
    - `md`: `px-4 py-2 text-small` (default)
    - `lg`: `px-5 py-2.5 text-body`
  - List container gap: `gap-1` (`pills` adds `bg-bg-muted p-1 rounded-lg`).
- **Where to Use:** Settings sub-pages (`General | Members | Billing`), code vs. preview toggles, inspector tabs.
- **Why to Use:** Implements full WAI-ARIA Tabs pattern (`ArrowLeft`/`ArrowRight` or `ArrowUp`/`ArrowDown` + `Home`/`End`) with crisp emerald active underlines or elevated pill surfaces.

### `Accordion` (`AccordionItem`, `AccordionTrigger`, `AccordionContent`) (`src/components/ui/Accordion.tsx`)

- **Purpose:** Collapsible vertical disclosure sections (`single` or `multiple` open) in `default`, `bordered`, or `separated` variants.
- **Sizes & Spacing:**
  - Trigger: `sm` (`px-4 py-3 text-small`), `md` (`px-5 py-4 text-body`), `lg` (`px-6 py-5 text-h4`)
  - Content: `sm` (`px-4 pb-3 text-small`), `md` (`px-5 pb-4 text-small`), `lg` (`px-6 pb-5 text-body`)
- **Where to Use:** FAQs, progressive configuration drawers, API changelog sections, compact mobile filters.
- **Why to Use:** Keeps complex pages scannable while preserving keyboard navigation between section triggers.

### `Breadcrumbs` (`src/components/ui/Breadcrumbs.tsx`)

- **Purpose:** Hierarchical `<nav aria-label="Breadcrumb">` trail with automatic middle-item collapsing (`maxItems`).
- **Sizes & Spacing:**
  - `sm`: `text-[12px] leading-4 gap-1.5` (`6px`)
  - `md`: `text-small gap-2` (`8px`, default)
  - `lg`: `text-body gap-2.5` (`10px`)
- **Where to Use:** Multi-level docs headers, workspace/project/folder navigation (`Workspace > Team > Project`).
- **Why to Use:** Handles `aria-current="page"` and overflow collapsing (`...`) cleanly without breaking flex wrapping on mobile screens.

### `Avatar` & `AvatarGroup` (`src/components/ui/Avatar.tsx`)

- **Purpose:** User identity badge with automatic image error fallback to uppercase initials or silhouette icon, plus presence dot (`online`, `offline`, `busy`, `away`).
- **Sizes & Spacing:**
  - `sm`: `32×32px` (`h-8 w-8 text-[12px]`), icon `16px`, status dot `8px`
  - `md`: `40×40px` (`h-10 w-10 text-small`), icon `20px`, status dot `10px` (default)
  - `lg`: `48×48px` (`h-12 w-12 text-body`), icon `24px`, status dot `12px`
  - Shapes: `circle` (`rounded-full`) or `rounded` (`rounded-lg`); `AvatarGroup` stacks with overlapping negative spacing and `+N` overflow badge.
- **Where to Use:** Assignees inside `DataTable` (`sm`) and `KanbanBoard` (`sm`), profile menus (`md`/`lg`), collaborator stacks (`AvatarGroup`).
- **Why to Use:** Gracefully handles missing or broken `src` URLs without layout shifts and displays calibrated semantic presence indicators.

---

## 7. Quick Decision Cheat Sheet ("Which Component Should I Pick?")

| Need | Choose | Avoid / Alternative |
| :--- | :--- | :--- |
| Featured card with cursor glow | `SpotlightCard` (`variant="featured"`) | Plain `Card` (use `Card` for standard forms/content) |
| Instant action without leaving page | `Toast` (`useToast`) | `Modal` (too disruptive) or `Alert` (better for persistent inline context) |
| Validation errors on form submit | `FormErrorSummary` (`Alert` `sm`) + field `error` | `Toast` alone (disappears before user fixes fields) |
| Instant preference toggle (auto-saves) | `Switch` | `Checkbox` (save checkboxes for multi-select or submit-gated forms) |
| Primary vs. secondary choice + variants | `SplitButton` or `ButtonGroup` | Multiple standalone buttons cluttering a narrow toolbar |
| Editing a card title or section header quickly | `InlineEditableText` | Opening a `Modal` for a 1-field text change |
| Dense structured records with bulk actions | `DataTable` | Manual `<Card>` lists (lose sorting, `aria-sort`, and bulk selection) |
| Status pipeline across stages | `KanbanBoard` | `DataTable` (better when comparing many numeric/text columns at once) |
