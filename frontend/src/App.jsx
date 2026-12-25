
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'
import AdminLayout from './layouts/AdminLayout'

import Dashboard from './pages/admin/Dashboard'
import Assets from './pages/admin/Assets'
import Categories from './pages/admin/Categories'
import Borrowings from './pages/admin/Borrowings'
import AuditLogs from './pages/admin/AuditLogs'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/borrowings" element={<Borrowings />} />
          <Route path="/audit-logs" element={<AuditLogs />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
