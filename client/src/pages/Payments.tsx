import { useState } from 'react'
import { Search, Plus, ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import { trpc } from '../lib/trpc'

export default function Payments() {
  const [filter, setFilter] = useState<'all' | 'incoming' | 'outgoing'>('all')
  const payments = trpc.payment.list.useQuery()

  const filteredPayments = payments.data?.filter(p => 
    filter === 'all' || p.type === filter
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Payments & Receipts</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} />
          Record Payment
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow p-2 mb-6 flex gap-2">
        {(['all', 'incoming', 'outgoing'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg capitalize transition ${
              filter === f 
                ? 'bg-blue-50 text-blue-600 font-medium' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Type</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Reference</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Method</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredPayments?.map((payment) => (
              <tr key={payment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className={`flex items-center gap-2 ${
                    payment.type === 'incoming' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {payment.type === 'incoming' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                    {payment.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">{payment.referenceType} #{payment.referenceId}</td>
                <td className="px-6 py-4 text-sm font-medium">{payment.currency} {payment.amount}</td>
                <td className="px-6 py-4 text-sm capitalize">{payment.paymentMethod}</td>
                <td className="px-6 py-4 text-sm">{new Date(payment.paymentDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
