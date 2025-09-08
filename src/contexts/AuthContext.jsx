import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase, isDemoMode, mockUsers } from '../lib/supabase'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isDemoMode) {
      // Check for demo user in localStorage
      const demoUser = localStorage.getItem('demoUser')
      if (demoUser) {
        setUser(JSON.parse(demoUser))
      }
      setLoading(false)
      return
    }

    // Real Supabase auth
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email, password) => {
    if (isDemoMode) {
      const mockUser = mockUsers.find(u => u.email === email && password === 'demo123')
      if (mockUser) {
        const userSession = { ...mockUser, id: mockUser.id }
        setUser(userSession)
        localStorage.setItem('demoUser', JSON.stringify(userSession))
        return { user: userSession, error: null }
      }
      return { user: null, error: { message: 'Invalid credentials. Use demo@paytrackr.com / demo123' } }
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    return { user: data.user, error }
  }

  const signUp = async (email, password) => {
    if (isDemoMode) {
      const newUser = {
        id: Date.now().toString(),
        email,
        created_at: new Date().toISOString()
      }
      mockUsers.push({ ...newUser, password })
      setUser(newUser)
      localStorage.setItem('demoUser', JSON.stringify(newUser))
      return { user: newUser, error: null }
    }

    const { data, error } = await supabase.auth.signUp({ email, password })
    return { user: data.user, error }
  }

  const signOut = async () => {
    if (isDemoMode) {
      setUser(null)
      localStorage.removeItem('demoUser')
      return { error: null }
    }

    const { error } = await supabase.auth.signOut()
    return { error }
  }

  const value = {
    user,
    signIn,
    signUp,
    signOut,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}