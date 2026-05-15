import { useState } from 'react'
import { Search, Plus, Filter } from 'lucide-react'
import { trpc } from '../lib/trpc'

export default function Tickets() {
  const [searchPnr, setSearchPnr] = useState('')
  const tickets = trpc.ticket.list.useQuery()
  const pnrSearch = trpc.ticket.byPnr.useQuery({ pnr: searchPnr }, { enabled: searchPnr.length > 0 })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Ticket Sales</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} />
          New Ticket
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-lg shadow p-4 mb-6 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by PNR or Ticket Number..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchPnr}
            onChange={(e) => setSearchPnr(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
          <Filter size={20} />
          Filter
        </button>
      </div>

      {/* Tickets Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Ticket #</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">PNR</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Passenger</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Route</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {tickets.data?.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm">{ticket.ticketNumber}</td>
                <td className="px-6 py-4 text-sm font-medium text-blue-600">{ticket.pnr}</td>
                <td className="px-6 py-4 text-sm">{ticket.passengerName}</td>
                <td className="px-6 py-4 text-sm">{ticket.fromAirport} → {ticket.toAirport}</td>
                <td className="px-6 py-4 text-sm">{ticket.currency} {ticket.totalAmount}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    ticket.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    ticket.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    ticket.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {ticket.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
