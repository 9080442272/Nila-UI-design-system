import { useState, type DragEvent } from 'react'
import { cn } from '@/lib/cn'
import { Avatar } from './Avatar'
import { Badge } from './Badge'
import { InlineEditableText } from './InlineEditableText'
import {
  DEFAULT_KANBAN_COLUMNS,
  type KanbanColumn,
  type KanbanColumnId,
} from './kanban-constants'
import { StatusIndicator, type PriorityLevel } from './StatusIndicator'
import { ChevronRightIcon } from './_icons'

export type { KanbanColumn, KanbanColumnId } from './kanban-constants'

export interface KanbanCard {
  id: string
  key?: string
  title: string
  status: KanbanColumnId
  priority?: PriorityLevel
  tag?: string
  assignee?: string
}

export interface KanbanBoardProps {
  columns?: KanbanColumn[]
  cards?: KanbanCard[]
  defaultCards?: KanbanCard[]
  onCardsChange?: (cards: KanbanCard[]) => void
  onCardMove?: (cardId: string, fromStatus: KanbanColumnId, toStatus: KanbanColumnId) => void
  onCardUpdate?: (card: KanbanCard) => void
  onCardAdd?: (status: KanbanColumnId) => void
  className?: string
}

/**
 * Linear-inspired KanbanBoard with HTML5 drag-and-drop, emerald drop-zone glow,
 * accessible keyboard column move controls, StatusIndicator priorities, and InlineEditableText titles.
 */
export function KanbanBoard({
  columns = DEFAULT_KANBAN_COLUMNS,
  cards: controlledCards,
  defaultCards = [],
  onCardsChange,
  onCardMove,
  onCardUpdate,
  onCardAdd,
  className,
}: KanbanBoardProps) {
  const isControlled = controlledCards !== undefined
  const [internalCards, setInternalCards] = useState<KanbanCard[]>(defaultCards)
  const cards = isControlled ? controlledCards : internalCards

  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<KanbanColumnId | null>(null)

  const commitCards = (next: KanbanCard[]) => {
    if (!isControlled) setInternalCards(next)
    onCardsChange?.(next)
  }

  const moveCard = (cardId: string, targetColumnId: KanbanColumnId) => {
    const existing = cards.find((c) => c.id === cardId)
    if (!existing || existing.status === targetColumnId) return

    const updated = cards.map((card) =>
      card.id === cardId ? { ...card, status: targetColumnId } : card,
    )
    commitCards(updated)
    onCardMove?.(cardId, existing.status, targetColumnId)
  }

  const updateCardTitle = (cardId: string, nextTitle: string) => {
    const existing = cards.find((c) => c.id === cardId)
    if (!existing) return
    const nextCard = { ...existing, title: nextTitle }
    commitCards(cards.map((card) => (card.id === cardId ? nextCard : card)))
    onCardUpdate?.(nextCard)
  }

  const handleDragStart = (event: DragEvent<HTMLElement>, cardId: string) => {
    setDraggingId(cardId)
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', cardId)
  }

  const handleDragOver = (event: DragEvent<HTMLElement>, columnId: KanbanColumnId) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    if (dragOverColumn !== columnId) {
      setDragOverColumn(columnId)
    }
  }

  const handleDrop = (event: DragEvent<HTMLElement>, columnId: KanbanColumnId) => {
    event.preventDefault()
    const droppedId = event.dataTransfer.getData('text/plain') || draggingId
    if (droppedId) {
      moveCard(droppedId, columnId)
    }
    setDraggingId(null)
    setDragOverColumn(null)
  }

  const handleDragEnd = () => {
    setDraggingId(null)
    setDragOverColumn(null)
  }

  return (
    <div
      role="region"
      aria-label="Workflow Kanban board"
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4',
        className,
      )}
    >
      {columns.map((column, colIdx) => {
        const columnCards = cards.filter((card) => card.status === column.id)
        const isDropTarget = dragOverColumn === column.id
        const prevColumn = colIdx > 0 ? columns[colIdx - 1] : null
        const nextColumn = colIdx < columns.length - 1 ? columns[colIdx + 1] : null

        return (
          <section
            key={column.id}
            aria-label={`${column.title} column`}
            data-column-id={column.id}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setDragOverColumn((prev) => (prev === column.id ? null : prev))
              }
            }}
            onDrop={(e) => handleDrop(e, column.id)}
            className={cn(
              'flex min-h-64 flex-col rounded-xl border p-3 transition-all duration-150 ease-out-expo',
              isDropTarget
                ? 'border-primary-400/60 bg-brand-subtle/40 shadow-[0_0_24px_rgba(52,211,153,0.16)]'
                : 'border-border-subtle bg-bg-subtle/75 shadow-highlight-subtle',
            )}
          >
            {/* Column Header */}
            <div className="mb-3 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                {column.status ? (
                  <StatusIndicator status={column.status} showLabel={false} size="md" />
                ) : null}
                <h3 className="text-small font-semibold text-text-primary">{column.title}</h3>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-border-subtle bg-bg-surface px-1.5 text-[11px] font-medium text-text-muted tabular-nums">
                  {columnCards.length}
                </span>
              </div>

              {onCardAdd && (
                <button
                  type="button"
                  onClick={() => onCardAdd(column.id)}
                  aria-label={`Add card to ${column.title}`}
                  className={cn(
                    'inline-flex h-6 w-6 items-center justify-center rounded-sm border border-transparent',
                    'text-text-muted transition-colors duration-150 hover:border-border-subtle hover:bg-bg-surface hover:text-text-primary',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus',
                  )}
                >
                  +
                </button>
              )}
            </div>

            {/* Cards List */}
            <div className="flex flex-1 flex-col gap-2.5">
              {columnCards.length === 0 ? (
                <div
                  className={cn(
                    'flex flex-1 items-center justify-center rounded-lg border border-dashed p-4 text-center text-[12px] transition-colors',
                    isDropTarget
                      ? 'border-primary-400/60 text-brand-text'
                      : 'border-border-subtle text-text-muted',
                  )}
                >
                  {isDropTarget ? 'Drop card here' : 'No tasks'}
                </div>
              ) : (
                columnCards.map((card) => {
                  const isDragging = draggingId === card.id
                  return (
                    <article
                      key={card.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, card.id)}
                      onDragEnd={handleDragEnd}
                      className={cn(
                        'group rounded-lg border border-border-subtle bg-bg-surface bg-noise p-3',
                        'shadow-highlight-subtle transition-all duration-150 ease-out-expo',
                        'cursor-grab active:cursor-grabbing hover:border-border-default hover:bg-bg-surface-elevated',
                        isDragging && 'opacity-45 ring-1 ring-brand/60',
                      )}
                    >
                      {/* Top Meta Row */}
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {card.priority && (
                            <StatusIndicator priority={card.priority} showLabel={false} size="sm" />
                          )}
                          {card.key && (
                            <span className="font-mono text-[11px] text-text-muted">
                              {card.key}
                            </span>
                          )}
                        </div>

                        {/* Keyboard-accessible column move buttons */}
                        <div className="flex items-center gap-1 opacity-75 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                          {prevColumn && (
                            <button
                              type="button"
                              aria-label={`Move ${card.title} to ${prevColumn.title}`}
                              onClick={() => moveCard(card.id, prevColumn.id)}
                              className="inline-flex h-5 w-5 items-center justify-center rounded-sm border border-border-subtle bg-bg-subtle text-text-muted transition-colors hover:border-border-default hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus"
                            >
                              <ChevronRightIcon className="h-3 w-3 rotate-180" />
                            </button>
                          )}
                          {nextColumn && (
                            <button
                              type="button"
                              aria-label={`Move ${card.title} to ${nextColumn.title}`}
                              onClick={() => moveCard(card.id, nextColumn.id)}
                              className="inline-flex h-5 w-5 items-center justify-center rounded-sm border border-border-subtle bg-bg-subtle text-text-muted transition-colors hover:border-border-default hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus"
                            >
                              <ChevronRightIcon className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Inline Editable Title */}
                      <div className="-mx-2 mb-2">
                        <InlineEditableText
                          value={card.title}
                          size="sm"
                          ariaLabel={`Edit card ${card.key ?? card.id}`}
                          onSave={(nextTitle) => updateCardTitle(card.id, nextTitle)}
                        />
                      </div>

                      {/* Footer Meta: Tag & Assignee */}
                      {(card.tag || card.assignee) && (
                        <div className="flex items-center justify-between gap-2 pt-1">
                          {card.tag ? (
                            <Badge variant="neutral" size="sm">
                              {card.tag}
                            </Badge>
                          ) : (
                            <span />
                          )}
                          {card.assignee && (
                            <Avatar name={card.assignee} size="sm" />
                          )}
                        </div>
                      )}
                    </article>
                  )
                })
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
