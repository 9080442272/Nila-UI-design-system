import { useState } from 'react'
import {
  Avatar,
  Badge,
  DataTable,
  KanbanBoard,
  StatusIndicator,
  Switch,
  useToast,
  type DataTableColumn,
  type DataTableSize,
  type KanbanCard,
  type PriorityLevel,
  type WorkflowStatus,
} from '@/components/ui'
import { OptionChipGroup, ShowcaseBlock } from './ShowcaseBlock'

interface IssueTableRow {
  id: string
  key: string
  title: string
  status: WorkflowStatus
  priority: PriorityLevel
  assignee: string
  points: number
}

const INITIAL_ROWS: IssueTableRow[] = [
  {
    id: '1',
    key: 'NIL-101',
    title: 'Implement rotating emerald conic beam on Button',
    status: 'done',
    priority: 'high',
    assignee: 'Ada Lovelace',
    points: 3,
  },
  {
    id: '2',
    key: 'NIL-102',
    title: 'Add keyboard-accessible DataTable with bulk actions',
    status: 'in-progress',
    priority: 'urgent',
    assignee: 'Grace Hopper',
    points: 5,
  },
  {
    id: '3',
    key: 'NIL-103',
    title: 'Ship zero-dependency KanbanBoard drag-and-drop',
    status: 'in-progress',
    priority: 'high',
    assignee: 'Alan Turing',
    points: 5,
  },
  {
    id: '4',
    key: 'NIL-104',
    title: 'Generate W3C tokens.json and public/llms.txt',
    status: 'todo',
    priority: 'medium',
    assignee: 'Margaret Hamilton',
    points: 2,
  },
  {
    id: '5',
    key: 'NIL-105',
    title: 'Audit WCAG AAA contrast on #34D399 / #03140E',
    status: 'backlog',
    priority: 'low',
    assignee: 'Tim Berners-Lee',
    points: 2,
  },
]

const INITIAL_KANBAN_CARDS: KanbanCard[] = [
  {
    id: 'k-1',
    key: 'NIL-201',
    title: 'Publish @your-username/nila-ui v0.1.0 to npm',
    status: 'backlog',
    priority: 'medium',
    tag: 'Release',
    assignee: 'Ada Lovelace',
  },
  {
    id: 'k-2',
    key: 'NIL-202',
    title: 'Add Vitest keyboard smoke tests for overlays',
    status: 'todo',
    priority: 'high',
    tag: 'QA',
    assignee: 'Grace Hopper',
  },
  {
    id: 'k-3',
    key: 'NIL-203',
    title: 'Wire drag-and-drop emerald dropzone glow',
    status: 'in-progress',
    priority: 'urgent',
    tag: 'Craft',
    assignee: 'Alan Turing',
  },
  {
    id: 'k-4',
    key: 'NIL-204',
    title: 'Finalize Obsidian #08090A & Mint #34D399 tokens',
    status: 'done',
    priority: 'high',
    tag: 'Tokens',
    assignee: 'Margaret Hamilton',
  },
]

export function DataTableDoc() {
  const [size, setSize] = useState<DataTableSize>('md')
  const [searchable, setSearchable] = useState(true)
  const [selectable, setSelectable] = useState(true)
  const [rows, setRows] = useState<IssueTableRow[]>(INITIAL_ROWS)
  const [selectedIds, setSelectedIds] = useState<string[]>(['2'])
  const { toast } = useToast()

  const columns: DataTableColumn<IssueTableRow>[] = [
    {
      key: 'key',
      header: 'ID',
      sortable: true,
      widthClassName: 'whitespace-nowrap',
      cell: (row) => (
        <span className="whitespace-nowrap font-mono text-[12px] text-text-muted">
          {row.key}
        </span>
      ),
    },
    {
      key: 'title',
      header: 'Issue',
      sortable: true,
      widthClassName: 'min-w-[210px]',
      cell: (row) => <span className="font-medium text-text-primary">{row.title}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      widthClassName: 'whitespace-nowrap',
      cell: (row) => <StatusIndicator status={row.status} size="sm" />,
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      widthClassName: 'whitespace-nowrap',
      cell: (row) => <StatusIndicator priority={row.priority} size="sm" />,
    },
    {
      key: 'assignee',
      header: 'Assignee',
      sortable: true,
      widthClassName: 'whitespace-nowrap',
      cell: (row) => (
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Avatar name={row.assignee} size="sm" />
          <span className="text-small text-text-secondary">{row.assignee}</span>
        </div>
      ),
    },
    {
      key: 'points',
      header: 'Pts',
      sortable: true,
      align: 'right',
      widthClassName: 'whitespace-nowrap',
      cell: (row) => <Badge variant="neutral" size="sm">{row.points}</Badge>,
    },
  ]

  const code = `<DataTable
  data={issues}${size !== 'md' ? `\n  size="${size}"` : ''}${!searchable ? '\n  searchable={false}' : ''}${selectable ? '\n  selectable\n  selectedIds={selectedIds}\n  onSelectionChange={setSelectedIds}' : ''}
  columns={[
    { key: 'key', header: 'ID', sortable: true },
    { key: 'title', header: 'Issue', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (r) => <StatusIndicator status={r.status} /> },
    { key: 'priority', header: 'Priority', sortable: true, cell: (r) => <StatusIndicator priority={r.priority} /> },
  ]}
  bulkActions={[
    { id: 'done', label: 'Mark Done', variant: 'primary', onAction: (rows) => markDone(rows) },
    { id: 'archive', label: 'Archive', variant: 'outline', onAction: (rows) => archive(rows) },
  ]}
/>`

  return (
    <ShowcaseBlock
      title="Interactive DataTable"
      description="Column sorting, live search filtering, Emerald Mint row checkboxes, and floating glassmorphic bulk-action bar."
      code={code}
      previewClassName="block"
      controls={
        <>
          <OptionChipGroup
            label="Size"
            value={size}
            options={['sm', 'md', 'lg'] as const}
            onChange={setSize}
          />
          <div className="space-y-2.5 pt-1">
            <Switch size="sm" label="Search filter" checked={searchable} onCheckedChange={setSearchable} />
            <Switch size="sm" label="Row selection & bulk bar" checked={selectable} onCheckedChange={setSelectable} />
          </div>
        </>
      }
    >
      <DataTable
        data={rows}
        columns={columns}
        size={size}
        searchable={searchable}
        selectable={selectable}
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        searchPlaceholder="Search issues, assignees, or keys..."
        bulkActions={[
          {
            id: 'mark-done',
            label: 'Mark Done',
            variant: 'primary',
            onAction: (selected) => {
              const idSet = new Set(selected.map((s) => s.id))
              setRows((prev) =>
                prev.map((r) => (idSet.has(r.id) ? { ...r, status: 'done' } : r)),
              )
              setSelectedIds([])
              toast({
                title: `Marked ${selected.length} issue(s) as Done`,
                variant: 'success',
              })
            },
          },
          {
            id: 'reset',
            label: 'Move to Todo',
            variant: 'outline',
            onAction: (selected) => {
              const idSet = new Set(selected.map((s) => s.id))
              setRows((prev) =>
                prev.map((r) => (idSet.has(r.id) ? { ...r, status: 'todo' } : r)),
              )
              setSelectedIds([])
              toast({
                title: `Moved ${selected.length} issue(s) to Todo`,
                variant: 'info',
              })
            },
          },
        ]}
      />
    </ShowcaseBlock>
  )
}

export function KanbanBoardDoc() {
  const [cards, setCards] = useState<KanbanCard[]>(INITIAL_KANBAN_CARDS)
  const { toast } = useToast()

  const code = `<KanbanBoard
  cards={cards}
  onCardsChange={setCards}
  onCardMove={(id, from, to) => console.log(\`Moved \${id}: \${from} -> \${to}\`)}
  onCardAdd={(status) => addCardToColumn(status)}
/>`

  return (
    <ShowcaseBlock
      title="Interactive KanbanBoard"
      description="Drag cards between columns (or use keyboard move arrows), click any card title to edit inline, or add new tasks."
      code={code}
      previewClassName="block"
    >
      <KanbanBoard
        cards={cards}
        onCardsChange={setCards}
        onCardMove={(cardId, from, to) => {
          const moved = cards.find((c) => c.id === cardId)
          toast({
            title: `${moved?.key ?? 'Card'} moved to ${to}`,
            description: `Transitioned from ${from} to ${to}.`,
            variant: 'info',
            duration: 2200,
          })
        }}
        onCardAdd={(status) => {
          const nextNum = 205 + cards.length
          const newCard: KanbanCard = {
            id: `k-${Date.now()}`,
            key: `NIL-${nextNum}`,
            title: 'New workspace task',
            status,
            priority: 'medium',
            tag: 'Task',
            assignee: 'Ada Lovelace',
          }
          setCards((prev) => [...prev, newCard])
        }}
      />
    </ShowcaseBlock>
  )
}
