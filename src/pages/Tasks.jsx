import { useState } from 'react'
import { DndContext, PointerSensor, useSensor, useSensors, closestCorners } from '@dnd-kit/core'
import PageHeader from '../components/PageHeader'
import KanbanColumn from '../components/kanban/KanbanColumn'
import AddTaskRow from '../components/kanban/AddTaskRow'
import { useTasks } from '../store/TasksContext'
import { STATUSES } from '../data/tasks'
import { TEAM } from '../data/team'

export default function Tasks() {
  const { tasks, moveTask, addTask } = useTasks()

  // Filters chosen by the manager.
  const [statusFilter, setStatusFilter] = useState('All')
  const [assigneeFilter, setAssigneeFilter] = useState('All')

  // Whether the top "Add New Task" form is open.
  const [showAdd, setShowAdd] = useState(false)

  // Require a small drag distance so clicks don't act as drags.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  // When a card is dropped on a column, update its status.
  function handleDragEnd(event) {
    const { active, over } = event
    if (!over) return
    const newStatus = over.id
    if (STATUSES.includes(newStatus)) {
      moveTask(active.id, newStatus)
    }
  }

  // Apply the assignee filter to the cards.
  const visibleTasks = tasks.filter(
    (t) => assigneeFilter === 'All' || t.assignee === assigneeFilter,
  )

  // Apply the status filter to decide which columns to show.
  const columns = statusFilter === 'All' ? STATUSES : [statusFilter]

  return (
    <div>
      {/* Title row with a prominent Add New Task button on the right */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <PageHeader title="Tasks" subtitle="Drag cards between columns to update their status" />
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="shrink-0 rounded-lg bg-indigo-600 px-5 py-3 text-base font-bold text-white shadow-sm hover:bg-indigo-700"
        >
          {showAdd ? '✕ Close' : '+ Add New Task'}
        </button>
      </div>

      {/* Top add-task form (opens when the button is clicked). New tasks go to "To Do". */}
      {showAdd && (
        <div className="mb-6 max-w-md">
          <AddTaskRow
            status="To Do"
            onAdd={(t) => {
              addTask(t)
              setShowAdd(false)
            }}
            onCancel={() => setShowAdd(false)}
          />
        </div>
      )}

      {/* Filter bar */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <FilterSelect
          label="Status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={['All', ...STATUSES]}
        />
        <FilterSelect
          label="Assignee"
          value={assigneeFilter}
          onChange={setAssigneeFilter}
          options={['All', ...TEAM.map((m) => m.id)]}
          render={(v) => (v === 'All' ? 'All' : TEAM.find((m) => m.id === v)?.name)}
        />
        {(statusFilter !== 'All' || assigneeFilter !== 'All') && (
          <button
            onClick={() => {
              setStatusFilter('All')
              setAssigneeFilter('All')
            }}
            className="text-xs font-medium text-indigo-600 hover:underline"
          >
            Clear filters
          </button>
        )}
        <span className="ml-auto text-xs text-slate-500">
          Showing {visibleTasks.filter((t) => columns.includes(t.status)).length} of {tasks.length} tasks
        </span>
      </div>

      {/* The board */}
      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              tasks={visibleTasks.filter((t) => t.status === status)}
              onAddTask={addTask}
            />
          ))}
        </div>
      </DndContext>
    </div>
  )
}

// A labelled dropdown used in the filter bar.
function FilterSelect({ label, value, onChange, options, render }) {
  return (
    <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {render ? render(opt) : opt}
          </option>
        ))}
      </select>
    </label>
  )
}
