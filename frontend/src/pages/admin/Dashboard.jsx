
import {
  Package,
  ClipboardList,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Laptop,
  Monitor,
  Printer,
  Activity,
} from 'lucide-react'

const statistics = [
  {
    title: 'Total Assets',
    value: '248',
    change: '+12.5%',
    description: 'Compared to last month',
    icon: Package,
    color: 'blue',
    positive: true,
  },
  {
    title: 'Active Borrowings',
    value: '36',
    change: '+8.2%',
    description: 'Compared to last month',
    icon: ClipboardList,
    color: 'violet',
    positive: true,
  },
  {
    title: 'Pending Requests',
    value: '12',
    change: '-4.3%',
    description: 'Compared to last month',
    icon: Clock,
    color: 'amber',
    positive: false,
  },
  {
    title: 'Available Assets',
    value: '186',
    change: '+5.4%',
    description: 'Compared to last month',
    icon: CheckCircle2,
    color: 'emerald',
    positive: true,
  },
]

const borrowings = [
  {
    name: 'MacBook Pro 14"',
    code: 'AST-001',
    borrower: 'John Doe',
    date: 'Dec 12, 2026',
    status: 'Pending',
  },
  {
    name: 'Dell Monitor 27"',
    code: 'AST-024',
    borrower: 'Sarah Wilson',
    date: 'Dec 11, 2026',
    status: 'Borrowed',
  },
  {
    name: 'HP LaserJet Printer',
    code: 'AST-038',
    borrower: 'Michael Chen',
    date: 'Dec 11, 2026',
    status: 'Borrowed',
  },
  {
    name: 'Logitech Keyboard',
    code: 'AST-052',
    borrower: 'Emily Davis',
    date: 'Dec 10, 2026',
    status: 'Returned',
  },
]

const activities = [
  {
    title: 'New borrowing request',
    description: 'John Doe requested MacBook Pro 14"',
    time: '10 minutes ago',
    color: 'bg-blue-500',
  },
  {
    title: 'Asset returned',
    description: 'Emily Davis returned Logitech Keyboard',
    time: '35 minutes ago',
    color: 'bg-emerald-500',
  },
  {
    title: 'New asset registered',
    description: 'Dell Monitor 27" added to inventory',
    time: '2 hours ago',
    color: 'bg-violet-500',
  },
]

function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your assets today.
          </p>
        </div>

        <button className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          + Add New Asset
        </button>
      </section>

      {/* Statistics */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon

          const colors = {
            blue: 'bg-blue-50 text-blue-600',
            violet: 'bg-violet-50 text-violet-600',
            amber: 'bg-amber-50 text-amber-600',
            emerald: 'bg-emerald-50 text-emerald-600',
          }

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${colors[item.color]}`}>
                  <Icon size={22} />
                </div>

                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={21} />
                </button>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {item.title}
              </p>

              <div className="mt-2 flex items-end justify-between gap-2">
                <h2 className="text-3xl font-bold text-slate-900">
                  {item.value}
                </h2>

                <span className={`mb-1 flex items-center gap-1 text-xs font-semibold ${
                  item.positive ? 'text-emerald-600' : 'text-red-500'
                }`}>
                  {item.positive
                    ? <ArrowUpRight size={15} />
                    : <ArrowDownRight size={15} />
                  }
                  {item.change}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {item.description}
              </p>
            </div>
          )
        })}
      </section>

      {/* Middle Section */}
      <section className="grid gap-6 xl:grid-cols-3">

        {/* Asset Overview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Asset Overview
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Current asset distribution
              </p>
            </div>

            <button className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600">
              This Month
            </button>
          </div>

          <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row">
            <div className="relative flex h-48 w-48 shrink-0 items-center justify-center rounded-full"
              style={{
                background: 'conic-gradient(#2563eb 0% 75%, #f59e0b 75% 89.5%, #ef4444 89.5% 94%, #e2e8f0 94% 100%)'
              }}
            >
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-slate-900">248</span>
                <span className="text-xs text-slate-400">Total Assets</span>
              </div>
            </div>

            <div className="w-full space-y-5">
              {[
                { name: 'Available', value: '186', percent: '75%', color: 'bg-blue-600' },
                { name: 'Borrowed', value: '36', percent: '14.5%', color: 'bg-amber-500' },
                { name: 'Maintenance', value: '11', percent: '4.5%', color: 'bg-red-500' },
                { name: 'Other', value: '15', percent: '6%', color: 'bg-slate-300' },
              ].map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                      {item.name}
                    </div>
                    <span className="font-semibold text-slate-800">
                      {item.value} <span className="font-normal text-slate-400">({item.percent})</span>
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: item.percent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-bold text-slate-900">
            Quick Summary
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Borrowing status
          </p>

          <div className="mt-7 space-y-5">
            <div className="flex items-center justify-between rounded-xl bg-amber-50 p-4">
              <div>
                <p className="text-sm font-medium text-amber-800">
                  Pending Requests
                </p>
                <p className="mt-1 text-xs text-amber-600">
                  Waiting for approval
                </p>
              </div>
              <span className="text-2xl font-bold text-amber-700">12</span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-blue-50 p-4">
              <div>
                <p className="text-sm font-medium text-blue-800">
                  Currently Borrowed
                </p>
                <p className="mt-1 text-xs text-blue-600">
                  Assets in use
                </p>
              </div>
              <span className="text-2xl font-bold text-blue-700">36</span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-emerald-50 p-4">
              <div>
                <p className="text-sm font-medium text-emerald-800">
                  Returned Today
                </p>
                <p className="mt-1 text-xs text-emerald-600">
                  Successfully completed
                </p>
              </div>
              <span className="text-2xl font-bold text-emerald-700">8</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="grid gap-6 xl:grid-cols-3">

        {/* Recent Borrowings */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <div>
              <h3 className="font-bold text-slate-900">
                Recent Borrowings
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Latest asset borrowing activities
              </p>
            </div>

            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-6 py-4 font-semibold">Asset</th>
                  <th className="px-6 py-4 font-semibold">Borrower</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {borrowings.map((item) => (
                  <tr key={item.code} className="transition hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.code}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {item.borrower}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                      {item.date}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        item.status === 'Pending'
                          ? 'bg-amber-50 text-amber-700'
                          : item.status === 'Borrowed'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Recent Activity
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Latest system updates
              </p>
            </div>
            <Activity size={20} className="text-slate-400" />
          </div>

          <div className="mt-7 space-y-7">
            {activities.map((item, index) => (
              <div key={index} className="flex gap-3">
                <div className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`} />

                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default Dashboard
