import type { WorkflowStatus } from './StatusIndicator'

export type KanbanColumnId = WorkflowStatus | (string & {})

export interface KanbanColumn {
  id: KanbanColumnId
  title: string
  status?: WorkflowStatus
}

export const DEFAULT_KANBAN_COLUMNS: KanbanColumn[] = [
  { id: 'backlog', title: 'Backlog', status: 'backlog' },
  { id: 'todo', title: 'Todo', status: 'todo' },
  { id: 'in-progress', title: 'In Progress', status: 'in-progress' },
  { id: 'done', title: 'Done', status: 'done' },
]
