import React, { useMemo } from 'react'
import { useData } from '../contexts/DataContext'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'
import { TrendingUp, DollarSign, Calendar, CreditCard } from 'lucide-react'

const COLORS = ['#40E0D0', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']

function Analytics() {
  const { payments, subscriptions, loading } = useData()

  const analyticsData = useMemo(() => {
    // Category spending analysis
    const categorySpending = payments.reduce((acc, payment) => {
      acc[payment.category] = (acc[payment.category] || 0) + payment.amount
      return acc
    }, {})

    const categoryData = Object.entries(categorySpending).map(([category, amount]) => ({
      category,
      amount,
      percentage: (amount / Object.values(categorySpending).reduce((a, b) => a + b, 0) * 100).toFixed(1)
    }))

    // Monthly trend (simulated for demo)
    const monthlyData = [
      { month: 'Jan', amount: 2450 },
      { month: 'Feb', amount: 2680 },
      { month: 'Mar', amount: 2890 },
      { month: 'Apr', amount: 2650 },
      { month: 'May', amount: 2945 },
      { month: 'Jun', amount: 3120 },
    ]

    // Payment status distribution
    const statusData = [
      { 
        name: 'Upcoming', 
        value: payments.filter(p => p.status === 'upcoming').length,
        color: '#FFA500'
      },
      { 
        name: 'Paid', 
        value: payments.filter(p => p.status === 'paid').length,
        color: '#40E0D0'
      },
      { 
        name: 'Overdue', 
        value: payments.filter(p => p.status === 'overdue').length,
        color: '#FF6B6B'
      },
    ].filter(item => item.value > 0)

    const totalSpending = payments.reduce((sum, p) => sum + p.amount, 0)
    const avgPayment = totalSpending / payments.length || 0
    const monthlyRecurring = subscriptions.reduce((sum, s) => sum + s.amount, 0)

    return {
      categoryData,
      monthlyData,
      statusData,
      totalSpending,
      avgPayment,
      monthlyRecurring
    }
  }, [payments, subscriptions])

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
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-gray-400 mt-1">Insights into your payment patterns and spending</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="dashboard-card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Total Spending</p>
              <p className="text-xl font-semibold text-white">
                {formatCurrency(analyticsData.totalSpending)}
              </p>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Avg Payment</p>
              <p className="text-xl font-semibold text-white">
                {formatCurrency(analyticsData.avgPayment)}
              </p>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Monthly Recurring</p>
              <p className="text-xl font-semibold text-white">
                {formatCurrency(analyticsData.monthlyRecurring)}
              </p>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Total Payments</p>
              <p className="text-xl font-semibold text-white">{payments.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending by Category */}
        <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-white mb-6">Spending by Category</h3>
          {analyticsData.categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="category" 
                  stroke="#9CA3AF"
                  fontSize={12}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => [formatCurrency(value), 'Amount']}
                />
                <Bar dataKey="amount" fill="#40E0D0" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-400">
              No data available
            </div>
          )}
        </div>

        {/* Payment Status Distribution */}
        <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-white mb-6">Payment Status</h3>
          {analyticsData.statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.statusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {analyticsData.statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-400">
              No data available
            </div>
          )}
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="dashboard-card">
        <h3 className="text-lg font-semibold text-white mb-6">Spending Trend (Demo Data)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={analyticsData.monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
              formatter={(value) => [formatCurrency(value), 'Amount']}
            />
            <Line 
              type="monotone" 
              dataKey="amount" 
              stroke="#40E0D0" 
              strokeWidth={3}
              dot={{ fill: '#40E0D0', strokeWidth: 2, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-white mb-4">Key Insights</h3>
          <div className="space-y-3">
            <div className="p-3 bg-bg rounded-md">
              <p className="text-sm text-gray-300">
                Your highest spending category is <span className="text-accent font-medium">
                  {analyticsData.categoryData[0]?.category || 'N/A'}
                </span>
              </p>
            </div>
            <div className="p-3 bg-bg rounded-md">
              <p className="text-sm text-gray-300">
                You have <span className="text-accent font-medium">{payments.filter(p => p.is_recurring).length}</span> recurring payments
              </p>
            </div>
            <div className="p-3 bg-bg rounded-md">
              <p className="text-sm text-gray-300">
                Your average payment amount is <span className="text-accent font-medium">
                  {formatCurrency(analyticsData.avgPayment)}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-white mb-4">Recommendations</h3>
          <div className="space-y-3">
            <div className="p-3 bg-bg rounded-md border-l-4 border-accent">
              <p className="text-sm text-gray-300">
                Consider setting up autopay for recurring bills to avoid late fees
              </p>
            </div>
            <div className="p-3 bg-bg rounded-md border-l-4 border-blue-400">
              <p className="text-sm text-gray-300">
                Review your subscriptions monthly to identify unused services
              </p>
            </div>
            <div className="p-3 bg-bg rounded-md border-l-4 border-green-400">
              <p className="text-sm text-gray-300">
                Set up payment reminders 3-5 days before due dates
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics