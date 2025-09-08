import React from 'react'
import { format } from 'date-fns'
import { CheckCircle, Clock, AlertTriangle, MoreHorizontal } from 'lucide-react'

function PaymentListItem({ payment, onMarkAsPaid, onEdit, onDelete, variant = 'upcoming' }) {
  const getStatusIcon = () => {
    switch (payment.status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-accent" />
      case 'overdue':
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />
    }
  }

  const getStatusColor = () => {
    switch (payment.status) {
      case 'paid':
        return 'text-accent'
      case 'overdue':
        return 'text-red-500'
      default:
        return 'text-yellow-500'
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMM d, yyyy')
  }

  return (
    <div className={`payment-item ${payment.status} group`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 flex-1 min-w-0">
          <div className="flex-shrink-0">
            {getStatusIcon()}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-white truncate">
                {payment.payee}
              </h4>
              <span className="text-lg font-semibold text-white">
                {formatCurrency(payment.amount)}
              </span>
            </div>
            
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-gray-400">
                {payment.category}
              </span>
              <span className={`text-xs ${getStatusColor()}`}>
                Due: {formatDate(payment.due_date)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {payment.status === 'upcoming' && (
            <button
              onClick={() => onMarkAsPaid(payment.id)}
              className="text-xs bg-accent text-white px-2 py-1 rounded hover:opacity-90"
            >
              Mark Paid
            </button>
          )}
          
          <div className="relative">
            <button className="p-1 text-gray-400 hover:text-white">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentListItem