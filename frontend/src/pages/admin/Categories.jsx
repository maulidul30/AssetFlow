import { useEffect, useState } from 'react'
import api from '../../services/api'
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
  Trash2,
} from 'lucide-react'

function Categories() {
  const [categoryData, setCategoryData] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState('')
  const [search, setSearch] = useState('')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const [newCategory, setNewCategory] = useState({
    name: '',
  })
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)

  const handleEditClick = (category) => {
    setEditingCategory({
      id: category.id,
      name: category.name,
    })

    setIsEditModalOpen(true)
  }

  const handleDeleteCategory = async (category) => {
    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus kategori "${category.name}"?`
    )

    if (!confirmed) return

    try {
      await api.delete(`/categories/${category.id}`)

      setCategoryData((prev) =>
        prev.filter((item) => item.id !== category.id)
      )
    } catch (error) {
      console.error('DELETE CATEGORY ERROR:', error)
      alert(error.response?.data?.message || 'Gagal menghapus kategori.')
    }
  }

  const handleUpdateCategory = async (e) => {
    e.preventDefault()

    try {
      const response = await api.put(
        `/categories/${editingCategory.id}`,
        {
          name: editingCategory.name.trim(),
        }
      )

      const updatedCategory = response.data.data

      setCategoryData((prev) =>
        prev.map((category) =>
          category.id === updatedCategory.id
            ? updatedCategory
            : category
        )
      )

      setIsEditModalOpen(false)
      setEditingCategory(null)
    } catch (error) {
      console.error('UPDATE CATEGORY ERROR:', error)
      alert(error.response?.data?.message || 'Gagal memperbarui kategori.')
    }
  }

  const handleAddCategory = async (e) => {
    e.preventDefault()

    try {
      const response = await api.post('/categories', {
        name: newCategory.name.trim(),
      })

      const newItem = response.data.data

      setCategoryData((prev) => [newItem, ...prev])

      setNewCategory({ name: '' })
      setIsAddModalOpen(false)
    } catch (error) {
      console.error('ADD CATEGORY ERROR:', error)
      alert(error.response?.data?.message || 'Gagal menambahkan kategori.')
    }
  }

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories')
        setCategoryData(response.data.data)
      } catch (error) {
        console.error('FETCH CATEGORIES ERROR:', error)
        setFetchError('Gagal memuat kategori.')
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  const mostUsedCategory = categoryData.reduce(
    (top, category) =>
      !top || Number(category.assets_count) > Number(top.assets_count)
        ? category
        : top,
    null
  )

  const filteredCategories = categoryData.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  )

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

        <button onClick={() => setIsAddModalOpen(true)} 
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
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
          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            {categoryData.length}
          </h2>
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
          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            {mostUsedCategory?.name ?? '—'}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {mostUsedCategory?.assets_count ?? 0} registered assets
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
          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            {categoryData.reduce(
              (total, category) => total + Number(category.assets_count ?? 0),
              0
            )}
          </h2>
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4">
                    Loading categories...
                  </td>
                </tr>
              ) : fetchError ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-red-600">
                    {fetchError}
                  </td>
                </tr>
              ) : filteredCategories.map((category) => (
                <tr key={category.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-800">
                    {category.name}
                  </td>
                  <td className="px-6 py-4 text-slate-500">—</td>
                  <td className="px-6 py-4">
                    {category.assets_count} Assets
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {category.created_at
                      ? new Date(category.created_at).toLocaleDateString('id-ID')
                      : '—'}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleEditClick(category)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        title="Edit Category"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      <button
                        onClick={() => handleDeleteCategory(category)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        title="Delete Category"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Add Category
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Create a new asset category.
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

            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Category Name
                </label>
                <input
                  required
                  type="text"
                  value={newCategory.name}
                  onChange={(e) =>
                    setNewCategory({ name: e.target.value })
                  }
                  placeholder="e.g. Laptop"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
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
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isEditModalOpen && editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Edit Category
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update category information.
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

            <form onSubmit={handleUpdateCategory} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Category Name
                </label>

                <input
                  required
                  type="text"
                  value={editingCategory.name}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      name: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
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

export default Categories
