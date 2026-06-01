import { STATUSES } from '../data/tasks'
import { TEAM } from '../data/team'

// Count how many tasks fall in each status (To Do, In Progress, Done, Overdue).
export function countByStatus(tasks) {
  const counts = Object.fromEntries(STATUSES.map((s) => [s, 0]))
  tasks.forEach((t) => {
    counts[t.status] = (counts[t.status] || 0) + 1
  })
  return STATUSES.map((status) => ({ status, count: counts[status] }))
}

// Top-level numbers shown in the overview cards.
export function topStats(tasks) {
  const total = tasks.length
  const done = tasks.filter((t) => t.status === 'Done').length
  const overdue = tasks.filter((t) => t.status === 'Overdue').length
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length
  const completionRate = total === 0 ? 0 : Math.round((done / total) * 100)
  return { total, done, overdue, inProgress, completionRate }
}

// For each team member, work out their numbers for the Team page and workload chart.
export function perMemberStats(tasks) {
  return TEAM.map((member) => {
    const mine = tasks.filter((t) => t.assignee === member.id)
    const done = mine.filter((t) => t.status === 'Done').length
    const overdue = mine.filter((t) => t.status === 'Overdue').length
    const inProgress = mine.filter((t) => t.status === 'In Progress').length
    const todo = mine.filter((t) => t.status === 'To Do').length
    const total = mine.length
    const completionRate = total === 0 ? 0 : Math.round((done / total) * 100)

    // A simple, friendly 0–100 performance score:
    // reward finished work, gently penalise overdue work.
    const score = Math.max(
      0,
      Math.min(100, Math.round(completionRate - overdue * 10 + inProgress * 3)),
    )

    return {
      ...member,
      total,
      done,
      overdue,
      inProgress,
      todo,
      completionRate,
      score,
      firstName: member.name.split(' ')[0],
    }
  })
}
