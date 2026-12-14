import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  Button,
  Calendar,
  CommandMenu,
  DataTable,
  DatePicker,
  KanbanBoard,
  type CommandItem,
  type DataTableColumn,
  type DateRange,
  type KanbanCard,
} from '..'

describe('Button', () => {
  it('renders beam and glass variants and fires onClick when enabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(
      <div>
        <Button variant="beam" onClick={handleClick}>
          Deploy
        </Button>
        <Button variant="glass">Glass Action</Button>
      </div>,
    )

    const deployBtn = screen.getByRole('button', { name: 'Deploy' })
    const glassBtn = screen.getByRole('button', { name: 'Glass Action' })

    expect(deployBtn).toBeInTheDocument()
    expect(glassBtn).toBeInTheDocument()

    await user.click(deployBtn)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('supports loading and success status states without firing click when loading', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    const { rerender } = render(
      <Button isLoading loadingText="Saving..." onClick={handleClick}>
        Save
      </Button>,
    )

    const loadingBtn = screen.getByRole('button', { name: /Saving/i })
    expect(loadingBtn).toBeDisabled()
    await user.click(loadingBtn)
    expect(handleClick).not.toHaveBeenCalled()

    rerender(
      <Button status="success" successText="Saved">
        Save
      </Button>,
    )

    expect(screen.getByRole('button', { name: /Saved/i })).toBeInTheDocument()
  })
})

describe('CommandMenu', () => {
  it('opens with Cmd+K, filters items, navigates with ArrowDown + Enter, and closes on Escape', async () => {
    const user = userEvent.setup()
    const onSelectTable = vi.fn()
    const onSelectKanban = vi.fn()

    const items: CommandItem[] = [
      {
        id: 'data-table',
        label: 'DataTable',
        description: 'Sortable grid with bulk selection',
        group: 'Workspace',
        onSelect: onSelectTable,
      },
      {
        id: 'kanban-board',
        label: 'KanbanBoard',
        description: 'Workflow board with drag and drop',
        group: 'Workspace',
        onSelect: onSelectKanban,
      },
    ]

    function Harness() {
      const [open, setOpen] = useState(false)
      return <CommandMenu open={open} onOpenChange={setOpen} items={items} />
    }

    render(<Harness />)

    expect(screen.queryByRole('dialog', { name: 'Command menu' })).not.toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'k', metaKey: true })

    const dialog = screen.getByRole('dialog', { name: 'Command menu' })
    expect(dialog).toBeInTheDocument()

    const input = within(dialog).getByRole('combobox')
    await user.type(input, 'Kanban')

    const options = within(dialog).getAllByRole('option')
    expect(options).toHaveLength(1)
    expect(options[0]).toHaveTextContent('KanbanBoard')

    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'Enter' })

    expect(onSelectKanban).toHaveBeenCalledTimes(1)
    expect(onSelectTable).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog', { name: 'Command menu' })).not.toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'k', ctrlKey: true })
    const reopenedDialog = screen.getByRole('dialog', { name: 'Command menu' })
    fireEvent.keyDown(reopenedDialog, { key: 'Escape' })
    expect(screen.queryByRole('dialog', { name: 'Command menu' })).not.toBeInTheDocument()
  })
})

describe('Calendar & DatePicker', () => {
  it('supports single date keyboard navigation (ArrowRight + Enter) and presets', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(
      <Calendar
        mode="single"
        defaultValue={new Date(2026, 4, 10)}
        onChange={handleChange}
        showPresets
      />,
    )

    const may10Btn = screen.getByRole('button', { name: /May 10, 2026/i })
    may10Btn.focus()
    fireEvent.keyDown(may10Btn, { key: 'ArrowRight' })

    const may11Btn = screen.getByRole('button', { name: /May 11, 2026/i })
    expect(may11Btn).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(handleChange).toHaveBeenCalled()
    const selectedDate =
      handleChange.mock.calls[handleChange.mock.calls.length - 1]?.[0] as Date
    expect(selectedDate.getFullYear()).toBe(2026)
    expect(selectedDate.getMonth()).toBe(4)
    expect(selectedDate.getDate()).toBe(11)

    await user.click(screen.getByRole('button', { name: 'Today' }))
    expect(handleChange).toHaveBeenCalledTimes(2)
  })

  it('supports range selection and closes DatePicker popover on Escape', async () => {
    const user = userEvent.setup()
    const handleRangeChange = vi.fn()

    function RangeHarness() {
      const [range, setRange] = useState<DateRange>({ from: undefined, to: undefined })
      return (
        <Calendar
          mode="range"
          value={range}
          defaultMonth={new Date(2026, 4, 1)}
          onChange={(next) => {
            setRange(next)
            handleRangeChange(next)
          }}
        />
      )
    }

    render(
      <div>
        <RangeHarness />
        <DatePicker label="Release date" defaultValue={new Date(2026, 4, 15)} />
      </div>,
    )

    const may5Btn = screen.getByRole('button', { name: /May 5, 2026/i })
    const may8Btn = screen.getByRole('button', { name: /May 8, 2026/i })
    await user.click(may5Btn)
    await user.click(may8Btn)
    expect(handleRangeChange).toHaveBeenCalledTimes(2)

    const trigger = screen.getByRole('button', { name: /Release date/i })
    await user.click(trigger)
    expect(screen.getByRole('dialog', { name: 'Choose date' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog', { name: 'Choose date' })).not.toBeInTheDocument()
  })
})

interface IssueRow {
  id: string
  title: string
  priority: number
}

const ISSUE_COLUMNS: DataTableColumn<IssueRow>[] = [
  { key: 'id', header: 'ID', sortable: true },
  { key: 'title', header: 'Title', sortable: true },
  { key: 'priority', header: 'Priority', sortable: true },
]

const ISSUE_ROWS: IssueRow[] = [
  { id: 'NILA-102', title: 'Build Kanban drag drop', priority: 2 },
  { id: 'NILA-101', title: 'Audit contrast tokens', priority: 1 },
  { id: 'NILA-103', title: 'Ship W3C token export', priority: 3 },
]

describe('DataTable', () => {
  it('filters rows, updates aria-sort on column sort, shows bulk action bar, and clears on Escape', async () => {
    const user = userEvent.setup()
    const onArchive = vi.fn()

    render(
      <DataTable
        data={ISSUE_ROWS}
        columns={ISSUE_COLUMNS}
        searchable
        searchPlaceholder="Search issues..."
        selectable
        bulkActions={[
          {
            id: 'archive',
            label: 'Archive',
            onAction: onArchive,
          },
        ]}
      />,
    )

    const idHeader = screen.getByRole('columnheader', { name: 'ID' })
    expect(idHeader).toHaveAttribute('aria-sort', 'none')
    await user.click(within(idHeader).getByRole('button', { name: 'ID' }))
    expect(idHeader).toHaveAttribute('aria-sort', 'ascending')
    await user.click(within(idHeader).getByRole('button', { name: 'ID' }))
    expect(idHeader).toHaveAttribute('aria-sort', 'descending')

    const searchInput = screen.getByRole('searchbox', { name: 'Search issues...' })
    await user.type(searchInput, 'Kanban')
    expect(screen.getByText('Build Kanban drag drop')).toBeInTheDocument()
    expect(screen.queryByText('Audit contrast tokens')).not.toBeInTheDocument()

    await user.clear(searchInput)
    await user.click(screen.getByRole('checkbox', { name: 'Select row NILA-101' }))
    await user.click(screen.getByRole('checkbox', { name: 'Select row NILA-102' }))

    const bulkBar = screen.getByRole('region', { name: 'Bulk actions' })
    expect(within(bulkBar).getByText(/2/)).toBeInTheDocument()
    await user.click(within(bulkBar).getByRole('button', { name: 'Archive' }))
    expect(onArchive).toHaveBeenCalledTimes(1)
    expect(onArchive.mock.calls[0][1]).toEqual(['NILA-101', 'NILA-102'])

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('region', { name: 'Bulk actions' })).not.toBeInTheDocument()
  })
})

describe('KanbanBoard', () => {
  it('renders columns, edits card titles inline, and moves cards via keyboard and drag-and-drop', async () => {
    const user = userEvent.setup()
    const onCardMove = vi.fn()
    const onCardUpdate = vi.fn()

    const initialCards: KanbanCard[] = [
      {
        id: 'card-1',
        key: 'NILA-1',
        title: 'Design token schema',
        status: 'todo',
        priority: 'high',
      },
    ]

    render(
      <KanbanBoard
        defaultCards={initialCards}
        onCardMove={onCardMove}
        onCardUpdate={onCardUpdate}
      />,
    )

    const backlogCol = screen.getByRole('region', { name: 'Backlog column' })
    const todoCol = screen.getByRole('region', { name: 'Todo column' })
    const inProgressCol = screen.getByRole('region', { name: 'In Progress column' })
    const doneCol = screen.getByRole('region', { name: 'Done column' })

    expect(backlogCol).toBeInTheDocument()
    expect(todoCol).toBeInTheDocument()
    expect(inProgressCol).toBeInTheDocument()
    expect(doneCol).toBeInTheDocument()
    expect(within(todoCol).getByText('Design token schema')).toBeInTheDocument()

    // Inline edit card title
    const editableBtn = within(todoCol).getByRole('button', { name: /Edit card NILA-1/i })
    await user.click(editableBtn)
    const editInput = screen.getByDisplayValue('Design token schema')
    await user.clear(editInput)
    await user.type(editInput, 'Publish W3C tokens{Enter}')
    expect(onCardUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'card-1', title: 'Publish W3C tokens' }),
    )

    // Keyboard move from Todo -> In Progress
    const moveRightBtn = within(todoCol).getByRole('button', {
      name: 'Move Publish W3C tokens to In Progress',
    })
    await user.click(moveRightBtn)
    expect(onCardMove).toHaveBeenCalledWith('card-1', 'todo', 'in-progress')
    expect(within(inProgressCol).getByText('Publish W3C tokens')).toBeInTheDocument()

    // HTML5 drag-and-drop from In Progress -> Done
    const cardEl = within(inProgressCol).getByText('Publish W3C tokens').closest('article')
    expect(cardEl).not.toBeNull()

    const dataTransfer = {
      data: {} as Record<string, string>,
      effectAllowed: 'move',
      dropEffect: 'move',
      setData(type: string, val: string) {
        this.data[type] = val
      },
      getData(type: string) {
        return this.data[type] ?? ''
      },
    }

    fireEvent.dragStart(cardEl!, { dataTransfer })
    fireEvent.dragOver(doneCol, { dataTransfer })
    fireEvent.drop(doneCol, { dataTransfer })

    expect(onCardMove).toHaveBeenCalledWith('card-1', 'in-progress', 'done')
    expect(within(doneCol).getByText('Publish W3C tokens')).toBeInTheDocument()
  })
})
