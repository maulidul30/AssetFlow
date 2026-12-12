
import { useLocation } from 'react-router-dom'
import { Search, Bell, ChevronDown } from 'lucide-react'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/assets': 'Asset Management',
  '/categories': 'Categories',
  '/borrowings': 'Borrowings',
  '/audit-logs': 'Audit Logs',
}

function Navbar() {
  const location = useLocation()
  const title = pageTitles[location.pathname] || 'Dashboard'

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <h1 className="text-xl font-bold text-slate-800">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">
          Welcome back, Administrator
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-64 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white"
          />
        </div>

        <button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex cursor-pointer items-center gap-3 border-l border-slate-200 pl-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
            A
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Administrator</p>
            <p className="text-xs text-slate-500">Admin</p>
          </div>
          <ChevronDown size={16} className="text-slate-400" />
        </div>
      </div>
    </header>
  )
}

export default Navbar
