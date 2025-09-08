import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { supabase, isDemoMode, mockPayments, mockSubscriptions } from '../lib/supabase'

const DataContext = createContext()

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export function DataProvider({ children }) {
  const { user } = useAuth()
  const [payments, setPayments] = useState([])
  const [subscriptions, setSubscriptions] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      loadData()
    } else {
      setPayments([])
      setSubscriptions([])
    }
  }, [user])

  const loadData = async () => {
    setLoading(true)
    try {
      if (isDemoMode) {
        setPayments(mockPayments.filter(p => p.user_id === user.id))
        setSubscriptions(mockSubscriptions.filter(s => s.user_id === user.id))
      } else {
        // Real Supabase queries
        const [paymentsResponse, subscriptionsResponse] = await Promise.all([
          supabase.from('payments').select('*').eq('user_id', user.id),
          supabase.from('subscriptions').select('*').eq('user_id', user.id)
        ])
        
        setPayments(paymentsResponse.data || [])
        setSubscriptions(subscriptionsResponse.data || [])
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const addPayment = async (paymentData) => {
    const newPayment = {
      ...paymentData,
      id: Date.now().toString(),
      user_id: user.id,
      status: 'upcoming'
    }

    if (isDemoMode) {
      setPayments(prev => [...prev, newPayment])
      return { data: newPayment, error: null }
    }

    const { data, error } = await supabase.from('payments').insert([newPayment]).select()
    if (!error) {
      setPayments(prev => [...prev, data[0]])
    }
    return { data: data?.[0], error }
  }

  const updatePayment = async (id, updates) => {
    if (isDemoMode) {
      setPayments(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
      return { error: null }
    }

    const { error } = await supabase.from('payments').update(updates).eq('id', id)
    if (!error) {
      setPayments(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
    }
    return { error }
  }

  const deletePayment = async (id) => {
    if (isDemoMode) {
      setPayments(prev => prev.filter(p => p.id !== id))
      return { error: null }
    }

    const { error } = await supabase.from('payments').delete().eq('id', id)
    if (!error) {
      setPayments(prev => prev.filter(p => p.id !== id))
    }
    return { error }
  }

  const addSubscription = async (subscriptionData) => {
    const newSubscription = {
      ...subscriptionData,
      id: Date.now().toString(),
      user_id: user.id
    }

    if (isDemoMode) {
      setSubscriptions(prev => [...prev, newSubscription])
      return { data: newSubscription, error: null }
    }

    const { data, error } = await supabase.from('subscriptions').insert([newSubscription]).select()
    if (!error) {
      setSubscriptions(prev => [...prev, data[0]])
    }
    return { data: data?.[0], error }
  }

  const value = {
    payments,
    subscriptions,
    loading,
    addPayment,
    updatePayment,
    deletePayment,
    addSubscription,
    refreshData: loadData
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}