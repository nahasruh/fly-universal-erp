import { useState } from 'react'
import { Search, Plus, Wallet, CreditCard, TrendingUp } from 'lucide-react'
import { trpc } from '../lib/trpc'

export default function Suppliers() {
  const [search, setSearch] = useState('')
  const suppliers = trpc.supplier.list.useQuery()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Suppliers</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} />
          Add Supplier
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search suppliers..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {suppliers.data?.map((supplier) => (
          <div key={supplier.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">{supplier.name}</h3>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">{supplier.code}</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 flex items-center gap-2">
                  <Wallet size={16} />
                  Wallet
                </span>
                <span className="font-medium">{supplier.currency} {supplier.walletBalance}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 flex items-center gap-2">
                  <CreditCard size={16} />
                  Credit Used
                </span>
                <span className="font-medium">{supplier.currency} {supplier.creditUsed}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 flex items-center gap-2">
                  <TrendingUp size={16} />
                  Limit
                </span>
                <span className="font-medium">{supplier.currency} {supplier.creditLimit}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
