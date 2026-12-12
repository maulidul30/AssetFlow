
import {
  LayoutDashboard,
  Package,
  Tags,
  ClipboardList,
  History,
  Settings,
  Boxes,
  LogOut,
  ChevronLeft,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const menuItems = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Assets',
    path: '/assets',
    icon: Package,
  },
  {
    name: 'Categories',
    path: '/categories',
    icon: Tags,
  },
  {
    name: 'Borrowings',
    path: '/borrowings',
    icon: ClipboardList,
  },
  {
    name: 'Audit Logs',
    path: '/audit-logs',
    icon: History,
  },
]

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white">

      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="rounded-xl bg-blue-600 p-2.5 text-white">
          <Boxes size={23} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            AssetFlow
          </h1>
          <p className="text-xs text-slate-400">
            Management System
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-7">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>

        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        <div className="my-7 border-t border-slate-100" />

        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Preferences
        </p>

        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900">
          <Settings size={19} />
          Settings
        </button>
      </div>

      {/* User Profile */}
      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
            AD
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-800">
              Administrator
            </p>
            <p className="text-xs text-slate-400">
              Admin Account
            </p>
          </div>

          <button className="text-slate-400 transition hover:text-red-500">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
