import PageHeader from '../components/PageHeader'
import { useTasks } from '../store/TasksContext'
import { perMemberStats } from '../utils/stats'
import { initials } from '../data/team'

export default function Team() {
  const { tasks } = useTasks()
  const members = perMemberStats(tasks)

  return (
    <div>
      <PageHeader title="Team" subtitle="Each member's workload and performance at a glance" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {members.map((m) => (
          <MemberCard key={m.id} member={m} />
        ))}
      </div>
    </div>
  )
}

function MemberCard({ member }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Name + avatar */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
          {initials(member.name)}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">{member.name}</p>
          <p className="text-xs text-slate-500">{member.role}</p>
        </div>
      </div>

      {/* Key numbers */}
      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        <Metric label="Tasks" value={member.total} />
        <Metric label="Completion" value={`${member.completionRate}%`} />
      </div>

      {/* Performance score bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Performance score</span>
          <span className={`font-semibold ${scoreColor(member.score)}`}>{member.score}/100</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full ${scoreBar(member.score)}`}
            style={{ width: `${member.score}%` }}
          />
        </div>
      </div>

      {/* Small status breakdown */}
      <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
        <Pill label="To Do" value={member.todo} className="bg-slate-100 text-slate-600" />
        <Pill label="In Progress" value={member.inProgress} className="bg-blue-100 text-blue-700" />
        <Pill label="Done" value={member.done} className="bg-green-100 text-green-700" />
        <Pill label="Overdue" value={member.overdue} className="bg-red-100 text-red-700" />
      </div>
    </div>
  )
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 py-2">
      <p className="text-lg font-bold text-slate-800">{value}</p>
      <p className="text-[11px] text-slate-500">{label}</p>
    </div>
  )
}

function Pill({ label, value, className }) {
  return (
    <span className={`rounded-full px-2 py-0.5 font-medium ${className}`}>
      {label}: {value}
    </span>
  )
}

// Color the score green / amber / red based on how high it is.
function scoreColor(score) {
  if (score >= 70) return 'text-green-600'
  if (score >= 40) return 'text-amber-600'
  return 'text-red-600'
}
function scoreBar(score) {
  if (score >= 70) return 'bg-green-500'
  if (score >= 40) return 'bg-amber-500'
  return 'bg-red-500'
}
