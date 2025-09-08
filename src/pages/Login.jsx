import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { LogIn, CreditCard } from 'lucide-react'
import toast from 'react-hot-toast'

function Login() {
  const { user, signIn } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  if (user) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await signIn(formData.email, formData.password)
      if (error) {
        toast.error(error.message)
      } else {
        toast.success('Welcome back!')
      }
    } catch (error) {
      toast.error('Failed to sign in')
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@paytrackr.com',
      password: 'demo123'
    })
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center">
              <CreditCard className="w-8 h-8 text-accent" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-white">
            Welcome to PayTrackr
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Effortlessly manage all your payments
          </p>
        </div>

        {/* Demo Banner */}
        <div className="bg-accent bg-opacity-10 border border-accent border-opacity-30 rounded-lg p-4">
          <h3 className="text-sm font-medium text-accent mb-2">Demo Mode</h3>
          <p className="text-xs text-gray-300 mb-3">
            Try PayTrackr with demo data. No signup required!
          </p>
          <button
            onClick={handleDemoLogin}
            className="text-xs bg-accent text-white px-3 py-1 rounded hover:opacity-90 transition-opacity"
          >
            Use Demo Account
          </button>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="mt-1 w-full px-3 py-2 bg-surface border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                className="mt-1 w-full px-3 py-2 bg-surface border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-accent hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:opacity-50 transition-opacity"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" />
                Sign in
              </>
            )}
          </button>

          <div className="text-center">
            <span className="text-sm text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-accent hover:underline">
                Sign up
              </Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login