import React from 'react'

function DashboardCard({ title, value, change, icon: Icon, variant = 'default' }) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'withIcon':
        return 'dashboard-card flex items-start space-x-4'
      case 'compact':
        return 'dashboard-card p-4'
      default:
        return 'dashboard-card'
    }
  }

  const getChangeColor = () => {
    if (!change) return 'text-gray-400'
    return change.startsWith('+') ? 'text-red-400' : 'text-accent'
  }

  return (
    <div className={getVariantStyles()}>
      {Icon && (
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-accent" />
          </div>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-gray-300 truncate">{title}</h3>
        <p className="text-2xl font-semibold text-white mt-1">{value}</p>
        {change && (
          <p className={`text-sm mt-1 ${getChangeColor()}`}>
            {change}
          </p>
        )}
      </div>
    </div>
  )
}

export default DashboardCard