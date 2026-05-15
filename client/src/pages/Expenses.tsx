import { useState } from 'react'
import { Search, Plus, Receipt, TrendingDown } from 'lucide-react'
import { trpc } from '../lib/trpc'

export default function Expenses() {
  const [search, setSearch] = useState('')
  const expenses = trpc.expense.list.useQuery()

  const totalExpenses = expenses.data?.reduce((sum, e) => sum + Number(e.amount), 0) || 0

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Expenses</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} />
          Add Expense
        </button>
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-red-100 p-3 rounded-lg">
            <TrendingDown size={24} className="text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Expenses</p>
            <p className="text-2xl font-bold">SAR {totalExpenses.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search expenses..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Category</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Description</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Method</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {expenses.data?.map((expense) => (
              <tr key={expense.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className="capitalize px-2 py-1 bg-gray-100 rounded text-sm">{expense.category}</span>
                </td>
                <td className="px-6 py-4 text-sm">{expense.description}</td>
                <td className="px-6 py-4 text-sm font-medium">{expense.currency} {expense.amount}</td>
                <td className="px-6 py-4 text-sm capitalize">{expense.paymentMethod}</td>
                <td className="px-6 py-4 text-sm">{new Date(expense.expenseDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
