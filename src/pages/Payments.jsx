import React, { useState, useMemo } from 'react'
import { useData } from '../contexts/DataContext'
import { Plus, Search, Filter, Calendar } from 'lucide-react'
import PaymentListItem from '../components/PaymentListItem'
import AddPaymentModal from '../components/AddPaymentModal'

function Payments() {
  const { payments, updatePayment, loading } = useData()
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const categories = useMemo(() => {
    const cats = [...new Set(payments.map(p => p.category))]
    return cats.sort()
  }, [payments])

  const filteredPayments = useMemo(() => {
    return payments.filter(payment => {
      const matchesSearch = payment.payee.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === 'all' || payment.status === statusFilter
      const matchesCategory = categoryFilter === 'all' || payment.category === categoryFilter
      
      return matchesSearch && matchesStatus && matchesCategory
    }).sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
  }, [payments, searchTerm, statusFilter, categoryFilter])

  const handleMarkAsPaid = async (paymentId) => {
    await updatePayment(paymentId, { 
      status: 'paid',
      paid_date: new Date().toISOString()
    })
  }

  const statusCounts = useMemo(() => {
    return {
      all: payments.length,
      upcoming: payments.filter(p => p.status === 'upcoming').length,
      overdue: payments.filter(p => p.status === 'overdue').length,
      paid: payments.filter(p => p.status === 'paid').length
    }
  }, [payments])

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
          <h1 className="text-2xl font-bold text-white">Payments</h1>
          <p className="text-gray-400 mt-1">Manage all your payments and bills</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary mt-4 sm:mt-0 flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Payment
        </button>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'All', count: statusCounts.all },
          { key: 'upcoming', label: 'Upcoming', count: statusCounts.upcoming },
          { key: 'overdue', label: 'Overdue', count: statusCounts.overdue },
          { key: 'paid', label: 'Paid', count: statusCounts.paid }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setStatusFilter(tab.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              statusFilter === tab.key
                ? 'bg-accent text-white'
                : 'bg-surface text-gray-300 hover:bg-gray-700'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="dashboard-card">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search payments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-bg border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-accent"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="sm:w-48">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-md text-white focus:outline-none focus:border-accent"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Payments List */}
      <div className="dashboard-card">
        <h2 className="text-lg font-semibold text-white mb-6">
          Payments ({filteredPayments.length})
        </h2>
        
        {filteredPayments.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-400 mb-2">
              {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all' 
                ? 'No payments match your filters' 
                : 'No payments found'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && categoryFilter === 'all' && (
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary mt-4"
              >
                Add Your First Payment
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPayments.map(payment => (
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

      <AddPaymentModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}

export default Payments