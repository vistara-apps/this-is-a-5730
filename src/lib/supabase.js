import { createClient } from '@supabase/supabase-js'

// Demo credentials - replace with your actual Supabase project details
const supabaseUrl = 'https://your-project.supabase.co'
const supabaseKey = 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseKey)

// Demo mode for development
export const isDemoMode = true

// Mock data for demo
export const mockUsers = [
  {
    id: '1',
    email: 'demo@paytrackr.com',
    password: 'demo123',
    created_at: new Date().toISOString()
  }
]

export const mockPayments = [
  {
    id: '1',
    user_id: '1',
    payee: 'Electric Company',
    amount: 125.50,
    due_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'upcoming',
    category: 'Utilities',
    is_recurring: true
  },
  {
    id: '2',
    user_id: '1',
    payee: 'Internet Provider',
    amount: 79.99,
    due_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'upcoming',
    category: 'Utilities',
    is_recurring: true
  },
  {
    id: '3',
    user_id: '1',
    payee: 'Credit Card',
    amount: 450.00,
    due_date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'overdue',
    category: 'Credit',
    is_recurring: true
  },
  {
    id: '4',
    user_id: '1',
    payee: 'Rent',
    amount: 1200.00,
    due_date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'upcoming',
    category: 'Housing',
    is_recurring: true
  }
]

export const mockSubscriptions = [
  {
    id: '1',
    user_id: '1',
    service_name: 'Netflix',
    amount: 15.99,
    billing_cycle: 'monthly',
    start_date: '2024-01-01',
    next_billing_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    user_id: '1',
    service_name: 'Spotify',
    amount: 9.99,
    billing_cycle: 'monthly',
    start_date: '2024-01-15',
    next_billing_date: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    user_id: '1',
    service_name: 'Adobe Creative Cloud',
    amount: 52.99,
    billing_cycle: 'monthly',
    start_date: '2024-02-01',
    next_billing_date: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString()
  }
]