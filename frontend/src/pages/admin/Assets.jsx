
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'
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
  Trash2,
} from 'lucide-react'

function Assets() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState('')
  const [categories, setCategories] = useState([])
  const [isSaving, setIsSaving] = useState(false)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingAsset, setEditingAsset] = useState(null)
  

  const [newAsset, setNewAsset] = useState({
    name: '',
    category: '',
    condition: 'Good',
  })
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)
  

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        setLoading(true)
        setFetchError('')

        const response = await api.get('/assets')
        const categoryResponse = await api.get('/categories')
        setCategories(categoryResponse.data.data)

        const formattedAssets = response.data.data.map((asset) => ({
          id: asset.id,
          code: asset.asset_code,
          name: asset.name,
          category: asset.category?.name ?? '-',
          condition:
            asset.condition.charAt(0).toUpperCase() +
            asset.condition.slice(1),
          status:
            asset.status.charAt(0).toUpperCase() +
            asset.status.slice(1),
          location: asset.location ?? '-',
        }))

        setAssets(formattedAssets)
      } catch (error) {
        console.error('FETCH ASSETS ERROR:', error)

        setFetchError(
          error.response?.data?.message ||
          'Gagal mengambil data aset.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchAssets()
  }, [])

  const itemsPerPage = 6

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const keyword = search.toLowerCase()

      const matchesSearch = [
        asset.code,
        asset.name,
        asset.category,
        asset.location,
      ].some((value) => value.toLowerCase().includes(keyword))

      const matchesStatus =
        statusFilter === 'All' || asset.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [assets, search, statusFilter])

  const totalPages = Math.ceil(filteredAssets.length / itemsPerPage)

  const paginatedAssets = filteredAssets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const summary = [
    { title: 'Total Assets', value: assets.length, icon: Package, color: 'bg-blue-50 text-blue-600' },
    { title: 'Available', value: assets.filter(a => a.status === 'Available').length, icon: Laptop, color: 'bg-emerald-50 text-emerald-600' },
    { title: 'Borrowed', value: assets.filter(a => a.status === 'Borrowed').length, icon: Monitor, color: 'bg-amber-50 text-amber-600' },
    { title: 'Maintenance', value: assets.filter(a => a.status === 'Maintenance').length, icon: Printer, color: 'bg-red-50 text-red-600' },
  ]

  const handleExport = () => {
    const headers = ['Code', 'Name', 'Category', 'Condition', 'Status', 'Location']
    const rows = filteredAssets.map(asset =>
      [asset.code, asset.name, asset.category, asset.condition, asset.status, asset.location]
        .map(value => `"${value.replaceAll('"', '""')}"`)
        .join(',')
    )

    const csv = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'assetflow-assets.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  const handleFilterChange = (value) => {
    setStatusFilter(value)
    setCurrentPage(1)
  }

  const handleSearchChange = (value) => {
    setSearch(value)
    setCurrentPage(1)
  }

  const handleEditClick = (asset) => {
    console.log('ASSET DIPILIH:', asset)

    setEditingAsset({
      id: asset.id,
      code: asset.code,
      name: asset.name,
      category: String(
        categories.find((category) => category.name === asset.category)?.id ?? ''
      ),
      condition: asset.condition,
    })

    setIsEditModalOpen(true)
  }

  const handleDeleteAsset = async (asset) => {
    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus aset "${asset.name}"?`
    )

    if (!confirmed) return

    try {
      await api.delete(`/assets/${asset.id}`)

      setAssets((prev) =>
        prev.filter((item) => item.id !== asset.id)
      )
    } catch (error) {
      console.error('DELETE ASSET ERROR:', error)
      alert(error.response?.data?.message || 'Gagal menghapus aset.')
    }
  }

  const handleUpdateAsset = async (e) => {
    e.preventDefault()

    try {
      const response = await api.put(`/assets/${editingAsset.id}`, {
        asset_code: editingAsset.code,
        name: editingAsset.name.trim(),
        category_id: Number(editingAsset.category),
        condition: editingAsset.condition.toLowerCase(),
      })

      const asset = response.data.data

      const formattedAsset = {
        id: asset.id,
        code: asset.asset_code,
        name: asset.name,
        category: asset.category?.name ?? '-',
        condition:
          asset.condition.charAt(0).toUpperCase() +
          asset.condition.slice(1),
        status:
          asset.status.charAt(0).toUpperCase() +
          asset.status.slice(1),
        location: '-',
      }

      setAssets((prev) =>
        prev.map((item) =>
          item.id === formattedAsset.id ? formattedAsset : item
        )
      )

      setIsEditModalOpen(false)
      setEditingAsset(null)
    } catch (error) {
      console.error('UPDATE ASSET ERROR:', error)
      alert(error.response?.data?.message || 'Gagal memperbarui aset.')
    }
  }

  const handleAddAsset = async (e) => {
    e.preventDefault()
    if (isSaving) return
    
    try {
      setIsSaving(true)
      const response = await api.post('/assets', {
        name: newAsset.name.trim(),
        category_id: Number(newAsset.category),
        condition: newAsset.condition.toLowerCase(),
      })

      const asset = response.data.data

      const formattedAsset = {
        id: asset.id,
        code: asset.asset_code,
        name: asset.name,
        category: asset.category?.name ?? '-',
        condition:
          asset.condition.charAt(0).toUpperCase() +
          asset.condition.slice(1),
        status:
          asset.status.charAt(0).toUpperCase() +
          asset.status.slice(1),
        location: '-',
      }

      setAssets((prev) => [...prev, formattedAsset])
      setSearch('')
      setStatusFilter('All')
      setCurrentPage(1)

      setNewAsset({
        name: '',
        category: '',
        condition: 'Good',
        location: '',
      })

      setIsAddModalOpen(false)
    } catch (error) {
      console.error('ADD ASSET ERROR:', error)

      alert(
        error.response?.data?.message ||
        'Gagal menambahkan aset.'
      )
    }finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-7">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Asset Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage, monitor, and organize your company assets.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Download size={17} />
            Export CSV
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Asset
          </button>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon

          return (
            <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className={`rounded-xl p-3 ${item.color}`}>
                <Icon size={23} />
              </div>
              <div>
                <p className="text-sm text-slate-500">{item.title}</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">{item.value}</h2>
              </div>
            </div>
          )
        })}
      </section>

      {loading && (
        <div className="rounded-xl bg-white p-8 text-center text-slate-500">
          Loading assets...
        </div>
      )}

      {fetchError && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {fetchError}
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">
          <div>
            <h3 className="font-bold text-slate-900">All Assets</h3>
            <p className="mt-1 text-sm text-slate-400">
              A complete list of registered company assets.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search assets..."
                className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-400"
              />
            </div>

            <div className="relative">
              <Filter size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => handleFilterChange(e.target.value)}
                className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Status</option>
                <option value="Available">Available</option>
                <option value="Borrowed">Borrowed</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Asset</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Condition</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedAssets.map((asset) => (
                <tr key={asset.code} className="transition hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-semibold text-slate-800">{asset.name}</p>
                    <p className="mt-1 text-xs text-slate-400">{asset.code}</p>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-slate-600">{asset.category}</td>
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
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEditClick(asset)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        title="Edit Asset"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      <button
                        onClick={() => handleDeleteAsset(asset)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        title="Delete Asset"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedAssets.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-slate-400">
                    No assets found. Try another search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-6 py-4">
          <p className="text-sm text-slate-500">
            Showing{' '}
            <span className="font-semibold text-slate-700">
              {filteredAssets.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(currentPage * itemsPerPage, filteredAssets.length)}
            </span>{' '}
            of <span className="font-semibold text-slate-700">{filteredAssets.length}</span> assets
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(page => page - 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-3 text-sm font-medium text-slate-600">
              Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(page => page + 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Add New Asset
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the details of the new asset.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-lg px-3 py-1 text-2xl text-slate-400 hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddAsset} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Asset Name
                </label>
                <input
                  required
                  type="text"
                  value={newAsset.name}
                  onChange={(e) =>
                    setNewAsset({ ...newAsset, name: e.target.value })
                  }
                  placeholder="e.g. MacBook Pro M4"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Category
                </label>
                <select
                  value={newAsset.category}
                  onChange={(e) =>
                    setNewAsset({ ...newAsset, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Pilih Kategori</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Condition
                </label>
                <select
                  value={newAsset.condition}
                  onChange={(e) =>
                    setNewAsset({ ...newAsset, condition: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Good">Good</option>
                  <option value="Damaged">Damaged</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSaving ? 'Saving...' : 'Save Asset'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isEditModalOpen && editingAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Edit Asset
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update asset information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="rounded-lg px-3 py-1 text-2xl text-slate-400 hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleUpdateAsset} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Asset Name
                </label>
                <input
                  required
                  type="text"
                  value={editingAsset.name}
                  onChange={(e) =>
                    setEditingAsset({
                      ...editingAsset,
                      name: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Category
                </label>
                <select
                  value={editingAsset.category}
                  onChange={(e) =>
                    setEditingAsset({
                      ...editingAsset,
                      category: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Condition
                </label>
                <select
                  value={editingAsset.condition}
                  onChange={(e) =>
                    setEditingAsset({
                      ...editingAsset,
                      condition: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Good">Good</option>
                  <option value="Damaged">Damaged</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Assets
