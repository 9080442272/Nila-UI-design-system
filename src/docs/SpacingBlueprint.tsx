import { useState } from 'react'
import { cn } from '@/lib/cn'
import type { ComponentSpec } from './componentSpecs'
import type { DocItemId } from './types'

type AnatomyKind = 'control' | 'surface' | 'binary' | 'grid'

interface SizeVisualSpec {
  heightLabel: string
  paddingXLabel: string
  paddingYLabel: string
  gapLabel: string
  radiusLabel: string
  fontSizeLabel: string
  lineHeightLabel: string
  letterSpacingLabel: string
  previewHeightPx: number
  previewRadiusPx: number
  sampleFontPx: number
  sampleLineHeight: number
  sampleLetterSpacing: string
}

interface BlueprintConfig {
  kind: AnatomyKind
  sampleLine1: string
  sampleLine2: string
  elementLabel: string
  tiers: SizeVisualSpec[]
}

const DEFAULT_SMALL_TEXT = {
  fontSizeLabel: '13px (0.8125rem)',
  lineHeightLabel: '1.45 (18.9px)',
  letterSpacingLabel: '0em',
  sampleFontPx: 20,
  sampleLineHeight: 1.45,
  sampleLetterSpacing: '0em',
} as const

const DEFAULT_BODY_TEXT = {
  fontSizeLabel: '15px (0.9375rem)',
  lineHeightLabel: '1.55 (23.3px)',
  letterSpacingLabel: '-0.005em',
  sampleFontPx: 22,
  sampleLineHeight: 1.55,
  sampleLetterSpacing: '-0.005em',
} as const

const DEFAULT_COMPACT_TEXT = {
  fontSizeLabel: '12px (0.75rem)',
  lineHeightLabel: '1.33 (16px)',
  letterSpacingLabel: '0em',
  sampleFontPx: 18,
  sampleLineHeight: 1.33,
  sampleLetterSpacing: '0em',
} as const

const BLUEPRINTS: Partial<Record<DocItemId, BlueprintConfig>> = {
  'signature-craft': {
    kind: 'control',
    sampleLine1: 'Command keycap',
    sampleLine2: 'shortcut tokens',
    elementLabel: '⌘K',
    tiers: [
      {
        heightLabel: '18px (h-4.5)',
        paddingXLabel: '4px (px-1)',
        paddingYLabel: '0px',
        gapLabel: '4px (gap-1)',
        radiusLabel: '4px (rounded-[4px])',
        fontSizeLabel: '10px mono',
        lineHeightLabel: '1.0 (10px)',
        letterSpacingLabel: '0em',
        previewHeightPx: 30,
        previewRadiusPx: 4,
        sampleFontPx: 18,
        sampleLineHeight: 1.25,
        sampleLetterSpacing: '0em',
      },
      {
        heightLabel: '22px (h-5.5)',
        paddingXLabel: '6px (px-1.5)',
        paddingYLabel: '0px',
        gapLabel: '4px (gap-1)',
        radiusLabel: '4px (rounded-sm)',
        fontSizeLabel: '11px mono',
        lineHeightLabel: '1.0 (11px)',
        letterSpacingLabel: '0em',
        previewHeightPx: 34,
        previewRadiusPx: 4,
        sampleFontPx: 19,
        sampleLineHeight: 1.3,
        sampleLetterSpacing: '0em',
      },
      {
        heightLabel: '26px (h-6.5)',
        paddingXLabel: '8px (px-2)',
        paddingYLabel: '0px',
        gapLabel: '4px (gap-1)',
        radiusLabel: '4px (rounded-sm)',
        fontSizeLabel: '12px mono',
        lineHeightLabel: '1.0 (12px)',
        letterSpacingLabel: '0em',
        previewHeightPx: 38,
        previewRadiusPx: 6,
        sampleFontPx: 20,
        sampleLineHeight: 1.35,
        sampleLetterSpacing: '0em',
      },
    ],
  },

  'spotlight-card': {
    kind: 'surface',
    sampleLine1: 'Spotlight surface',
    sampleLine2: 'radial border glow',
    elementLabel: 'SpotlightCard',
    tiers: [
      {
        heightLabel: 'Auto (1px border)',
        paddingXLabel: '16px (p-4)',
        paddingYLabel: '16px (p-4)',
        gapLabel: '10px (space-y-2.5)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 68,
        previewRadiusPx: 14,
      },
      {
        heightLabel: 'Auto (1px border)',
        paddingXLabel: '24px (p-6)',
        paddingYLabel: '24px (p-6)',
        gapLabel: '16px (space-y-4)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 76,
        previewRadiusPx: 16,
      },
      {
        heightLabel: 'Auto (1px border)',
        paddingXLabel: '32px (p-8)',
        paddingYLabel: '32px (p-8)',
        gapLabel: '20px (space-y-5)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 84,
        previewRadiusPx: 16,
      },
    ],
  },

  'status-indicator': {
    kind: 'binary',
    sampleLine1: 'In Progress',
    sampleLine2: 'High priority',
    elementLabel: 'In Progress',
    tiers: [
      {
        heightLabel: '12px icon (h-3)',
        paddingXLabel: '8px (px-2)',
        paddingYLabel: '2px (py-0.5)',
        gapLabel: '6px (gap-1.5)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_COMPACT_TEXT,
        previewHeightPx: 28,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '14px icon (h-3.5)',
        paddingXLabel: '10px (px-2.5)',
        paddingYLabel: '4px (py-1)',
        gapLabel: '8px (gap-2)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '16px icon (h-4)',
        paddingXLabel: '12px (px-3)',
        paddingYLabel: '4px (py-1)',
        gapLabel: '8px (gap-2)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 36,
        previewRadiusPx: 999,
      },
    ],
  },

  'inline-editable': {
    kind: 'control',
    sampleLine1: 'Inline editable',
    sampleLine2: 'workspace title',
    elementLabel: 'Edit project title',
    tiers: [
      {
        heightLabel: 'Auto (~28px)',
        paddingXLabel: '8px (px-2)',
        paddingYLabel: '4px (py-1)',
        gapLabel: '8px (gap-2)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 8,
      },
      {
        heightLabel: 'Auto (~32px)',
        paddingXLabel: '8px (px-2)',
        paddingYLabel: '4px (py-1)',
        gapLabel: '8px (gap-2)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 36,
        previewRadiusPx: 8,
      },
      {
        heightLabel: 'Auto (~36px)',
        paddingXLabel: '8px (px-2)',
        paddingYLabel: '4px (py-1)',
        gapLabel: '8px (gap-2)',
        radiusLabel: '8px (rounded-md)',
        fontSizeLabel: '18px–22px (h4/h3)',
        lineHeightLabel: '1.35 (24.3px)',
        letterSpacingLabel: '-0.01em',
        previewHeightPx: 42,
        previewRadiusPx: 8,
        sampleFontPx: 23,
        sampleLineHeight: 1.35,
        sampleLetterSpacing: '-0.01em',
      },
    ],
  },

  'data-table': {
    kind: 'grid',
    sampleLine1: 'Sortable cell',
    sampleLine2: 'tabular rows',
    elementLabel: 'DataTable Grid',
    tiers: [
      {
        heightLabel: '36px row · 40px chk',
        paddingXLabel: '12px (px-3)',
        paddingYLabel: '8px (py-2)',
        gapLabel: '12px (toolbar gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_COMPACT_TEXT,
        previewHeightPx: 66,
        previewRadiusPx: 14,
      },
      {
        heightLabel: '44px row · 40px chk',
        paddingXLabel: '16px (px-4)',
        paddingYLabel: '12px (py-3)',
        gapLabel: '12px (toolbar gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 16,
      },
      {
        heightLabel: '52px row · 40px chk',
        paddingXLabel: '20px (px-5)',
        paddingYLabel: '14px (py-3.5)',
        gapLabel: '12px (toolbar gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 82,
        previewRadiusPx: 16,
      },
    ],
  },

  'kanban-board': {
    kind: 'grid',
    sampleLine1: 'Kanban workflow',
    sampleLine2: 'drag drop stages',
    elementLabel: 'Kanban Columns',
    tiers: [
      {
        heightLabel: 'min-h-64 (256px col)',
        paddingXLabel: '12px (p-3)',
        paddingYLabel: '12px (p-3)',
        gapLabel: '16px cols / 10px cards',
        radiusLabel: '16px col / 12px card',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 14,
      },
      {
        heightLabel: 'Fluid card · 20px btn',
        paddingXLabel: '12px (p-3)',
        paddingYLabel: '12px (p-3)',
        gapLabel: '8px meta (mb-1.5/2)',
        radiusLabel: '12px (rounded-lg)',
        fontSizeLabel: '11px mono / 13px title',
        lineHeightLabel: '1.45 (18.9px)',
        letterSpacingLabel: '0em',
        previewHeightPx: 74,
        previewRadiusPx: 12,
        sampleFontPx: 20,
        sampleLineHeight: 1.45,
        sampleLetterSpacing: '0em',
      },
      {
        heightLabel: '20px badge · 24px +',
        paddingXLabel: '6px (px-1.5)',
        paddingYLabel: '0px',
        gapLabel: '8px (gap-2)',
        radiusLabel: '9999px (rounded-full)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 66,
        previewRadiusPx: 12,
      },
    ],
  },

  button: {
    kind: 'control',
    sampleLine1: 'Primary action',
    sampleLine2: 'label & spacing',
    elementLabel: 'Save changes',
    tiers: [
      {
        heightLabel: '32px (h-8)',
        paddingXLabel: '12px (px-3)',
        paddingYLabel: '0px',
        gapLabel: '6px (gap-1.5)',
        radiusLabel: '4px (rounded-sm)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '36px (h-9)',
        paddingXLabel: '14px (px-3.5)',
        paddingYLabel: '0px',
        gapLabel: '8px (gap-2)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 36,
        previewRadiusPx: 8,
      },
      {
        heightLabel: '44px (h-11)',
        paddingXLabel: '20px (px-5)',
        paddingYLabel: '0px',
        gapLabel: '10px (gap-2.5)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 44,
        previewRadiusPx: 8,
      },
    ],
  },

  input: {
    kind: 'control',
    sampleLine1: 'Input value',
    sampleLine2: 'helper & spacing',
    elementLabel: 'workspace-slug',
    tiers: [
      {
        heightLabel: '32px (h-8)',
        paddingXLabel: '10px (pl-8 icon / pr-14 kbd)',
        paddingYLabel: '0px',
        gapLabel: '6px (space-y-1.5)',
        radiusLabel: '4px (rounded-sm)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '36px (h-9)',
        paddingXLabel: '12px (pl-9 icon / pr-16 kbd)',
        paddingYLabel: '0px',
        gapLabel: '6px (space-y-1.5)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 36,
        previewRadiusPx: 8,
      },
      {
        heightLabel: '44px (h-11)',
        paddingXLabel: '16px (pl-11 icon / pr-20 kbd)',
        paddingYLabel: '0px',
        gapLabel: '6px (space-y-1.5)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 44,
        previewRadiusPx: 8,
      },
    ],
  },

  textarea: {
    kind: 'surface',
    sampleLine1: 'Line height and',
    sampleLine2: 'letter spacing',
    elementLabel: 'Multi-line description',
    tiers: [
      {
        heightLabel: '80px (min-h-20)',
        paddingXLabel: '10px (px-2.5)',
        paddingYLabel: '6px (py-1.5)',
        gapLabel: '6px (space-y-1.5)',
        radiusLabel: '4px (rounded-sm)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 66,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '96px (min-h-24)',
        paddingXLabel: '12px (px-3)',
        paddingYLabel: '8px (py-2)',
        gapLabel: '6px (space-y-1.5)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 8,
      },
      {
        heightLabel: '128px (min-h-32)',
        paddingXLabel: '16px (px-4)',
        paddingYLabel: '12px (py-3)',
        gapLabel: '6px (space-y-1.5)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 84,
        previewRadiusPx: 8,
      },
    ],
  },

  select: {
    kind: 'control',
    sampleLine1: 'Selected option',
    sampleLine2: 'listbox spacing',
    elementLabel: 'Engineering Lead',
    tiers: [
      {
        heightLabel: '32px (h-8)',
        paddingXLabel: '10px (px-2.5)',
        paddingYLabel: '6px option (py-1.5)',
        gapLabel: '8px (gap-2)',
        radiusLabel: '4px (rounded-sm)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '40px (h-10)',
        paddingXLabel: '12px (px-3)',
        paddingYLabel: '8px option (py-2)',
        gapLabel: '8px (gap-2)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 40,
        previewRadiusPx: 8,
      },
      {
        heightLabel: '48px (h-12)',
        paddingXLabel: '16px (px-4)',
        paddingYLabel: '10px option (py-2.5)',
        gapLabel: '8px (gap-2)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 46,
        previewRadiusPx: 8,
      },
    ],
  },

  checkbox: {
    kind: 'binary',
    sampleLine1: 'Accept workspace',
    sampleLine2: 'security policy',
    elementLabel: 'Enable SSO login',
    tiers: [
      {
        heightLabel: '16×16px (h-4 w-4)',
        paddingXLabel: '0px box · 12px icon',
        paddingYLabel: '0px',
        gapLabel: '10px (gap-2.5)',
        radiusLabel: '4px (rounded-sm)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 26,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '20×20px (h-5 w-5)',
        paddingXLabel: '0px box · 14px icon',
        paddingYLabel: '0px',
        gapLabel: '10px (gap-2.5)',
        radiusLabel: '4px (rounded-sm)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 30,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '24×24px (h-6 w-6)',
        paddingXLabel: '0px box · 16px icon',
        paddingYLabel: '0px',
        gapLabel: '12px (gap-3)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 34,
        previewRadiusPx: 8,
      },
    ],
  },

  'radio-group': {
    kind: 'binary',
    sampleLine1: 'Workspace visibility',
    sampleLine2: 'option selection',
    elementLabel: 'Team Workspace',
    tiers: [
      {
        heightLabel: '16×16px (6px dot)',
        paddingXLabel: '0px circle',
        paddingYLabel: '0px',
        gapLabel: '10px (gap-2.5)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 26,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '20×20px (8px dot)',
        paddingXLabel: '0px circle',
        paddingYLabel: '0px',
        gapLabel: '12px (gap-3)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 30,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '24×24px (10px dot)',
        paddingXLabel: '0px circle',
        paddingYLabel: '0px',
        gapLabel: '12px (gap-3)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 34,
        previewRadiusPx: 999,
      },
    ],
  },

  switch: {
    kind: 'binary',
    sampleLine1: 'Instant toggle',
    sampleLine2: 'preference state',
    elementLabel: 'Deploy previews',
    tiers: [
      {
        heightLabel: '36×20px track (16px thumb)',
        paddingXLabel: '2px → 18px travel',
        paddingYLabel: '2px inset',
        gapLabel: '12px (gap-3)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 24,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '44×24px track (20px thumb)',
        paddingXLabel: '2px → 22px travel',
        paddingYLabel: '2px inset',
        gapLabel: '12px (gap-3)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 28,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '56×28px track (24px thumb)',
        paddingXLabel: '2px → 30px travel',
        paddingYLabel: '2px inset',
        gapLabel: '12px (gap-3)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 999,
      },
    ],
  },

  calendar: {
    kind: 'grid',
    sampleLine1: 'Tabular dates',
    sampleLine2: '7-column alignment',
    elementLabel: 'Calendar 7×6 Grid',
    tiers: [
      {
        heightLabel: 'w-264px · 32px cell · 32px trg',
        paddingXLabel: '16px (p-4) / 10px trg',
        paddingYLabel: '16px (p-4)',
        gapLabel: '4px (space-y-1)',
        radiusLabel: '16px / 8px cell',
        ...DEFAULT_COMPACT_TEXT,
        previewHeightPx: 68,
        previewRadiusPx: 14,
      },
      {
        heightLabel: 'w-296px · 36px cell · 36px trg',
        paddingXLabel: '16px (p-4) / 12px trg',
        paddingYLabel: '16px (p-4)',
        gapLabel: '4px (space-y-1)',
        radiusLabel: '16px / 8px cell',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 16,
      },
      {
        heightLabel: 'w-328px · 40px cell · 44px trg',
        paddingXLabel: '16px (p-4) / 16px trg',
        paddingYLabel: '16px (p-4)',
        gapLabel: '4px (space-y-1)',
        radiusLabel: '16px / 8px cell',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 82,
        previewRadiusPx: 16,
      },
    ],
  },

  form: {
    kind: 'surface',
    sampleLine1: 'Form sections &',
    sampleLine2: 'aligned actions',
    elementLabel: 'Form Container',
    tiers: [
      {
        heightLabel: 'Fluid · space-y-6 (24px)',
        paddingXLabel: '24px (p-6 surface)',
        paddingYLabel: '24px (p-6 surface)',
        gapLabel: '24px sections (space-y-6)',
        radiusLabel: '16px (rounded-xl)',
        fontSizeLabel: '18px legend (h4)',
        lineHeightLabel: '1.35 (24.3px)',
        letterSpacingLabel: '-0.01em',
        previewHeightPx: 78,
        previewRadiusPx: 16,
        sampleFontPx: 22,
        sampleLineHeight: 1.35,
        sampleLetterSpacing: '-0.01em',
      },
      {
        heightLabel: '1 / 2 / 3 Grid Columns',
        paddingXLabel: '0px',
        paddingYLabel: '24px bordered (pb-6)',
        gapLabel: '16px fields (gap-4)',
        radiusLabel: '8px inner inputs',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 12,
      },
      {
        heightLabel: 'Action footer bar',
        paddingXLabel: '0px',
        paddingYLabel: '20px top (pt-5)',
        gapLabel: '12px buttons (gap-3)',
        radiusLabel: '8px buttons',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 66,
        previewRadiusPx: 8,
      },
    ],
  },

  badge: {
    kind: 'binary',
    sampleLine1: 'Status badge',
    sampleLine2: 'pill padding',
    elementLabel: 'v0.1.0 Emerald',
    tiers: [
      {
        heightLabel: '20px (dot 6px)',
        paddingXLabel: '8px (px-2)',
        paddingYLabel: '2px (py-0.5)',
        gapLabel: '4px (gap-1)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_COMPACT_TEXT,
        previewHeightPx: 26,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '24px (dot 6px)',
        paddingXLabel: '10px (px-2.5)',
        paddingYLabel: '2px (py-0.5)',
        gapLabel: '6px (gap-1.5)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 30,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '28px (dot 8px)',
        paddingXLabel: '12px (px-3)',
        paddingYLabel: '4px (py-1)',
        gapLabel: '6px (gap-1.5)',
        radiusLabel: '9999px (full)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 34,
        previewRadiusPx: 999,
      },
    ],
  },

  alert: {
    kind: 'surface',
    sampleLine1: 'Inline warning',
    sampleLine2: 'banner hierarchy',
    elementLabel: 'Alert Callout',
    tiers: [
      {
        heightLabel: 'Auto (full width)',
        paddingXLabel: '12px (p-3)',
        paddingYLabel: '12px (p-3)',
        gapLabel: '10px (gap-2.5)',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 66,
        previewRadiusPx: 8,
      },
      {
        heightLabel: 'Auto (full width)',
        paddingXLabel: '16px (p-4)',
        paddingYLabel: '16px (p-4)',
        gapLabel: '12px (gap-3)',
        radiusLabel: '12px (rounded-lg)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 12,
      },
      {
        heightLabel: 'Auto (full width)',
        paddingXLabel: '20px (p-5)',
        paddingYLabel: '20px (p-5)',
        gapLabel: '14px (gap-3.5)',
        radiusLabel: '12px (rounded-lg)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 82,
        previewRadiusPx: 12,
      },
    ],
  },

  toast: {
    kind: 'surface',
    sampleLine1: 'Changes saved',
    sampleLine2: 'transient feedback',
    elementLabel: 'Toast Notification',
    tiers: [
      {
        heightLabel: 'w-72 (288px)',
        paddingXLabel: '12px (p-3)',
        paddingYLabel: '12px (p-3)',
        gapLabel: '10px (gap-2.5)',
        radiusLabel: '12px (rounded-lg)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 66,
        previewRadiusPx: 12,
      },
      {
        heightLabel: 'w-88 (352px)',
        paddingXLabel: '16px (p-4)',
        paddingYLabel: '16px (p-4)',
        gapLabel: '12px (gap-3)',
        radiusLabel: '12px (rounded-lg)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 12,
      },
      {
        heightLabel: 'w-96 (384px)',
        paddingXLabel: '20px (p-5)',
        paddingYLabel: '20px (p-5)',
        gapLabel: '14px (gap-3.5)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 82,
        previewRadiusPx: 14,
      },
    ],
  },

  modal: {
    kind: 'surface',
    sampleLine1: 'Dialog title &',
    sampleLine2: 'readable body copy',
    elementLabel: 'Modal Dialog',
    tiers: [
      {
        heightLabel: 'max-w-sm (384px)',
        paddingXLabel: '24px (px-6)',
        paddingYLabel: '16px hdr / 20px body',
        gapLabel: '12px footer (gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 68,
        previewRadiusPx: 14,
      },
      {
        heightLabel: 'max-w-lg (512px)',
        paddingXLabel: '24px (px-6)',
        paddingYLabel: '16px hdr / 20px body',
        gapLabel: '12px footer (gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 76,
        previewRadiusPx: 16,
      },
      {
        heightLabel: 'max-w-2xl (672px)',
        paddingXLabel: '24px (px-6)',
        paddingYLabel: '16px hdr / 20px body',
        gapLabel: '12px footer (gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 84,
        previewRadiusPx: 16,
      },
    ],
  },

  tooltip: {
    kind: 'control',
    sampleLine1: 'Quick micro-hint',
    sampleLine2: 'focus overlay',
    elementLabel: 'Copy shortcut (⌘C)',
    tiers: [
      {
        heightLabel: '24px (fit-content)',
        paddingXLabel: '8px (px-2)',
        paddingYLabel: '4px (py-1)',
        gapLabel: '6px offset',
        radiusLabel: '4px (rounded-sm)',
        ...DEFAULT_COMPACT_TEXT,
        previewHeightPx: 28,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '28px (fit-content)',
        paddingXLabel: '10px (px-2.5)',
        paddingYLabel: '6px (py-1.5)',
        gapLabel: '6px offset',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 8,
      },
      {
        heightLabel: 'max-w-xs (320px)',
        paddingXLabel: '12px (px-3)',
        paddingYLabel: '8px (py-2)',
        gapLabel: '8px offset',
        radiusLabel: '8px (rounded-md)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 38,
        previewRadiusPx: 8,
      },
    ],
  },

  'command-menu': {
    kind: 'surface',
    sampleLine1: 'Jump to page or',
    sampleLine2: 'trigger command',
    elementLabel: 'Cmd+K Palette',
    tiers: [
      {
        heightLabel: 'max-w-md (448px) · list 320px',
        paddingXLabel: '16px search / 8px list',
        paddingYLabel: '14px search (py-3.5)',
        gapLabel: '12px (gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 68,
        previewRadiusPx: 14,
      },
      {
        heightLabel: 'max-w-xl (576px) · list 320px',
        paddingXLabel: '16px search / 8px list',
        paddingYLabel: '14px search (py-3.5)',
        gapLabel: '12px (gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 76,
        previewRadiusPx: 16,
      },
      {
        heightLabel: 'max-w-2xl (672px) · list 320px',
        paddingXLabel: '16px search / 8px list',
        paddingYLabel: '14px search (py-3.5)',
        gapLabel: '12px (gap-3)',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 84,
        previewRadiusPx: 16,
      },
    ],
  },

  card: {
    kind: 'surface',
    sampleLine1: 'Card heading and',
    sampleLine2: 'container rhythm',
    elementLabel: 'Card Surface',
    tiers: [
      {
        heightLabel: 'Auto (1px hairline)',
        paddingXLabel: '16px (px-4)',
        paddingYLabel: '12px (py-3)',
        gapLabel: '12px slots',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 66,
        previewRadiusPx: 14,
      },
      {
        heightLabel: 'Auto (1px hairline)',
        paddingXLabel: '24px (px-6)',
        paddingYLabel: '16px hdr / 20px body',
        gapLabel: '16px slots',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 16,
      },
      {
        heightLabel: 'Auto (1px hairline)',
        paddingXLabel: '32px (px-8)',
        paddingYLabel: '20px hdr / 24px body',
        gapLabel: '20px slots',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 82,
        previewRadiusPx: 16,
      },
    ],
  },

  tabs: {
    kind: 'control',
    sampleLine1: 'Tab navigation',
    sampleLine2: 'active indicator',
    elementLabel: 'General  |  Billing  |  API',
    tiers: [
      {
        heightLabel: '30px (fit-content)',
        paddingXLabel: '12px (px-3)',
        paddingYLabel: '6px (py-1.5)',
        gapLabel: '4px (gap-1)',
        radiusLabel: '12px pills track',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 8,
      },
      {
        heightLabel: '36px (fit-content)',
        paddingXLabel: '16px (px-4)',
        paddingYLabel: '8px (py-2)',
        gapLabel: '4px (gap-1)',
        radiusLabel: '12px pills track',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 36,
        previewRadiusPx: 10,
      },
      {
        heightLabel: '42px (fit-content)',
        paddingXLabel: '20px (px-5)',
        paddingYLabel: '10px (py-2.5)',
        gapLabel: '4px (gap-1)',
        radiusLabel: '12px pills track',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 42,
        previewRadiusPx: 12,
      },
    ],
  },

  accordion: {
    kind: 'surface',
    sampleLine1: 'Collapsible header',
    sampleLine2: 'disclosure copy',
    elementLabel: 'Accordion Panel',
    tiers: [
      {
        heightLabel: '44px trigger row',
        paddingXLabel: '16px (px-4)',
        paddingYLabel: '12px (py-3)',
        gapLabel: '8px chevron gap',
        radiusLabel: '12px (rounded-lg)',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 66,
        previewRadiusPx: 10,
      },
      {
        heightLabel: '54px trigger row',
        paddingXLabel: '20px (px-5)',
        paddingYLabel: '16px (py-4)',
        gapLabel: '12px chevron gap',
        radiusLabel: '16px (rounded-xl)',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 74,
        previewRadiusPx: 12,
      },
      {
        heightLabel: '64px trigger row',
        paddingXLabel: '24px (px-6)',
        paddingYLabel: '20px (py-5)',
        gapLabel: '12px chevron gap',
        radiusLabel: '16px (rounded-xl)',
        fontSizeLabel: '18px trigger (h4)',
        lineHeightLabel: '1.35 (24.3px)',
        letterSpacingLabel: '-0.01em',
        previewHeightPx: 82,
        previewRadiusPx: 14,
        sampleFontPx: 22,
        sampleLineHeight: 1.35,
        sampleLetterSpacing: '-0.01em',
      },
    ],
  },

  breadcrumbs: {
    kind: 'control',
    sampleLine1: 'Nila UI > Tokens',
    sampleLine2: 'trail spacing',
    elementLabel: 'Nila UI  /  Docs  /  Tokens',
    tiers: [
      {
        heightLabel: '16px line-height',
        paddingXLabel: '0px',
        paddingYLabel: '0px',
        gapLabel: '6px (gap-1.5)',
        radiusLabel: '4px focus ring',
        ...DEFAULT_COMPACT_TEXT,
        previewHeightPx: 28,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '20px line-height',
        paddingXLabel: '0px',
        paddingYLabel: '0px',
        gapLabel: '8px (gap-2)',
        radiusLabel: '4px focus ring',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 4,
      },
      {
        heightLabel: '24px line-height',
        paddingXLabel: '0px',
        paddingYLabel: '0px',
        gapLabel: '10px (gap-2.5)',
        radiusLabel: '4px focus ring',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 36,
        previewRadiusPx: 4,
      },
    ],
  },

  avatar: {
    kind: 'binary',
    sampleLine1: 'AL',
    sampleLine2: 'Avatar initials',
    elementLabel: 'Ada Lovelace',
    tiers: [
      {
        heightLabel: '32×32px (8px status dot)',
        paddingXLabel: '0px',
        paddingYLabel: '0px',
        gapLabel: '-8px stack (-space-x-2)',
        radiusLabel: 'full / 12px rounded',
        ...DEFAULT_COMPACT_TEXT,
        previewHeightPx: 32,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '40×40px (10px status dot)',
        paddingXLabel: '0px',
        paddingYLabel: '0px',
        gapLabel: '-10px stack (-space-x-2.5)',
        radiusLabel: 'full / 12px rounded',
        ...DEFAULT_SMALL_TEXT,
        previewHeightPx: 40,
        previewRadiusPx: 999,
      },
      {
        heightLabel: '48×48px (12px status dot)',
        paddingXLabel: '0px',
        paddingYLabel: '0px',
        gapLabel: '-12px stack (-space-x-3)',
        radiusLabel: 'full / 12px rounded',
        ...DEFAULT_BODY_TEXT,
        previewHeightPx: 48,
        previewRadiusPx: 999,
      },
    ],
  },
}

function HorizontalRedlineArrow({ label, sublabel }: { label: string; sublabel?: string }) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-1">
      <div className="flex w-full items-center">
        <span className="h-2.5 w-px bg-rose-400/80" />
        <span className="inline-flex h-0 w-0 border-y-[3.5px] border-r-[5px] border-y-transparent border-r-rose-400" />
        <span className="h-px flex-1 bg-rose-400" />
        <span className="inline-flex h-0 w-0 border-y-[3.5px] border-l-[5px] border-y-transparent border-l-rose-400" />
        <span className="h-2.5 w-px bg-rose-400/80" />
      </div>
      <span className="text-center font-mono text-[11px] font-medium text-rose-400 break-words">
        {label}
        {sublabel ? <span className="ml-1 text-text-muted">({sublabel})</span> : null}
      </span>
    </div>
  )
}

function VerticalRedlineArrow({ label }: { label: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <div className="flex h-full min-h-7 shrink-0 flex-col items-center justify-between">
        <span className="inline-flex h-0 w-0 border-x-[3.5px] border-b-[5px] border-x-transparent border-b-rose-400" />
        <span className="w-px flex-1 bg-rose-400" />
        <span className="inline-flex h-0 w-0 border-x-[3.5px] border-t-[5px] border-x-transparent border-t-rose-400" />
      </div>
      <span className="font-mono text-[11px] font-medium text-rose-400 break-words">
        {label}
      </span>
    </div>
  )
}

export function SpacingBlueprint({ spec }: { spec: ComponentSpec }) {
  const config = BLUEPRINTS[spec.id]
  const defaultIdx = spec.sizes.length >= 2 ? 1 : 0
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx)

  if (!config) return null

  const safeIdx = Math.min(selectedIdx, config.tiers.length - 1, spec.sizes.length - 1)
  const tier = config.tiers[safeIdx]
  const row = spec.sizes[safeIdx]

  return (
    <div className="border-b border-border-subtle bg-bg-canvas/55 p-5">
      {/* Blueprint Header + Interactive Tier Switcher */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.65)]" />
          <span className="text-[12px] font-semibold uppercase tracking-wider text-text-primary">
            Visual Redline Anatomy
          </span>
          <span className="font-mono text-[11px] text-text-muted">({row.size})</span>
        </div>

        <div
          role="group"
          aria-label="Select blueprint size tier"
          className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-bg-surface p-0.5"
        >
          {spec.sizes.map((s, idx) => {
            const active = idx === safeIdx
            return (
              <button
                key={s.size}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={cn(
                  'rounded-sm px-2.5 py-1 font-mono text-[11px] transition-all duration-150 ease-out-expo',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
                  active
                    ? 'bg-brand text-brand-foreground font-semibold shadow-highlight-subtle'
                    : 'text-text-secondary hover:bg-bg-muted hover:text-text-primary',
                )}
              >
                {s.size}
              </button>
            )
          })}
        </div>
      </div>

      {/* Dual Redline Canvas: Box Spacing Diagram + Typography Line Height & Letter Spacing */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {/* Left: Box Dimension, Padding & Gap Redlines */}
        <div
          className="relative flex min-h-48 flex-col justify-center rounded-lg border border-border-subtle bg-bg-surface/90 p-5"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }}
        >
          <div className="mb-3 flex items-center justify-between text-[11px]">
            <span className="font-mono uppercase tracking-wider text-text-muted">
              Box &amp; Padding Metrics
            </span>
            <span className="font-mono text-brand-text">{tier.radiusLabel}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 py-2">
            {/* Scaled Component Geometry with Shaded Padding Zones */}
            <div className="relative flex w-full max-w-full flex-col items-center">
              <div className="relative flex w-full max-w-full flex-wrap items-center justify-center gap-3">
                {/* Left Vertical Height Guide */}
                <div className="flex max-w-[140px] items-center self-stretch">
                  <VerticalRedlineArrow label={`H: ${tier.heightLabel}`} />
                </div>

                {/* Component Frame */}
                <div
                  style={{
                    minHeight: `${tier.previewHeightPx}px`,
                    borderRadius: `${Math.min(tier.previewRadiusPx, 16)}px`,
                  }}
                  className={cn(
                    'relative flex max-w-full items-center border border-brand/55 bg-bg-surface-elevated shadow-[0_0_20px_rgba(52,211,153,0.08)]',
                    config.kind === 'surface' || config.kind === 'grid'
                      ? 'w-48 sm:w-56'
                      : 'min-w-36 sm:min-w-44',
                  )}
                >
                  {/* Shaded Left Padding Zone */}
                  <div className="flex h-full min-h-[inherit] w-7 shrink-0 items-center justify-center border-r border-dashed border-rose-400/70 bg-rose-400/12">
                    <span className="font-mono text-[9px] text-rose-300">px</span>
                  </div>

                  {/* Inner Content */}
                  <div className="flex min-w-0 flex-1 items-center justify-center gap-2 px-3 py-2">
                    <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-brand/80" />
                    <span className="h-3 w-px shrink-0 border-l border-dashed border-rose-400/80" />
                    <span className="truncate text-[12px] font-medium text-text-primary">
                      {config.elementLabel}
                    </span>
                  </div>

                  {/* Shaded Right Padding Zone */}
                  <div className="flex h-full min-h-[inherit] w-7 shrink-0 items-center justify-center border-l border-dashed border-rose-400/70 bg-rose-400/12">
                    <span className="font-mono text-[9px] text-rose-300">px</span>
                  </div>
                </div>
              </div>

              {/* Bottom Horizontal Padding / Gap Measurement Callout */}
              <div className="mt-3 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:pl-10">
                <HorizontalRedlineArrow label={`Pad X: ${tier.paddingXLabel}`} />
                <HorizontalRedlineArrow label={`Gap: ${tier.gapLabel}`} />
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2.5 font-mono text-[11px] text-text-muted">
            <span>Padding Y: {tier.paddingYLabel}</span>
            <span>Radius: {tier.radiusLabel}</span>
          </div>
        </div>

        {/* Right: Line Height & Letter Spacing Redline Diagram (matching reference) */}
        <div
          className="relative flex min-h-48 flex-col justify-between rounded-lg border border-border-subtle bg-bg-surface/90 p-5"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }}
        >
          <div className="mb-2 flex items-center justify-between text-[11px]">
            <span className="font-mono uppercase tracking-wider text-text-muted">
              Typography Anatomy
            </span>
            <span className="font-mono text-text-secondary">{tier.fontSizeLabel}</span>
          </div>

          {/* Two Stacked Specimen Lines with Dashed Guides + Arrows */}
          <div className="my-auto py-1">
            <div className="relative mx-auto w-fit max-w-full">
              {/* Line 1 */}
              <div
                style={{
                  fontSize: `${tier.sampleFontPx}px`,
                  letterSpacing: tier.sampleLetterSpacing,
                  lineHeight: 1.05,
                }}
                className="font-semibold text-text-primary select-none"
              >
                {config.sampleLine1}
              </div>

              {/* Top Dashed Guide + Vertical Line Height Arrow + Bottom Dashed Guide */}
              <div className="relative my-0.5 flex items-center border-y border-dashed border-rose-400/80 py-1.5">
                <div className="pl-2">
                  <VerticalRedlineArrow label={`Line height · ${tier.lineHeightLabel}`} />
                </div>
              </div>

              {/* Line 2 */}
              <div
                style={{
                  fontSize: `${tier.sampleFontPx}px`,
                  letterSpacing: tier.sampleLetterSpacing,
                  lineHeight: 1.05,
                }}
                className="font-semibold text-text-primary select-none"
              >
                {config.sampleLine2}
              </div>

              {/* Left/Right Dashed Vertical Guides + Horizontal Letter Spacing Arrow */}
              <div className="mt-2 border-x border-dashed border-rose-400/70 px-1 pt-1">
                <HorizontalRedlineArrow
                  label={`Letter spacing: ${tier.letterSpacingLabel}`}
                />
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2.5 font-mono text-[11px] text-text-muted">
            <span>Size: {tier.fontSizeLabel}</span>
            <span>Tracking: {tier.letterSpacingLabel}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
