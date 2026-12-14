import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Badge,
  Breadcrumbs,
  Button,
  CommandMenu,
  Kbd,
  SpotlightCard,
  ToastProvider,
  useToast,
  type CommandItem,
} from '@/components/ui'
import { cn } from '@/lib/cn'
import { AccordionDoc, AvatarDoc, BreadcrumbsDoc, CardDoc, TabsDoc } from './docs/LayoutDocs'
import {
  AlertDoc,
  BadgeDoc,
  CommandMenuDoc,
  ModalDoc,
  ToastDoc,
  TooltipDoc,
} from './docs/FeedbackDocs'
import {
  ButtonDoc,
  CheckboxDoc,
  InputDoc,
  RadioGroupDoc,
  SelectDoc,
  SwitchDoc,
  TextareaDoc,
} from './docs/FormControlsDocs'
import { ColorsDoc, SpacingDoc, TypographyDoc } from './docs/FoundationsDocs'
import { CalendarDoc } from './docs/CalendarDocs'
import { ComponentSpecSection } from './docs/ComponentSpecSection'
import { FormDoc } from './docs/FormDocs'
import { DataTableDoc, KanbanBoardDoc } from './docs/WorkspaceDocs'
import {
  InlineEditableDoc,
  SignatureCraftDoc,
  SpotlightCardDoc,
  StatusIndicatorDoc,
} from './docs/SignatureCraftDocs'
import { DOC_CATEGORIES, DOC_ITEMS, type DocItemId } from './docs/types'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" strokeLinecap="round" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} className="h-4 w-4" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
    </svg>
  )
}

function CommandIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4" aria-hidden="true">
      <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
    </svg>
  )
}

function CopyCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} className="h-4 w-4 text-primary-400" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LayersGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4 text-brand-text" aria-hidden="true">
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" strokeLinejoin="round" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function KeyboardGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4 text-brand-text" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7.5 14.5h9" strokeLinecap="round" />
    </svg>
  )
}

function GridGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4 text-brand-text" aria-hidden="true">
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </svg>
  )
}

function BoltGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4 text-brand-text" aria-hidden="true">
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" strokeLinejoin="round" />
    </svg>
  )
}

const INSTALL_COMMAND = 'npm install @your-username/nila-ui'

const HERO_PILLARS = [
  {
    title: 'Obsidian & Mint Tokens',
    description: 'Deep #08090A surfaces with #34D399 emerald accents.',
    icon: <LayersGlyph />,
  },
  {
    title: 'Keyboard-First UX',
    description: 'Native ⌘K Command Palette and accessible shortcut primitives.',
    icon: <KeyboardGlyph />,
  },
  {
    title: 'Workspace Primitives',
    description: 'Built-in Calendar, DataTable, and drag-and-drop KanbanBoard.',
    icon: <GridGlyph />,
  },
  {
    title: 'Zero-Bloat Bundle',
    description: 'Lightweight TypeScript components with full .d.ts support.',
    icon: <BoltGlyph />,
  },
] as const

function NilaLogoMark() {
  return (
    <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary-400/30 bg-bg-surface-elevated shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_16px_rgba(52,211,153,0.22)]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5 drop-shadow-[0_0_6px_rgba(52,211,153,0.65)]"
      >
        <defs>
          <linearGradient id="nila-crescent-grad" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6EE7B7" />
            <stop offset="60%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        {/* Outer eclipse ring */}
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="url(#nila-crescent-grad)"
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />
        {/* Geometric crescent moon */}
        <path
          d="M14.75 4.65A7.6 7.6 0 1 0 19.35 14.75A6.2 6.2 0 0 1 14.75 4.65Z"
          fill="url(#nila-crescent-grad)"
        />
      </svg>
    </span>
  )
}

function getInitialDocId(): DocItemId {
  if (typeof window === 'undefined') return 'signature-craft'
  const hash = window.location.hash.replace(/^#/, '')
  const matched = DOC_ITEMS.find((item) => item.id === hash)
  return matched ? matched.id : 'signature-craft'
}

/**
 * Dark-Mode First: defaults to true (Obsidian dark) unless 'light' was explicitly stored.
 */
function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return true
  const stored = window.localStorage.getItem('nila-ui-theme')
  if (stored === 'light') return false
  return true
}

function renderActiveContent(id: DocItemId, onOpenCommandMenu: () => void) {
  switch (id) {
    case 'signature-craft':
      return <SignatureCraftDoc onOpenCommandMenu={onOpenCommandMenu} />
    case 'spotlight-card':
      return <SpotlightCardDoc />
    case 'status-indicator':
      return <StatusIndicatorDoc />
    case 'inline-editable':
      return <InlineEditableDoc />
    case 'data-table':
      return <DataTableDoc />
    case 'kanban-board':
      return <KanbanBoardDoc />
    case 'colors':
      return <ColorsDoc />
    case 'typography':
      return <TypographyDoc />
    case 'spacing':
      return <SpacingDoc />
    case 'button':
      return <ButtonDoc />
    case 'input':
      return <InputDoc />
    case 'textarea':
      return <TextareaDoc />
    case 'select':
      return <SelectDoc />
    case 'checkbox':
      return <CheckboxDoc />
    case 'radio-group':
      return <RadioGroupDoc />
    case 'switch':
      return <SwitchDoc />
    case 'calendar':
      return <CalendarDoc />
    case 'form':
      return <FormDoc />
    case 'badge':
      return <BadgeDoc />
    case 'alert':
      return <AlertDoc />
    case 'toast':
      return <ToastDoc />
    case 'modal':
      return <ModalDoc />
    case 'tooltip':
      return <TooltipDoc />
    case 'command-menu':
      return <CommandMenuDoc />
    case 'card':
      return <CardDoc />
    case 'tabs':
      return <TabsDoc />
    case 'accordion':
      return <AccordionDoc />
    case 'breadcrumbs':
      return <BreadcrumbsDoc />
    case 'avatar':
      return <AvatarDoc />
  }
}

function DocsShell() {
  const [activeId, setActiveId] = useState<DocItemId>(getInitialDocId)
  const [searchQuery, setSearchQuery] = useState('')
  const [darkMode, setDarkMode] = useState<boolean>(getInitialTheme)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [installCopied, setInstallCopied] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const componentsSectionRef = useRef<HTMLElement>(null)
  const { toast } = useToast()

  const handleCopyInstall = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = INSTALL_COMMAND
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setInstallCopied(true)
    toast({
      title: 'Install command copied',
      description: INSTALL_COMMAND,
      variant: 'success',
      duration: 2200,
    })
    window.setTimeout(() => setInstallCopied(false), 2000)
  }, [toast])

  const scrollToComponents = useCallback(() => {
    componentsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    document.documentElement.classList.toggle('light', !darkMode)
    window.localStorage.setItem('nila-ui-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    window.history.replaceState(null, '', `#${activeId}`)
  }, [activeId])

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialDocId()
      setActiveId(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      const isTyping =
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        Boolean((document.activeElement as HTMLElement | null)?.isContentEditable)

      if (event.key === '/' && !commandOpen && !isTyping) {
        event.preventDefault()
        searchInputRef.current?.focus()
      } else if (
        event.key.toLowerCase() === 'c' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !commandOpen &&
        !isTyping
      ) {
        event.preventDefault()
        void handleCopyInstall()
      } else if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleGlobalKey)
    return () => window.removeEventListener('keydown', handleGlobalKey)
  }, [commandOpen, handleCopyInstall, mobileMenuOpen])

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return DOC_ITEMS
    return DOC_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q)),
    )
  }, [searchQuery])

  const activeItem = DOC_ITEMS.find((item) => item.id === activeId) ?? DOC_ITEMS[0]
  const activeIndex = DOC_ITEMS.findIndex((item) => item.id === activeItem.id)
  const prevItem = activeIndex > 0 ? DOC_ITEMS[activeIndex - 1] : null
  const nextItem = activeIndex < DOC_ITEMS.length - 1 ? DOC_ITEMS[activeIndex + 1] : null

  const selectItem = (id: DocItemId, scrollTarget: 'top' | 'components' = 'components') => {
    setActiveId(id)
    setMobileMenuOpen(false)
    if (scrollTarget === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      componentsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const commandItems = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = DOC_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: item.title,
      description: item.category,
      group:
        item.category === 'Signature Craft' || item.category === 'Foundations'
          ? item.category
          : 'Components',
      keywords: item.keywords,
      onSelect: () => selectItem(item.id),
    }))

    return [
      {
        id: 'action-toggle-theme',
        label: darkMode ? 'Switch to Daylight Mode' : 'Switch to Obsidian Dark Mode',
        description: 'Toggle global color theme tokens',
        group: 'Quick Actions',
        shortcut: ['⌘', 'T'],
        icon: darkMode ? <SunIcon /> : <MoonIcon />,
        onSelect: () => setDarkMode((prev) => !prev),
      },
      {
        id: 'action-toast',
        label: 'Trigger Sample Toast',
        description: 'Preview glassmorphic live toast notification',
        group: 'Quick Actions',
        icon: <CommandIcon />,
        onSelect: () =>
          toast({
            title: 'Nila UI Emerald Mint active',
            description: 'Obsidian surfaces (#08090A) paired with #34D399 accents.',
            variant: 'success',
          }),
      },
      ...navItems,
    ]
  }, [darkMode, toast])

  const sidebarContent = (
    <nav aria-label="Design system navigation" className="space-y-6 p-4">
      {filteredItems.length === 0 ? (
        <div className="rounded-lg border border-border-subtle bg-bg-surface p-4 text-center">
          <p className="text-small text-text-secondary">
            No matches for &ldquo;{searchQuery}&rdquo;
          </p>
          <Button
            size="sm"
            variant="outline"
            className="mt-3"
            onClick={() => setSearchQuery('')}
          >
            Clear search
          </Button>
        </div>
      ) : (
        DOC_CATEGORIES.map((category) => {
          const items = filteredItems.filter((item) => item.category === category)
          if (items.length === 0) return null

          return (
            <div key={category} className="space-y-1">
              <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                {category}
              </p>
              <ul className="space-y-0.5">
                {items.map((item) => {
                  const isActive = item.id === activeId
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectItem(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'flex w-full items-center justify-between rounded-md border px-2.5 py-1.5 text-left text-small',
                          'transition-all duration-150 ease-linear-ui',
                          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
                          isActive
                            ? 'border-border-default bg-bg-muted font-medium text-text-primary shadow-highlight-subtle'
                            : 'border-transparent font-normal text-text-secondary hover:bg-bg-muted/60 hover:text-text-primary',
                        )}
                      >
                        <span className="truncate">{item.title}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                          />
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })
      )}
    </nav>
  )

  return (
    <div className="relative min-h-screen overflow-x-clip bg-bg-canvas text-text-primary transition-colors duration-150 ease-linear-ui">
      {/* Subtle radial obsidian glow at top of viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-80 bg-glow-brand"
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 h-16 border-b border-border-subtle bg-bg-surface/85 backdrop-blur-xl">
        <div className="flex h-full items-center justify-between gap-2.5 px-3 sm:gap-4 sm:px-6">
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={cn(
                'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-subtle',
                'bg-bg-surface text-text-primary shadow-highlight-subtle transition-colors duration-150 ease-linear-ui',
                'hover:bg-bg-muted lg:hidden',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
              )}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>

            <button
              type="button"
              onClick={() => selectItem('signature-craft', 'top')}
              className="flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus"
            >
              <NilaLogoMark />
              <span className="text-body font-semibold tracking-tight text-text-primary sm:text-h4">
                Nila UI
              </span>
            </button>
            <Badge variant="primary" size="sm" className="hidden md:inline-flex">
              v0.1.0
            </Badge>
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-2.5">
            {/* Sidebar Search Filter */}
            <div className="relative min-w-0 flex-1 sm:max-w-64">
              <span className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-text-muted sm:left-3">
                <SearchIcon />
              </span>
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter..."
                aria-label="Filter components and foundations"
                className={cn(
                  'h-8.5 w-full min-w-0 rounded-md border border-border-default bg-bg-canvas/70 pl-8 pr-2 text-small text-text-primary sm:pl-9 sm:pr-8',
                  'placeholder:text-text-muted shadow-highlight-subtle transition-all duration-150 ease-linear-ui',
                  'hover:border-border-strong focus:border-brand focus:bg-bg-surface-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus/35',
                )}
              />
              {!searchQuery && (
                <span className="pointer-events-none absolute inset-y-0 right-2 hidden items-center sm:flex">
                  <Kbd size="sm" variant="subtle">
                    /
                  </Kbd>
                </span>
              )}
            </div>

            {/* Live Cmd+K Command Palette Trigger */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command menu (Cmd+K)"
              leftIcon={<CommandIcon />}
              className="shrink-0"
            >
              <span className="hidden md:inline">Command</span>
              <Kbd size="sm" variant="subtle" keys={['⌘', 'K']} className="hidden sm:inline-flex" />
            </Button>

            {/* Light / Dark Theme Switcher */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={darkMode}
              leftIcon={darkMode ? <SunIcon /> : <MoonIcon />}
              className="shrink-0"
            >
              <span className="hidden lg:inline">{darkMode ? 'Daylight' : 'Obsidian'}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Fixed Left Sidebar (Desktop) */}
      <aside
        aria-label="Sidebar"
        className="fixed top-16 bottom-0 left-0 z-20 hidden w-64 overflow-y-auto border-r border-border-subtle bg-bg-surface/60 backdrop-blur-md lg:block"
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-30 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 top-16 bg-black/65 backdrop-blur-xs"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto border-r border-border-default bg-bg-surface-elevated/95 backdrop-blur-xl shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 min-w-0 lg:pl-64">
        <main className="mx-auto max-w-5xl min-w-0 px-4 py-8 sm:px-8 sm:py-10">
          {/* Hero Introduction Section */}
          <section
            aria-labelledby="hero-heading"
            className="mb-12 space-y-8 border-b border-border-subtle pb-10"
          >
            <div className="space-y-5">
              {/* Version Pill Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-border-default bg-bg-surface/90 bg-noise px-3 py-1 text-[12px] font-medium text-text-secondary shadow-highlight-subtle">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#34D399] shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                />
                <span>v1.0.0 &bull; Open Source Design System</span>
              </div>

              {/* Hero Headline */}
              <h1
                id="hero-heading"
                className="max-w-3xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-text-primary sm:text-[3rem]"
              >
                <span className="bg-gradient-to-r from-primary-300 via-primary-400 to-text-primary bg-clip-text text-transparent light:from-primary-700 light:via-primary-500 light:to-neutral-900">
                  Precision-crafted
                </span>{' '}
                UI for modern workspaces.
              </h1>

              {/* Hero Description */}
              <p className="max-w-2xl text-body leading-relaxed text-text-secondary sm:text-[1.0625rem]">
                Nila UI is a dark-mode-first React and Tailwind CSS design system featuring deep
                obsidian surfaces, 1px hairline borders, keyboard-first workflows, and
                zero-dependency interactive components.
              </p>

              {/* Interactive Hero Actions & Install Snippet */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button variant="primary" size="lg" onClick={scrollToComponents}>
                  Explore Components
                </Button>

                <button
                  type="button"
                  onClick={handleCopyInstall}
                  aria-label="Copy npm install command"
                  aria-live="polite"
                  className={cn(
                    'group inline-flex h-11 max-w-full items-center gap-3 rounded-md border border-border-default',
                    'bg-bg-surface/90 bg-noise px-3.5 font-mono text-small text-text-primary shadow-highlight-subtle',
                    'transition-all duration-150 ease-out-expo active:scale-[0.98]',
                    'hover:border-border-strong hover:bg-bg-muted',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-canvas',
                  )}
                >
                  <span aria-hidden="true" className="select-none font-semibold text-primary-400">
                    $
                  </span>
                  <span className="truncate">{INSTALL_COMMAND}</span>
                  <span className="flex shrink-0 items-center gap-1.5 pl-1">
                    {installCopied ? (
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-primary-400">
                        <CopyCheckIcon />
                        <span>Copied</span>
                      </span>
                    ) : (
                      <Kbd size="sm" variant="subtle">
                        C
                      </Kbd>
                    )}
                  </span>
                </button>
              </div>
            </div>

            {/* 4-Column Feature Highlights Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {HERO_PILLARS.map((pillar) => (
                <SpotlightCard key={pillar.title} size="sm" className="h-full">
                  <div className="space-y-2.5">
                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-default bg-brand-subtle shadow-highlight-subtle">
                      {pillar.icon}
                    </div>
                    <h2 className="text-small font-semibold text-text-primary">{pillar.title}</h2>
                    <p className="text-[12px] leading-relaxed text-text-secondary">
                      {pillar.description}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* Active Foundations & Components Showcase Section */}
          <section
            ref={componentsSectionRef}
            id="explore-components"
            className="scroll-mt-24"
          >
            <div className="mb-8 space-y-3 border-b border-border-subtle pb-6">
              <Breadcrumbs
                size="sm"
                items={[
                  { label: 'Nila UI', onClick: () => selectItem('signature-craft', 'top') },
                  { label: activeItem.category },
                  { label: activeItem.title, current: true },
                ]}
              />
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-h1 text-text-primary">{activeItem.title}</h2>
                <Badge variant="primary" size="sm">
                  {activeItem.category}
                </Badge>
              </div>
              <p className="max-w-3xl text-body text-text-secondary">{activeItem.description}</p>
            </div>

            {renderActiveContent(activeItem.id, () => setCommandOpen(true))}

            <ComponentSpecSection itemId={activeItem.id} />
          </section>

          {/* Prev / Next Navigation Footer */}
          <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
            {prevItem ? (
              <Button variant="outline" size="sm" onClick={() => selectItem(prevItem.id)}>
                &larr; {prevItem.title}
              </Button>
            ) : (
              <span />
            )}

            {nextItem ? (
              <Button variant="outline" size="sm" onClick={() => selectItem(nextItem.id)}>
                {nextItem.title} &rarr;
              </Button>
            ) : (
              <span />
            )}
          </footer>
        </main>
      </div>

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        items={commandItems}
      />
    </div>
  )
}

export function App() {
  return (
    <ToastProvider position="bottom-right">
      <DocsShell />
    </ToastProvider>
  )
}

export default App
