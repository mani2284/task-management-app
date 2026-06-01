import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard'
import AddTaskRow from './AddTaskRow'
import { STATUS_STYLES } from '../../data/tasks'

// One column of the board (e.g. "To Do"). Cards can be dropped here,
// and the manager can add a new task at the bottom.
export default function KanbanColumn({ status, tasks, onAddTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: status })
  const [adding, setAdding] = useState(false)
  const style = STATUS_STYLES[status]

  return (
    <div className="flex w-72 shrink-0 flex-col rounded-xl bg-slate-200/60">
      {/* Column heading with a count */}
      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
          <h3 className="text-sm font-semibold text-slate-700">{status}</h3>
          <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Drop area with the cards */}
      <div
        ref={setNodeRef}
        className={`flex-1 space-y-2 px-2 pb-2 transition ${isOver ? 'bg-indigo-100/60 rounded-lg' : ''}`}
      >
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}

        {tasks.length === 0 && !adding && (
          <p className="py-6 text-center text-xs text-slate-400">No tasks</p>
        )}

        {adding ? (
          <AddTaskRow
            status={status}
            onAdd={(t) => {
              onAddTask(t)
              setAdding(false)
            }}
            onCancel={() => setAdding(false)}
          />
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="w-full rounded-lg border border-dashed border-slate-300 py-2 text-xs font-medium text-slate-500 hover:border-indigo-400 hover:text-indigo-600"
          >
            + Add task
          </button>
        )}
      </div>
    </div>
  )
}
