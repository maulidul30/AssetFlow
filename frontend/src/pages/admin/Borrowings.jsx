import { useEffect, useState } from 'react'
import api from '../../services/api'
import {
  Search,
  Filter,
  ClipboardList,
  Clock,
  CheckCircle2,
  RotateCcw,
  Check,
  X,
} from 'lucide-react'

const initialBorrowings = [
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

const statusColors = {
  Pending: 'bg-amber-50 text-amber-700',
  Borrowed: 'bg-blue-50 text-blue-700',
  'Return Requested': 'bg-violet-50 text-violet-700',
  Returned: 'bg-emerald-50 text-emerald-700',
  Rejected: 'bg-red-50 text-red-700',
}

const formatStatus = (status) =>
  (status ?? '')
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())

function Borrowings() {
  const [borrowings, setBorrowings] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [isUpdating, setIsUpdating] = useState(false)
  const [fetchError, setFetchError] = useState('')

  const updateStatus = async (id, action) => {
    setIsUpdating(true)
    try {
      let endpoint = ''

      if (action === 'approve') {
        endpoint = `/borrowings/${id}/approve`
      } else if (action === 'reject') {
        endpoint = `/borrowings/${id}/reject`
      } else if (action === 'confirm-return') {
        endpoint = `/borrowings/${id}/confirm-return`
      }

      await api.patch(endpoint)

      const response = await api.get('/borrowings')
      setBorrowings(response.data.data)
    } catch (error) {
      console.error('Gagal memperbarui peminjaman:', error)
      alert(error.response?.data?.message ?? 'Gagal memperbarui status peminjaman.')
    } finally {
      setIsUpdating(false)
    }
  }

  const summary = [
    {
      title: 'Total Requests',
      value: borrowings.length,
      icon: ClipboardList,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Pending Approval',
      value: borrowings.filter((item) => item.status === 'pending').length,
      icon: Clock,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Currently Borrowed',
      value: borrowings.filter((item) =>
        ['borrowed', 'return_requested'].includes(item.status)
      ).length,
      icon: RotateCcw,
      color: 'bg-violet-50 text-violet-600',
    },
    {
      title: 'Returned',
      value: borrowings.filter((item) => item.status === 'returned').length,
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-emerald-600',
    },
  ]

  const keyword = search.trim().toLowerCase()

  const filteredBorrowings = borrowings.filter((item) => {
    const matchesSearch = [
      String(item.id),
      item.asset?.name ?? '',
      item.asset?.asset_code ?? '',
      item.user?.name ?? '',
      item.user?.email ?? '',
    ].some((value) => value.toLowerCase().includes(keyword))

    const statusLabel = (item.status ?? '')
      .replaceAll('_', ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase())

    return matchesSearch &&
      (statusFilter === 'All' || statusLabel === statusFilter)
  })

  useEffect(() => {
    const fetchBorrowings = async () => {
      try {
        const response = await api.get('/borrowings')
        setBorrowings(response.data.data)
      } catch (error) {
        console.error('Gagal mengambil data:', error)
        setFetchError('Gagal memuat data peminjaman.')
      } finally {
        setLoading(false)
      }
    }

    fetchBorrowings()
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm text-slate-500">
            Loading borrowings...
          </p>
        </div>
      </div>
    )
  }

  if (fetchError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-semibold text-red-700">{fetchError}</p>
        <p className="mt-2 text-sm text-red-500">
          Silakan refresh halaman atau coba beberapa saat lagi.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-7">
      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          Borrowings Management
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track and manage all company asset borrowing requests.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map(({ title, value, icon: Icon, color }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className={`w-fit rounded-xl p-3 ${color}`}>
              <Icon size={22} />
            </div>
            <p className="mt-5 text-sm font-medium text-slate-500">
              {title}
            </p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900">
              {value}
            </h2>
          </div>
        ))}
      </section>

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
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search requests..."
                className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-400"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-600"
              >
                <option value="All">All Status</option>
                {Object.keys(statusColors).map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                {['Request ID', 'Asset', 'Borrower', 'Borrowed Date', 'Due Date', 'Status', 'Action'].map((heading) => (
                  <th key={heading} className="whitespace-nowrap px-6 py-4 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBorrowings.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-blue-600">
                    BRW-{String(item.id).padStart(3, '0')}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-semibold text-slate-800">
                      {item.asset?.name ?? '-'}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.asset?.asset_code ?? '-'}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-medium text-slate-800">
                      {item.user?.name ?? '-'}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.user?.email ?? '-'}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                    {item.borrowed_at
                      ? new Date(item.borrowed_at.replace(' ', 'T')).toLocaleDateString('id-ID')
                      : '—'}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                    {item.due_date
                      ? new Date(item.due_date.replace(' ', 'T')).toLocaleDateString('id-ID')
                      : '-'}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      statusColors[formatStatus(item.status)] ?? 'bg-slate-100 text-slate-700'
                    }`}>
                      <span className="h-2 w-2 rounded-full bg-current" />
                      {formatStatus(item.status)}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    {item.status === 'pending' ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => updateStatus(item.id, 'approve')}
                          disabled={isUpdating}
                          className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Check size={15} /> {isUpdating ? 'Processing...' : 'Approve'}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(item.id, 'reject')}
                          className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <X size={15} /> {isUpdating ? 'Processing...' : 'Reject'}
                        </button>
                      </div>
                    ) : item.status === 'return_requested' ? (
                      <button
                        type="button"
                        onClick={() => updateStatus(item.id, 'confirm-return')}
                        className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isUpdating ? 'Processing...' : 'Confirm Return'}
                      </button>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredBorrowings.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    No requests found. Try another search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-700">{filteredBorrowings.length}</span>
          {' '}of <span className="font-semibold text-slate-700">{borrowings.length}</span> requests
        </div>
      </section>
    </div>
  )
}

export default Borrowings