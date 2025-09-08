import React, { useMemo } from 'react'
import { useData } from '../contexts/DataContext'
import { 
  CreditCard, 
  DollarSign, 
  AlertTriangle, 
  TrendingUp,
  Plus,
  Calendar
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import PaymentListItem from '../components/PaymentListItem'
import AddPaymentModal from '../components/AddPaymentModal'
import { useState } from 'react'
import { format, isAfter, isBefore, addDays } from 'date-fns'

function Dashboard() {
  const { payments, updatePayment, loading } = useData()
  const [showAddModal, setShowAddModal] = useState(false)

  const dashboardStats = useMemo(() => {
    const now = new Date()
    const nextWeek = addDays(now, 7)
    
    const upcomingPayments = payments.filter(p => 
      p.status === 'upcoming' && 
      isBefore(new Date(p.due_date), nextWeek)
    )
    
    const overduePayments = payments.filter(p => p.status === 'overdue')
    
    const totalUpcoming = upcomingPayments.reduce((sum, p) => sum + p.amount, 0)
    const totalOverdue = overduePayments.reduce((sum, p) => sum + p.amount, 0)
    
    const monthlyRecurring = payments
      .filter(p => p.is_recurring)
      .reduce((sum, p) => sum + p.amount, 0)

    return {
      upcomingCount: upcomingPayments.length,
      totalUpcoming,
      overdueCount: overduePayments.length,
      totalOverdue,
      monthlyRecurring
    }
  }, [payments])

  const recentPayments = useMemo(() => {
    return payments
      .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
      .slice(0, 5)
  }, [payments])

  const handleMarkAsPaid = async (paymentId) => {
    await updatePayment(paymentId, { 
      status: 'paid',
      paid_date: new Date().toISOString()
    })
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-1">Welcome back! Here's your payment overview.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary mt-4 sm:mt-0 flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Payment
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Upcoming This Week"
          value={`${dashboardStats.upcomingCount} payments`}
          change={formatCurrency(dashboardStats.totalUpcoming)}
          icon={Calendar}
          variant="withIcon"
        />
        
        <DashboardCard
          title="Overdue"
          value={`${dashboardStats.overdueCount} payments`}
          change={formatCurrency(dashboardStats.totalOverdue)}
          icon={AlertTriangle}
          variant="withIcon"
        />
        
        <DashboardCard
          title="Monthly Recurring"
          value={formatCurrency(dashboardStats.monthlyRecurring)}
          change="From subscriptions"
          icon={TrendingUp}
          variant="withIcon"
        />
        
        <DashboardCard
          title="Total Active"
          value={`${payments.length} payments`}
          change="All tracked payments"
          icon={CreditCard}
          variant="withIcon"
        />
      </div>

      {/* Recent Payments */}
      <div className="dashboard-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">Recent Payments</h2>
          <span className="text-sm text-gray-400">Next 5 due dates</span>
        </div>
        
        {recentPayments.length === 0 ? (
          <div className="text-center py-8">
            <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-400">No payments found</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary mt-4"
            >
              Add Your First Payment
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {recentPayments.map(payment => (
              <PaymentListItem
                key={payment.id}
                payment={payment}
                onMarkAsPaid={handleMarkAsPaid}
                variant={payment.status}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="dashboard-card text-center">
          <Calendar className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="text-sm font-medium text-white mb-2">Schedule Payment</h3>
          <p className="text-xs text-gray-400 mb-4">Set up autopay for recurring bills</p>
          <button className="btn-secondary text-xs">Coming Soon</button>
        </div>
        
        <div className="dashboard-card text-center">
          <DollarSign className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="text-sm font-medium text-white mb-2">Cash Flow Forecast</h3>
          <p className="text-xs text-gray-400 mb-4">Predict your upcoming expenses</p>
          <button className="btn-secondary text-xs">View Forecast</button>
        </div>
        
        <div className="dashboard-card text-center">
          <TrendingUp className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="text-sm font-medium text-white mb-2">Spending Analytics</h3>
          <p className="text-xs text-gray-400 mb-4">Analyze your payment patterns</p>
          <button className="btn-secondary text-xs">View Analytics</button>
        </div>
      </div>

      <AddPaymentModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}

export default Dashboard