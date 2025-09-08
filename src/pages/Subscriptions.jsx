import React, { useMemo } from 'react'
import { useData } from '../contexts/DataContext'
import { Repeat, DollarSign, Calendar, Plus } from 'lucide-react'
import { format, addMonths } from 'date-fns'

function Subscriptions() {
  const { subscriptions, loading } = useData()

  const subscriptionStats = useMemo(() => {
    const totalMonthly = subscriptions
      .filter(s => s.billing_cycle === 'monthly')
      .reduce((sum, s) => sum + s.amount, 0)
    
    const totalYearly = subscriptions
      .filter(s => s.billing_cycle === 'yearly')
      .reduce((sum, s) => sum + s.amount, 0)
    
    return {
      totalMonthly,
      totalYearly,
      totalAnnual: totalMonthly * 12 + totalYearly,
      count: subscriptions.length
    }
  }, [subscriptions])

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMM d, yyyy')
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
          <h1 className="text-2xl font-bold text-white">Subscriptions</h1>
          <p className="text-gray-400 mt-1">Track and manage your recurring subscriptions</p>
        </div>
        <button className="btn-primary mt-4 sm:mt-0 flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Add Subscription
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="dashboard-card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
              <Repeat className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Active Subscriptions</p>
              <p className="text-xl font-semibold text-white">{subscriptionStats.count}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Monthly Cost</p>
              <p className="text-xl font-semibold text-white">{formatCurrency(subscriptionStats.totalMonthly)}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Annual Cost</p>
              <p className="text-xl font-semibold text-white">{formatCurrency(subscriptionStats.totalAnnual)}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Avg. per Month</p>
              <p className="text-xl font-semibold text-white">
                {formatCurrency(subscriptionStats.count > 0 ? subscriptionStats.totalMonthly / subscriptionStats.count : 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subscriptions List */}
      <div className="dashboard-card">
        <h2 className="text-lg font-semibold text-white mb-6">All Subscriptions</h2>
        
        {subscriptions.length === 0 ? (
          <div className="text-center py-8">
            <Repeat className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-400 mb-2">No subscriptions found</p>
            <p className="text-sm text-gray-500 mb-4">
              Connect your bank account to automatically detect subscriptions
            </p>
            <button className="btn-primary">Connect Bank Account</button>
          </div>
        ) : (
          <div className="space-y-4">
            {subscriptions.map(subscription => (
              <div key={subscription.id} className="payment-item upcoming">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1 min-w-0">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                        <Repeat className="w-5 h-5 text-accent" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-white truncate">
                          {subscription.service_name}
                        </h4>
                        <span className="text-lg font-semibold text-white">
                          {formatCurrency(subscription.amount)}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-gray-400 capitalize">
                          {subscription.billing_cycle}
                        </span>
                        <span className="text-xs text-gray-400">
                          Next: {formatDate(subscription.next_billing_date)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button className="text-xs bg-gray-600 text-white px-2 py-1 rounded hover:bg-gray-500">
                      Edit
                    </button>
                    <button className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-500">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Subscription Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-white mb-4">Upcoming Renewals</h3>
          <div className="space-y-3">
            {subscriptions
              .sort((a, b) => new Date(a.next_billing_date) - new Date(b.next_billing_date))
              .slice(0, 3)
              .map(sub => (
                <div key={sub.id} className="flex items-center justify-between p-3 bg-bg rounded-md">
                  <div>
                    <p className="text-sm font-medium text-white">{sub.service_name}</p>
                    <p className="text-xs text-gray-400">{formatDate(sub.next_billing_date)}</p>
                  </div>
                  <span className="text-sm font-semibold text-white">
                    {formatCurrency(sub.amount)}
                  </span>
                </div>
              ))
            }
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-white mb-4">Cost Breakdown</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Monthly subscriptions</span>
              <span className="text-sm font-semibold text-white">
                {formatCurrency(subscriptionStats.totalMonthly)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Yearly subscriptions</span>
              <span className="text-sm font-semibold text-white">
                {formatCurrency(subscriptionStats.totalYearly)}
              </span>
            </div>
            <hr className="border-gray-600" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-white">Total annual cost</span>
              <span className="text-lg font-bold text-accent">
                {formatCurrency(subscriptionStats.totalAnnual)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Subscriptions