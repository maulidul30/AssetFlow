
import {
  Plus,
  Search,
  MoreHorizontal,
  Laptop,
  Monitor,
  Printer,
  Smartphone,
  ChevronLeft,
  ChevronRight,
  Package,
} from 'lucide-react'

const categories = [
  {
    name: 'Laptop',
    description: 'Portable computers and notebooks',
    icon: Laptop,
    totalAssets: 45,
    color: 'bg-blue-50 text-blue-600',
    createdAt: 'Nov 12, 2026',
  },
  {
    name: 'Monitor',
    description: 'Desktop monitors and displays',
    icon: Monitor,
    totalAssets: 32,
    color: 'bg-violet-50 text-violet-600',
    createdAt: 'Nov 14, 2026',
  },
  {
    name: 'Printer',
    description: 'Printers and scanning devices',
    icon: Printer,
    totalAssets: 18,
    color: 'bg-amber-50 text-amber-600',
    createdAt: 'Nov 18, 2026',
  },
  {
    name: 'Mobile Devices',
    description: 'Smartphones and tablets',
    icon: Smartphone,
    totalAssets: 27,
    color: 'bg-emerald-50 text-emerald-600',
    createdAt: 'Nov 20, 2026',
  },
  {
    name: 'Accessories',
    description: 'Keyboards, mice, and other peripherals',
    icon: Package,
    totalAssets: 64,
    color: 'bg-pink-50 text-pink-600',
    createdAt: 'Nov 22, 2026',
  },
]

function Categories() {
  return (
    <div className="space-y-7">

      {/* Heading */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Categories
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize your assets into manageable categories.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          <Plus size={18} />
          Add Category
        </button>
      </section>

      {/* Summary */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Package size={22} />
            </div>
            <p className="text-sm font-medium text-slate-500">
              Total Categories
            </p>
          </div>
          <h2 className="mt-5 text-3xl font-bold text-slate-900">8</h2>
          <p className="mt-1 text-xs text-slate-400">
            Registered asset categories
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Laptop size={22} />
            </div>
            <p className="text-sm font-medium text-slate-500">
              Most Used Category
            </p>
          </div>
          <h2 className="mt-5 text-3xl font-bold text-slate-900">Accessories</h2>
          <p className="mt-1 text-xs text-slate-400">
            64 registered assets
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <Monitor size={22} />
            </div>
            <p className="text-sm font-medium text-slate-500">
              Total Registered Assets
            </p>
          </div>
          <h2 className="mt-5 text-3xl font-bold text-slate-900">186</h2>
          <p className="mt-1 text-xs text-slate-400">
            Across all categories
          </p>
        </div>
      </section>

      {/* Category List */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">
          <div>
            <h3 className="font-bold text-slate-900">
              All Categories
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Manage your registered asset categories.
            </p>
          </div>

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search categories..."
              className="w-60 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Total Assets</th>
                <th className="px-6 py-4 font-semibold">Created At</th>
                <th className="px-6 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {categories.map((category) => {
                const Icon = category.icon

                return (
                  <tr key={category.name} className="transition hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-xl p-2.5 ${category.color}`}>
                          <Icon size={20} />
                        </div>
                        <span className="font-semibold text-slate-800">
                          {category.name}
                        </span>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                      {category.description}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                        {category.totalAssets} Assets
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                      {category.createdAt}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <button className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                        <MoreHorizontal size={19} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-6 py-4">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-700">1–5</span> of{' '}
            <span className="font-semibold text-slate-700">8</span> categories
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

            <button className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50">
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Categories
