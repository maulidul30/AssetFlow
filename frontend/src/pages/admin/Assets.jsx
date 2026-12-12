
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Package,
  Laptop,
  Monitor,
  Printer,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react'

const assets = [
  {
    code: 'AST-001',
    name: 'MacBook Pro 14"',
    category: 'Laptop',
    condition: 'Good',
    status: 'Available',
    location: 'IT Department',
  },
  {
    code: 'AST-002',
    name: 'Dell UltraSharp 27"',
    category: 'Monitor',
    condition: 'Good',
    status: 'Borrowed',
    location: 'Finance Department',
  },
  {
    code: 'AST-003',
    name: 'HP LaserJet Pro',
    category: 'Printer',
    condition: 'Good',
    status: 'Available',
    location: 'Administration',
  },
  {
    code: 'AST-004',
    name: 'Lenovo ThinkPad X1',
    category: 'Laptop',
    condition: 'Damaged',
    status: 'Maintenance',
    location: 'IT Department',
  },
  {
    code: 'AST-005',
    name: 'Samsung Monitor 24"',
    category: 'Monitor',
    condition: 'Good',
    status: 'Borrowed',
    location: 'Marketing Department',
  },
  {
    code: 'AST-006',
    name: 'Canon ImageCLASS',
    category: 'Printer',
    condition: 'Poor',
    status: 'Available',
    location: 'Administration',
  },
]

const summary = [
  {
    title: 'Total Assets',
    value: '248',
    icon: Package,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Available',
    value: '186',
    icon: Laptop,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Borrowed',
    value: '36',
    icon: Monitor,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Maintenance',
    value: '11',
    icon: Printer,
    color: 'bg-red-50 text-red-600',
  },
]

function Assets() {
  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Asset Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage, monitor, and organize your company assets.
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
            <Download size={17} />
            Export
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
            <Plus size={18} />
            Add Asset
          </button>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className={`rounded-xl p-3 ${item.color}`}>
                <Icon size={23} />
              </div>

              <div>
                <p className="text-sm text-slate-500">{item.title}</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  {item.value}
                </h2>
              </div>
            </div>
          )
        })}
      </section>

      {/* Asset Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Table Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">
          <div>
            <h3 className="font-bold text-slate-900">
              All Assets
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              A complete list of registered company assets.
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
                placeholder="Search assets..."
                className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-400"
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
                <th className="px-6 py-4 font-semibold">Asset</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Condition</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Location</th>
                <th className="px-6 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {assets.map((asset) => (
                <tr
                  key={asset.code}
                  className="transition hover:bg-slate-50"
                >
                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-semibold text-slate-800">
                      {asset.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {asset.code}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                    {asset.category}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      asset.condition === 'Good'
                        ? 'bg-emerald-50 text-emerald-700'
                        : asset.condition === 'Damaged'
                          ? 'bg-red-50 text-red-700'
                          : 'bg-amber-50 text-amber-700'
                    }`}>
                      {asset.condition}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      asset.status === 'Available'
                        ? 'bg-emerald-50 text-emerald-700'
                        : asset.status === 'Borrowed'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-amber-50 text-amber-700'
                    }`}>
                      {asset.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                    {asset.location}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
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
            <span className="font-semibold text-slate-700">248</span> assets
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

            <span className="px-1 text-slate-400">...</span>

            <button className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50">
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Assets
