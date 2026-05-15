import { useState } from 'react'
import { Search, Plus, Phone, Mail, Passport } from 'lucide-react'
import { trpc } from '../lib/trpc'

export default function Customers() {
  const [search, setSearch] = useState('')
  const customers = trpc.customer.list.useQuery()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Customers</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} />
          Add Customer
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search customers..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.data?.map((customer) => (
          <div key={customer.id} className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-lg mb-2">{customer.name}</h3>
            <div className="space-y-2 text-sm text-gray-600">
              {customer.phone && (
                <p className="flex items-center gap-2">
                  <Phone size={16} />
                  {customer.phone}
                </p>
              )}
              {customer.email && (
                <p className="flex items-center gap-2">
                  <Mail size={16} />
                  {customer.email}
                </p>
              )}
              {customer.passportNumber && (
                <p className="flex items-center gap-2">
                  <Passport size={16} />
                  {customer.passportNumber}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
