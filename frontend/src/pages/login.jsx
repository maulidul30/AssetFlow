
import { Boxes, ShieldCheck, ArrowRight, LockKeyhole, Mail } from 'lucide-react'
import { useState } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await api.post('/login', {
        email,
        password,
      })

      console.log('LOGIN RESPONSE:', response.data)

      const { token, user } = response.data.data

      console.log('USER:', user)
      console.log('ROLE:', user.role)

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))

      if (user.role === 'admin') {
        console.log('Navigasi ke Dashboard Admin')
        navigate('/dashboard')
      } else {
        console.log('Navigasi ke Dashboard Staff')
        navigate('/staff/dashboard')
      }
    } catch (err) {
      console.error('LOGIN ERROR:', err)
      setError(
        err.response?.data?.message || 'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

        {/* Left Branding Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-blue-700 p-12 text-white lg:flex">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500 opacity-30" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blue-800 opacity-50" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <Boxes size={28} />
            </div>
            <span className="text-2xl font-bold tracking-tight">AssetFlow</span>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
              Asset Management System
            </p>

            <h1 className="text-4xl font-bold leading-tight">
              Manage your assets with confidence.
            </h1>

            <p className="mt-6 leading-7 text-blue-100">
              A centralized platform to manage company assets,
              monitor borrowings, and maintain operational transparency.
            </p>

            <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
              <ShieldCheck size={34} className="shrink-0 text-blue-200" />
              <div>
                <p className="font-semibold">Secure & Reliable</p>
                <p className="mt-1 text-sm text-blue-100">
                  Controlled access and activity tracking.
                </p>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-sm text-blue-200">
            © 2026 AssetFlow. All rights reserved.
          </p>
        </div>

        {/* Right Login Panel */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
          <div className="w-full max-w-md">

            <div className="mb-10 lg:hidden">
              <div className="mb-4 inline-flex rounded-xl bg-blue-600 p-3 text-white">
                <Boxes size={28} />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">AssetFlow</h1>
              <p className="text-sm text-slate-500">Asset Management System</p>
            </div>

            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold text-blue-600">
                WELCOME BACK
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Sign in to your account
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your credentials to access the AssetFlow dashboard.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    autoComplete="username"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Signing In...' : 'Sign In'}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="mt-10 text-center text-xs text-slate-400">
              Protected access · AssetFlow Management Platform
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
