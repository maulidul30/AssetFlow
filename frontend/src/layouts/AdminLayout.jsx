
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="p-8">
          <Outlet />
        </div>

      </main>
    </div>
  )
}

export default AdminLayout
