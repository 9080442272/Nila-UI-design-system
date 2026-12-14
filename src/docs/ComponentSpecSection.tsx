import { Badge } from '@/components/ui'
import { COMPONENT_SPECS } from './componentSpecs'
import { SpacingBlueprint } from './SpacingBlueprint'
import type { DocItemId } from './types'

export interface ComponentSpecSectionProps {
  itemId: DocItemId
}

/**
 * Renders the dedicated Size, Spacing, Purpose, Where to Use, and Why to Use
 * specification block inside each component's documentation page.
 */
export function ComponentSpecSection({ itemId }: ComponentSpecSectionProps) {
  const spec = COMPONENT_SPECS[itemId]
  if (!spec) {
    return null
  }

  return (
    <section
      aria-labelledby={`spec-heading-${spec.id}`}
      className="mt-8 space-y-5 border-t border-border-subtle pt-8"
    >
      {/* Specification Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 id={`spec-heading-${spec.id}`} className="text-h3 text-text-primary">
              Size, Spacing &amp; Usage Guidelines
            </h3>
            <Badge variant="primary" size="sm">
              {spec.componentName}
            </Badge>
          </div>
          <p className="text-small text-text-secondary">
            Token dimensions, padding rhythm, and architectural guidance for {spec.componentName}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral" size="sm">
            Default: {spec.defaultSize}
          </Badge>
          <Badge variant="outline" size="sm">
            Radius: {spec.radiusToken}
          </Badge>
        </div>
      </div>

      {/* Purpose / Where to Use / Why to Use Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-border-subtle bg-bg-surface bg-noise p-5 shadow-highlight-subtle">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-brand-text">
            Purpose
          </p>
          <p className="text-small leading-relaxed text-text-secondary">{spec.purpose}</p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-bg-surface bg-noise p-5 shadow-highlight-subtle">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-brand-text">
            Where to Use
          </p>
          <ul className="space-y-1.5 text-small leading-relaxed text-text-secondary">
            {spec.whereToUse.map((place) => (
              <li key={place} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                />
                <span>{place}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border-subtle bg-bg-surface bg-noise p-5 shadow-highlight-subtle">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-brand-text">
            Why to Use
          </p>
          <p className="text-small leading-relaxed text-text-secondary">{spec.whyToUse}</p>
        </div>
      </div>

      {/* Size & Spacing Matrix */}
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-surface bg-noise shadow-highlight-subtle">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-bg-subtle/75 px-5 py-3">
          <h4 className="text-small font-semibold text-text-primary">
            Size &amp; Spacing Specifications
          </h4>
          <span className="font-mono text-[11px] text-text-muted">4px / 8px spatial grid</span>
        </div>

        <SpacingBlueprint spec={spec} />

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border-subtle bg-bg-subtle/40">
                <th className="whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Size / Slot
                </th>
                <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Height / Width
                </th>
                <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Padding &amp; Gap
                </th>
                <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Typography &amp; Radius
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {spec.sizes.map((row) => (
                <tr key={row.size} className="transition-colors hover:bg-bg-muted/35">
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className="inline-flex items-center rounded-sm border border-border-default bg-bg-surface-elevated px-2 py-0.5 font-mono text-[12px] font-medium text-brand-text">
                      {row.size}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-text-primary tabular-nums">
                    {row.dimensions}
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-text-secondary tabular-nums">
                    {row.spacing}
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-text-muted tabular-nums">
                    {row.typographyRadius}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Spacing Tip Callout */}
        <div className="border-t border-border-subtle bg-brand-subtle/30 px-5 py-3">
          <p className="text-small text-text-secondary">
            <span className="font-semibold text-brand-text">Spacing Best Practice: </span>
            {spec.spacingTip}
          </p>
        </div>
      </div>
    </section>
  )
}
