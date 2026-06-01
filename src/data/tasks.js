// The four columns of the Kanban board, in display order.
export const STATUSES = ['To Do', 'In Progress', 'Done', 'Overdue']

// Colors used for each status across the app (board, charts, badges).
export const STATUS_STYLES = {
  'To Do': { badge: 'bg-slate-200 text-slate-700', dot: 'bg-slate-400', chart: '#94a3b8' },
  'In Progress': { badge: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500', chart: '#3b82f6' },
  Done: { badge: 'bg-green-100 text-green-700', dot: 'bg-green-500', chart: '#22c55e' },
  Overdue: { badge: 'bg-red-100 text-red-700', dot: 'bg-red-500', chart: '#ef4444' },
}

// Priority levels and their colors.
export const PRIORITY_STYLES = {
  Low: 'bg-slate-100 text-slate-600',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-rose-100 text-rose-700',
}

// ~40 pre-seeded tasks spread across the 12 members and 4 statuses.
// (Today is treated as 2026-06-01 in this prototype.)
export const SEED_TASKS = [
  { id: 't1', title: 'Design new landing page', assignee: 'u3', status: 'In Progress', priority: 'High', due: '2026-06-10' },
  { id: 't2', title: 'Fix login button alignment', assignee: 'u1', status: 'Done', priority: 'Low', due: '2026-05-20' },
  { id: 't3', title: 'Set up CI/CD pipeline', assignee: 'u5', status: 'In Progress', priority: 'High', due: '2026-06-08' },
  { id: 't4', title: 'Write API documentation', assignee: 'u2', status: 'To Do', priority: 'Medium', due: '2026-06-15' },
  { id: 't5', title: 'Database backup script', assignee: 'u5', status: 'Overdue', priority: 'High', due: '2026-05-25' },
  { id: 't6', title: 'User onboarding flow', assignee: 'u6', status: 'To Do', priority: 'Medium', due: '2026-06-18' },
  { id: 't7', title: 'Mobile navbar bug', assignee: 'u10', status: 'Overdue', priority: 'High', due: '2026-05-28' },
  { id: 't8', title: 'Add dark mode toggle', assignee: 'u1', status: 'To Do', priority: 'Low', due: '2026-06-20' },
  { id: 't9', title: 'Optimize image loading', assignee: 'u7', status: 'In Progress', priority: 'Medium', due: '2026-06-12' },
  { id: 't10', title: 'Unit tests for checkout', assignee: 'u4', status: 'Done', priority: 'High', due: '2026-05-22' },
  { id: 't11', title: 'Refactor auth module', assignee: 'u8', status: 'In Progress', priority: 'High', due: '2026-06-09' },
  { id: 't12', title: 'Sales dashboard charts', assignee: 'u9', status: 'To Do', priority: 'Medium', due: '2026-06-25' },
  { id: 't13', title: 'Fix payment gateway timeout', assignee: 'u2', status: 'Overdue', priority: 'High', due: '2026-05-26' },
  { id: 't14', title: 'Update privacy policy page', assignee: 'u3', status: 'Done', priority: 'Low', due: '2026-05-18' },
  { id: 't15', title: 'Push notification setup', assignee: 'u10', status: 'To Do', priority: 'Medium', due: '2026-06-22' },
  { id: 't16', title: 'Accessibility audit', assignee: 'u12', status: 'To Do', priority: 'Medium', due: '2026-06-28' },
  { id: 't17', title: 'Load testing on servers', assignee: 'u5', status: 'In Progress', priority: 'High', due: '2026-06-11' },
  { id: 't18', title: 'Email template redesign', assignee: 'u12', status: 'Done', priority: 'Low', due: '2026-05-21' },
  { id: 't19', title: 'Search bar autocomplete', assignee: 'u7', status: 'In Progress', priority: 'Medium', due: '2026-06-14' },
  { id: 't20', title: 'Migrate to new logging tool', assignee: 'u8', status: 'To Do', priority: 'Low', due: '2026-06-30' },
  { id: 't21', title: 'Customer feedback survey', assignee: 'u6', status: 'Done', priority: 'Low', due: '2026-05-19' },
  { id: 't22', title: 'Fix broken footer links', assignee: 'u1', status: 'Overdue', priority: 'Medium', due: '2026-05-27' },
  { id: 't23', title: 'Set up error monitoring', assignee: 'u5', status: 'Done', priority: 'High', due: '2026-05-23' },
  { id: 't24', title: 'Weekly analytics report', assignee: 'u9', status: 'In Progress', priority: 'Medium', due: '2026-06-07' },
  { id: 't25', title: 'Redesign settings page', assignee: 'u3', status: 'To Do', priority: 'Medium', due: '2026-06-24' },
  { id: 't26', title: 'Cross-browser testing', assignee: 'u4', status: 'In Progress', priority: 'Medium', due: '2026-06-13' },
  { id: 't27', title: 'API rate limiting', assignee: 'u2', status: 'To Do', priority: 'High', due: '2026-06-19' },
  { id: 't28', title: 'Onboard new vendor', assignee: 'u6', status: 'Overdue', priority: 'Medium', due: '2026-05-29' },
  { id: 't29', title: 'Build profile edit screen', assignee: 'u10', status: 'In Progress', priority: 'Medium', due: '2026-06-16' },
  { id: 't30', title: 'Clean up unused CSS', assignee: 'u7', status: 'Done', priority: 'Low', due: '2026-05-17' },
  { id: 't31', title: 'Add two-factor auth', assignee: 'u8', status: 'To Do', priority: 'High', due: '2026-06-21' },
  { id: 't32', title: 'Regression test suite', assignee: 'u11', status: 'In Progress', priority: 'High', due: '2026-06-10' },
  { id: 't33', title: 'Design app icon set', assignee: 'u12', status: 'Done', priority: 'Low', due: '2026-05-16' },
  { id: 't34', title: 'Server cost optimization', assignee: 'u5', status: 'To Do', priority: 'Medium', due: '2026-06-26' },
  { id: 't35', title: 'Fix data export bug', assignee: 'u9', status: 'Overdue', priority: 'High', due: '2026-05-24' },
  { id: 't36', title: 'Improve form validation', assignee: 'u1', status: 'In Progress', priority: 'Medium', due: '2026-06-15' },
  { id: 't37', title: 'Write release notes', assignee: 'u6', status: 'Done', priority: 'Low', due: '2026-05-15' },
  { id: 't38', title: 'Test payment refunds', assignee: 'u11', status: 'To Do', priority: 'High', due: '2026-06-23' },
  { id: 't39', title: 'Update dependency versions', assignee: 'u8', status: 'Done', priority: 'Medium', due: '2026-05-14' },
  { id: 't40', title: 'Polish dashboard animations', assignee: 'u7', status: 'To Do', priority: 'Low', due: '2026-06-29' },
]
