
import {
  Search,
  Filter,
  ClipboardList,
  Clock,
  CheckCircle2,
  RotateCcw,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from 'lucide-react'

const borrowings = [
  {
    id: 'BRW-001',
    asset: 'MacBook Pro 14"',
    assetCode: 'AST-001',
    borrower: 'John Doe',
    email: 'john.doe@company.com',
    borrowedAt: 'Dec 12, 2026',
    dueDate: 'Dec 19, 2026',
    status: 'Pending',
  },
  {
    id: 'BRW-002',
    asset: 'Dell UltraSharp 27"',
    assetCode: 'AST-024',
    borrower: 'Sarah Wilson',
    email: 'sarah.w@company.com',
    borrowedAt: 'Dec 10, 2026',
    dueDate: 'Dec 17, 2026',
    status: 'Borrowed',
  },
  {
    id: 'BRW-003',
    asset: 'HP LaserJet Printer',
    assetCode: 'AST-038',
    borrower: 'Michael Chen',
    email: 'michael.c@company.com',
    borrowedAt: 'Dec 09, 2026',
    dueDate: 'Dec 16, 2026',
    status: 'Return Requested',
  },
  {
    id: 'BRW-004',
    asset: 'Logitech Keyboard',
    assetCode: 'AST-052',
    borrower: 'Emily Davis',
    email: 'emily.d@company.com',
    borrowedAt: 'Dec 05, 2026',
    dueDate: 'Dec 12, 2026',
    status: 'Returned',
  },
  {
    id: 'BRW-005',
    asset: 'Lenovo ThinkPad X1',
    assetCode: 'AST-004',
    borrower: 'Robert Taylor',
    email: 'robert.t@company.com',
    borrowedAt: 'Dec 11, 2026',
    dueDate: 'Dec 18, 2026',
    status: 'Borrowed',
  },
  {
    id: 'BRW-006',
    asset: 'Samsung Monitor 24"',
    assetCode: 'AST-005',
    borrower: 'Anna Johnson',
    email: 'anna.j@company.com',
    borrowedAt: 'Dec 08, 2026',
    dueDate: 'Dec 15, 2026',
    status: 'Rejected',
  },
]

const summary = [
  {
    title: 'Total Requests',
    value: '156',
    icon: ClipboardList,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Pending Approval',
    value: '12',
    icon: Clock,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Currently Borrowed',
    value: '36',
    icon: RotateCcw,
    color: 'bg-violet-50 text-violet-600',
  },
  {
    title: 'Returned',
    value: '108',
    icon: CheckCircle2,
    color: 'bg-emerald-50 text-emerald-600',
  },
]

function Borrowings() {
  return (
    <div className="space-y-7">

      {/* Heading */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Borrowings Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track and manage all company asset borrowing requests.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">
          <CalendarDays size={17} />
          December 2026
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
                <MoreHorizontal size={20} className="text-slate-400" />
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

      {/* Borrowing Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">
          <div>
            <h3 className="font-bold text-slate-900">
              All Borrowing Requests
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Review and monitor borrowing transactions.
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
                placeholder="Search requests..."
                className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-400"
              />
            </div>

            <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">
              <Filter size={16} />
              Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Request ID</th>
                <th className="px-6 py-4 font-semibold">Asset</th>
                <th className="px-6 py-4 font-semibold">Borrower</th>
                <th className="px-6 py-4 font-semibold">Borrowed Date</th>
                <th className="px-6 py-4 font-semibold">Due Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {borrowings.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-blue-600">
                    {item.id}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-semibold text-slate-800">
                      {item.asset}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.assetCode}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-medium text-slate-800">
                      {item.borrower}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.email}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                    {item.borrowedAt}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                    {item.dueDate}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      item.status === 'Pending'
                        ? 'bg-amber-50 text-amber-700'
                        : item.status === 'Borrowed'
                          ? 'bg-blue-50 text-blue-700'
                          : item.status === 'Return Requested'
                            ? 'bg-violet-50 text-violet-700'
                            : item.status === 'Returned'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <button className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                      <MoreHorizontal size={19} />
                    </button>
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
            <span className="font-semibold text-slate-700">156</span> requests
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

export default Borrowings

