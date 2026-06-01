import { useDraggable } from '@dnd-kit/core'
import { memberById, initials } from '../../data/team'
import { PRIORITY_STYLES } from '../../data/tasks'

// A single task shown as a draggable card in a column.
export default function TaskCard({ task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  })

  const member = memberById(task.assignee)
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`cursor-grab active:cursor-grabbing rounded-lg border border-slate-200 bg-white p-3 shadow-sm hover:shadow transition ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-slate-800 leading-snug">{task.title}</p>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${PRIORITY_STYLES[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {/* Attached photo, if any */}
      {task.photo && (
        <img
          src={task.photo}
          alt="attachment"
          className="mt-2 h-24 w-full rounded-md object-cover"
        />
      )}

      {/* Attached voice note, if any. onPointerDown stop so dragging the
          card doesn't fight with using the audio player. */}
      {task.audio && (
        <audio
          src={task.audio}
          controls
          onPointerDown={(e) => e.stopPropagation()}
          className="mt-2 h-8 w-full"
        />
      )}

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">
            {member ? initials(member.name) : '?'}
          </div>
          <span className="text-xs text-slate-500">{member ? member.name.split(' ')[0] : 'Unassigned'}</span>
        </div>
        <span className="text-[11px] text-slate-400">Due {formatDue(task.due)}</span>
      </div>
    </div>
  )
}

// Turns "2026-06-10" into "Jun 10".
function formatDue(iso) {
  const [, m, d] = iso.split('-')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${months[Number(m) - 1]} ${Number(d)}`
}
