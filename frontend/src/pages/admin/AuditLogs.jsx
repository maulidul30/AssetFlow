
import {
  Search,
  Filter,
  History,
  ShieldCheck,
  UserPlus,
  Package,
  CheckCircle2,
  RotateCcw,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const logs = [
  {
    id: 1,
    user: 'John Doe',
    email: 'john.doe@company.com',
    action: 'BORROWING_CREATED',
    description: 'Requested to borrow MacBook Pro 14"',
    date: 'Dec 12, 2026',
    time: '10:42 AM',
    type: 'blue',
  },
  {
    id: 2,
    user: 'Administrator',
    email: 'admin@company.com',
    action: 'BORROWING_APPROVED',
    description: 'Approved borrowing request BRW-002',
    date: 'Dec 12, 2026',
    time: '10:15 AM',
    type: 'green',
  },
  {
    id: 3,
    user: 'Sarah Wilson',
    email: 'sarah.w@company.com',
    action: 'RETURN_REQUESTED',
    description: 'Requested to return Dell Monitor 27"',
    date: 'Dec 12, 2026',
    time: '09:30 AM',
    type: 'violet',
  },
  {
    id: 4,
    user: 'Administrator',
    email: 'admin@company.com',
    action: 'RETURN_CONFIRMED',
    description: 'Confirmed return of Logitech Keyboard',
    date: 'Dec 11, 2026',
    time: '04:20 PM',
    type: 'green',
  },
  {
    id: 5,
    user: 'Administrator',
    email: 'admin@company.com',
    action: 'ASSET_CREATED',
    description: 'Added new asset: HP LaserJet Printer',
    date: 'Dec 11, 2026',
    time: '02:45 PM',
    type: 'blue',
  },
  {
    id: 6,
    user: 'Michael Chen',
    email: 'michael.c@company.com',
    action: 'BORROWING_REJECTED',
    description: 'Borrowing request BRW-006 was rejected',
    date: 'Dec 10, 2026',
    time: '11:10 AM',
    type: 'red',
  },
]

const summary = [
  {
    title: 'Total Activities',
    value: '1,284',
    icon: History,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'User Activities',
    value: '842',
    icon: UserPlus,
    color: 'bg-violet-50 text-violet-600',
  },
  {
    title: 'Asset Activities',
    value: '286',
    icon: Package,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Security Events',
    value: '156',
    icon: ShieldCheck,
    color: 'bg-amber-50 text-amber-600',
  },
]

function AuditLogs() {
  return (
    <div className="space-y-7">

      {/* Heading */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Audit Logs
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor and review activities performed across the system.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
          <History size={17} />
          Activity History
        </button>
      </section>

      {/* Summary Cards */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {item.title}
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                {item.value}
              </h2>
            </div>
          )
        })}
      </section>

      {/* Activity Logs */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">
          <div>
            <h3 className="font-bold text-slate-900">
              System Activity
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              A detailed record of recent system activities.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search activities..."
                className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-400"
              />
            </div>

            <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">
              <Filter size={16} />
              Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Action</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Date & Time</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="transition hover:bg-slate-50">

                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-semibold text-slate-800">
                      {log.user}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {log.email}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      log.type === 'blue'
                        ? 'bg-blue-50 text-blue-700'
                        : log.type === 'green'
                          ? 'bg-emerald-50 text-emerald-700'
                          : log.type === 'violet'
                            ? 'bg-violet-50 text-violet-700'
                            : 'bg-red-50 text-red-700'
                    }`}>
                      {log.action}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                    {log.description}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-medium text-slate-700">
                      {log.date}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {log.time}
                    </p>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-6 py-4">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-700">1–6</span> of{' '}
            <span className="font-semibold text-slate-700">1,284</span> activities
          </p>

          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:bg-slate-50">
              <ChevronLeft size={17} />
            </button>

            <button className="h-9 w-9 rounded-lg bg-blue-600 text-sm font-semibold text-white">
              1
            </button>

            <button className="h-9 w-9 rounded-lg text-sm text-slate-600 hover:bg-slate-100">
              2
            </button>

            <button className="h-9 w-9 rounded-lg text-sm text-slate-600 hover:bg-slate-100">
              3
            </button>

            <button className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50">
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}

export default AuditLogs
