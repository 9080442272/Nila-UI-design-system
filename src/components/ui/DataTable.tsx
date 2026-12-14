import {
  useEffect,
  useMemo,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'
import { Button, type ButtonVariant } from './Button'
import { Checkbox } from './Checkbox'
import { Input } from './Input'
import { Kbd } from './Kbd'
import { ChevronDownIcon, SpinnerIcon } from './_icons'

export type DataTableSize = 'sm' | 'md' | 'lg'
export type SortDirection = 'asc' | 'desc'

export interface DataTableColumn<T extends object> {
  key: string
  header: ReactNode
  accessor?: (row: T) => string | number | Date | boolean | null | undefined
  cell?: (row: T) => ReactNode
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  widthClassName?: string
}

export interface DataTableBulkAction<T extends object> {
  id: string
  label: string
  variant?: ButtonVariant
  icon?: ReactNode
  onAction: (selectedRows: T[], selectedIds: string[]) => void
}

export interface DataTableProps<T extends object> {
  data: T[]
  columns: DataTableColumn<T>[]
  getRowId?: (row: T, index: number) => string
  size?: DataTableSize
  searchable?: boolean
  searchPlaceholder?: string
  searchQuery?: string
  onSearchChange?: (query: string) => void
  searchKeys?: string[]
  selectable?: boolean
  selectedIds?: string[]
  defaultSelectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  bulkActions?: DataTableBulkAction<T>[]
  sortBy?: string
  sortDirection?: SortDirection
  defaultSortBy?: string
  defaultSortDirection?: SortDirection
  onSortChange?: (key: string, direction: SortDirection) => void
  onRowClick?: (row: T) => void
  isLoading?: boolean
  emptyTitle?: string
  emptyDescription?: string
  ariaLabel?: string
  className?: string
}

const CELL_PADDING_CLASSES: Record<DataTableSize, string> = {
  sm: 'px-3 py-2 text-[12px]',
  md: 'px-4 py-3 text-small',
  lg: 'px-5 py-3.5 text-body',
}

const HEADER_PADDING_CLASSES: Record<DataTableSize, string> = {
  sm: 'px-3 py-2 text-[11px]',
  md: 'px-4 py-2.5 text-[11px]',
  lg: 'px-5 py-3 text-[12px]',
}

function TableSearchGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} className="h-4 w-4" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

function getDefaultRowId<T extends object>(row: T, index: number): string {
  const record = row as Record<string, unknown>
  if (typeof record.id === 'string' || typeof record.id === 'number') {
    return String(record.id)
  }
  return String(index)
}

function compareValues(a: unknown, b: unknown): number {
  if (a === b) return 0
  if (a === undefined || a === null) return 1
  if (b === undefined || b === null) return -1
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  if (typeof a === 'number' && typeof b === 'number') return a - b
  if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b)
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' })
}

/**
 * Keyboard-accessible Nila UI DataTable with column sorting, live search filtering,
 * Emerald Mint multi-row selection, and a floating glassmorphic bulk-action bar.
 */
export function DataTable<T extends object>({
  data,
  columns,
  getRowId = getDefaultRowId,
  size = 'md',
  searchable = true,
  searchPlaceholder = 'Filter rows...',
  searchQuery: controlledSearch,
  onSearchChange,
  searchKeys,
  selectable = false,
  selectedIds: controlledSelection,
  defaultSelectedIds = [],
  onSelectionChange,
  bulkActions = [],
  sortBy: controlledSortBy,
  sortDirection: controlledSortDir,
  defaultSortBy,
  defaultSortDirection = 'asc',
  onSortChange,
  onRowClick,
  isLoading = false,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try adjusting your search filter or criteria.',
  ariaLabel = 'Data table',
  className,
}: DataTableProps<T>) {
  const isSearchControlled = controlledSearch !== undefined
  const [internalSearch, setInternalSearch] = useState('')
  const query = isSearchControlled ? controlledSearch : internalSearch

  const isSelectionControlled = controlledSelection !== undefined
  const [internalSelection, setInternalSelection] = useState<string[]>(defaultSelectedIds)
  const selectedIds = isSelectionControlled ? controlledSelection : internalSelection

  const isSortControlled = controlledSortBy !== undefined
  const [internalSortBy, setInternalSortBy] = useState<string | undefined>(defaultSortBy)
  const [internalSortDir, setInternalSortDir] = useState<SortDirection>(defaultSortDirection)
  const activeSortBy = isSortControlled ? controlledSortBy : internalSortBy
  const activeSortDir = isSortControlled ? (controlledSortDir ?? 'asc') : internalSortDir

  const setQuery = (next: string) => {
    if (!isSearchControlled) setInternalSearch(next)
    onSearchChange?.(next)
  }

  const setSelection = (next: string[]) => {
    if (!isSelectionControlled) setInternalSelection(next)
    onSelectionChange?.(next)
  }

  const toggleSort = (key: string) => {
    const nextDir: SortDirection =
      activeSortBy === key && activeSortDir === 'asc' ? 'desc' : 'asc'
    if (!isSortControlled) {
      setInternalSortBy(key)
      setInternalSortDir(nextDir)
    }
    onSortChange?.(key, nextDir)
  }

  // Filter rows by search query
  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return data
    return data.filter((row) => {
      const record = row as Record<string, unknown>
      if (searchKeys && searchKeys.length > 0) {
        return searchKeys.some((k) => String(record[k] ?? '').toLowerCase().includes(q))
      }
      return columns.some((col) => {
        const val = col.accessor ? col.accessor(row) : record[col.key]
        return String(val ?? '').toLowerCase().includes(q)
      })
    })
  }, [columns, data, query, searchKeys])

  // Sort filtered rows
  const sortedRows = useMemo(() => {
    if (!activeSortBy) return filteredRows
    const col = columns.find((c) => c.key === activeSortBy)
    if (!col) return filteredRows
    return [...filteredRows].sort((rowA, rowB) => {
      const valA = col.accessor
        ? col.accessor(rowA)
        : (rowA as Record<string, unknown>)[col.key]
      const valB = col.accessor
        ? col.accessor(rowB)
        : (rowB as Record<string, unknown>)[col.key]
      const cmp = compareValues(valA, valB)
      return activeSortDir === 'asc' ? cmp : -cmp
    })
  }, [activeSortBy, activeSortDir, columns, filteredRows])

  const visibleIds = useMemo(
    () => sortedRows.map((row, idx) => getRowId(row, idx)),
    [getRowId, sortedRows],
  )

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds])
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedSet.has(id))
  const someVisibleSelected =
    !allVisibleSelected && visibleIds.some((id) => selectedSet.has(id))

  const selectedRows = useMemo(
    () => data.filter((row, idx) => selectedSet.has(getRowId(row, idx))),
    [data, getRowId, selectedSet],
  )

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      const visibleSet = new Set(visibleIds)
      setSelection(selectedIds.filter((id) => !visibleSet.has(id)))
    } else {
      const merged = new Set([...selectedIds, ...visibleIds])
      setSelection(Array.from(merged))
    }
  }

  const toggleRow = (id: string) => {
    if (selectedSet.has(id)) {
      setSelection(selectedIds.filter((item) => item !== id))
    } else {
      setSelection([...selectedIds, id])
    }
  }

  // Escape clears selection when rows are selected
  useEffect(() => {
    if (!selectable || selectedIds.length === 0) return
    const handleEsc = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelection([])
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  })

  const handleContainerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && selectable && selectedIds.length > 0) {
      event.stopPropagation()
      setSelection([])
    }
  }

  return (
    <div
      onKeyDown={handleContainerKeyDown}
      className={cn('relative flex flex-col gap-3', className)}
    >
      {/* Top Toolbar */}
      {(searchable || selectable) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {searchable ? (
            <div className="w-full max-w-xs">
              <Input
                size="sm"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                leftIcon={<TableSearchGlyph />}
              />
            </div>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2 text-[12px] text-text-muted tabular-nums">
            {isLoading && <SpinnerIcon className="h-3.5 w-3.5 animate-spin text-brand-text" />}
            <span>
              {sortedRows.length} {sortedRows.length === 1 ? 'row' : 'rows'}
              {selectable && selectedIds.length > 0 ? ` · ${selectedIds.length} selected` : ''}
            </span>
          </div>
        </div>
      )}

      {/* Table Surface */}
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-surface bg-noise shadow-highlight-subtle">
        <div className="overflow-x-auto">
          <table aria-label={ariaLabel} className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border-subtle bg-bg-subtle/75">
                {selectable && (
                  <th scope="col" className={cn('w-10', HEADER_PADDING_CLASSES[size])}>
                    <Checkbox
                      size="sm"
                      aria-label="Select all visible rows"
                      checked={allVisibleSelected}
                      indeterminate={someVisibleSelected}
                      onChange={toggleSelectAll}
                    />
                  </th>
                )}
                {columns.map((col) => {
                  const isSorted = activeSortBy === col.key
                  const ariaSort = col.sortable
                    ? isSorted
                      ? activeSortDir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                    : undefined

                  return (
                    <th
                      key={col.key}
                      scope="col"
                      aria-sort={ariaSort}
                      className={cn(
                        'font-semibold uppercase tracking-wider text-text-muted select-none',
                        HEADER_PADDING_CLASSES[size],
                        col.align === 'right' && 'text-right',
                        col.align === 'center' && 'text-center',
                        col.widthClassName,
                      )}
                    >
                      {col.sortable ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(col.key)}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-sm font-semibold uppercase tracking-wider',
                            'transition-colors duration-150 ease-out-expo hover:text-text-primary',
                            'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
                            isSorted && 'text-brand-text',
                          )}
                        >
                          <span>{col.header}</span>
                          <ChevronDownIcon
                            className={cn(
                              'h-3.5 w-3.5 transition-transform duration-150 ease-out-expo',
                              !isSorted && 'opacity-40',
                              isSorted && activeSortDir === 'asc' && 'rotate-180 text-primary-400',
                              isSorted && activeSortDir === 'desc' && 'text-primary-400',
                            )}
                          />
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  )
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-border-subtle">
              {sortedRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    className="px-6 py-12 text-center"
                  >
                    <p className="text-small font-medium text-text-primary">{emptyTitle}</p>
                    <p className="mt-1 text-[12px] text-text-muted">{emptyDescription}</p>
                  </td>
                </tr>
              ) : (
                sortedRows.map((row, idx) => {
                  const id = getRowId(row, idx)
                  const isSelected = selectedSet.has(id)
                  return (
                    <tr
                      key={id}
                      data-selected={isSelected || undefined}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      className={cn(
                        'transition-colors duration-150 ease-out-expo',
                        onRowClick && 'cursor-pointer',
                        isSelected
                          ? 'bg-brand-subtle/75 hover:bg-brand-subtle'
                          : 'hover:bg-bg-muted/50',
                      )}
                    >
                      {selectable && (
                        <td
                          className={cn('w-10', CELL_PADDING_CLASSES[size])}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Checkbox
                            size="sm"
                            aria-label={`Select row ${id}`}
                            checked={isSelected}
                            onChange={() => toggleRow(id)}
                          />
                        </td>
                      )}

                      {columns.map((col) => {
                        const rawValue = col.accessor
                          ? col.accessor(row)
                          : (row as Record<string, unknown>)[col.key]
                        return (
                          <td
                            key={col.key}
                            className={cn(
                              'text-text-primary tabular-nums',
                              CELL_PADDING_CLASSES[size],
                              col.align === 'right' && 'text-right',
                              col.align === 'center' && 'text-center',
                              col.widthClassName,
                            )}
                          >
                            {col.cell ? col.cell(row) : String(rawValue ?? '')}
                          </td>
                        )
                      })}
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Bulk-Action Bar */}
      {selectable && selectedIds.length > 0 && (
        <div
          role="region"
          aria-label="Bulk actions"
          className={cn(
            'sticky bottom-4 z-20 mx-auto flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-2.5',
            'border border-primary-400/35 bg-bg-surface-elevated/95 bg-noise backdrop-blur-xl',
            'shadow-[0_0_24px_rgba(52,211,153,0.16),0_14px_32px_rgba(0,0,0,0.45)]',
            'animate-[ds-pop_180ms_cubic-bezier(0.16,1,0.3,1)]',
          )}
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-brand-foreground tabular-nums">
              {selectedIds.length}
            </span>
            <span className="text-small font-medium text-text-primary">
              {selectedIds.length === 1 ? 'item selected' : 'items selected'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {bulkActions.map((action) => (
              <Button
                key={action.id}
                size="sm"
                variant={action.variant ?? 'outline'}
                leftIcon={action.icon}
                onClick={() => action.onAction(selectedRows, selectedIds)}
              >
                {action.label}
              </Button>
            ))}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setSelection([])}
              aria-label="Clear selection"
            >
              <span>Clear</span>
              <Kbd size="sm" variant="subtle">
                ESC
              </Kbd>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
