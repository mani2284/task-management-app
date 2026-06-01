import { NavLink, Outlet } from 'react-router-dom'

// The shared frame around every page: a side menu on the left,
// and the current page shown on the right.
const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/tasks', label: 'Tasks' },
  { to: '/team', label: 'Team' },
]

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex">
      {/* Left side menu */}
      <aside className="w-60 shrink-0 bg-slate-900 text-slate-100 flex flex-col">
        <div className="px-6 py-5 border-b border-slate-700">
          <h1 className="text-lg font-bold">TaskBoard</h1>
          <p className="text-xs text-slate-400 mt-1">Manager view</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 text-xs text-slate-500 border-t border-slate-700">
          Phase 1 · Prototype
        </div>
      </aside>

      {/* Main page area */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
