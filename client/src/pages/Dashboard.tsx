import { useEffect, useState } from 'react'
import { Ticket, Users, Building2, DollarSign, TrendingUp, AlertCircle } from 'lucide-react'
import { trpc } from '../lib/trpc'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalTickets: 0,
    totalCustomers: 0,
    totalSuppliers: 0,
    totalRevenue: 0,
    pendingPayments: 0,
  })

  const dashboardStats = trpc.dashboard.stats.useQuery()

  useEffect(() => {
    if (dashboardStats.data) {
      setStats(dashboardStats.data)
    }
  }, [dashboardStats.data])

  const cards = [
    { name: 'Total Tickets', value: stats.totalTickets, icon: Ticket, color: 'bg-blue-500' },
    { name: 'Customers', value: stats.totalCustomers, icon: Users, color: 'bg-green-500' },
    { name: 'Suppliers', value: stats.totalSuppliers, icon: Building2, color: 'bg-purple-500' },
    { name: 'Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'bg-emerald-500' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.name}</p>
                <p className="text-2xl font-bold mt-1">{card.value}</p>
              </div>
              <div className={`${card.color} p-3 rounded-lg text-white`}>
                <card.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} />
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
              + New Ticket Sale
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition">
              + Add Customer
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition">
              + Record Payment
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertCircle size={20} />
            Notifications
          </h3>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              3 overdue payments from suppliers
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
              5 tickets pending confirmation
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Monthly report ready for export
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
