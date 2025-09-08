import React, { useState } from 'react'
import { X, Upload, FileText } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import { parseInvoice } from '../lib/openai'
import toast from 'react-hot-toast'

function AddPaymentModal({ isOpen, onClose }) {
  const { addPayment } = useData()
  const [loading, setLoading] = useState(false)
  const [parsing, setParsing] = useState(false)
  const [formData, setFormData] = useState({
    payee: '',
    amount: '',
    due_date: '',
    category: 'Other',
    is_recurring: false
  })

  const categories = [
    'Utilities',
    'Housing',
    'Credit',
    'Insurance',
    'Healthcare',
    'Transportation',
    'Entertainment',
    'Other'
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await addPayment({
        ...formData,
        amount: parseFloat(formData.amount)
      })

      if (error) {
        toast.error('Failed to add payment')
      } else {
        toast.success('Payment added successfully')
        onClose()
        setFormData({
          payee: '',
          amount: '',
          due_date: '',
          category: 'Other',
          is_recurring: false
        })
      }
    } catch (error) {
      toast.error('Failed to add payment')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setParsing(true)
    try {
      // In a real app, you'd extract text from the file first
      // For demo, we'll simulate parsing
      const demoText = `Invoice from ${file.name} - Amount: $125.50 - Due: ${new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}`
      
      const parsed = await parseInvoice(demoText)
      
      setFormData(prev => ({
        ...prev,
        ...parsed,
        amount: parsed.amount.toString()
      }))
      
      toast.success('Invoice parsed successfully!')
    } catch (error) {
      toast.error('Failed to parse invoice')
    } finally {
      setParsing(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-black bg-opacity-50" onClick={onClose} />

        <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-surface rounded-lg shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-white">Add New Payment</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* File Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Upload Invoice/Bill (Optional)
            </label>
            <div className="relative">
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
                disabled={parsing}
              />
              <label
                htmlFor="file-upload"
                className="flex items-center justify-center w-full p-4 border-2 border-dashed border-gray-600 rounded-md cursor-pointer hover:border-accent transition-colors"
              >
                {parsing ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent"></div>
                    <span className="text-sm text-gray-300">Parsing...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Upload className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-300">Click to upload or drag and drop</span>
                  </div>
                )}
              </label>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Payee *
                </label>
                <input
                  type="text"
                  required
                  value={formData.payee}
                  onChange={(e) => setFormData(prev => ({ ...prev, payee: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-md text-white focus:outline-none focus:border-accent"
                  placeholder="Electric Company"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Amount *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-md text-white focus:outline-none focus:border-accent"
                  placeholder="125.50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Due Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.due_date}
                  onChange={(e) => setFormData(prev => ({ ...prev, due_date: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-md text-white focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-md text-white focus:outline-none focus:border-accent"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="recurring"
                  checked={formData.is_recurring}
                  onChange={(e) => setFormData(prev => ({ ...prev, is_recurring: e.target.checked }))}
                  className="h-4 w-4 text-accent border-gray-600 rounded focus:ring-accent"
                />
                <label htmlFor="recurring" className="ml-2 text-sm text-gray-300">
                  Recurring payment
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Adding...' : 'Add Payment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddPaymentModal