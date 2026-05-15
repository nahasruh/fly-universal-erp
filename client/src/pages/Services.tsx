import { useState } from 'react'
import { Search, Plus, Plane, Shield, Hotel, MapPin, Car } from 'lucide-react'
import { trpc } from '../lib/trpc'

const serviceIcons = {
  visa: Plane,
  insurance: Shield,
  hotel: Hotel,
  tour: MapPin,
  transfer: Car,
}

export default function Services() {
  const [search, setSearch] = useState('')
  const services = trpc.service.list.useQuery()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Services</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} />
          New Service
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search services..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.data?.map((service) => {
          const Icon = serviceIcons[service.type as keyof typeof serviceIcons] || Plane
          return (
            <div key={service.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Icon size={20} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold capitalize">{service.type}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    service.status === 'completed' ? 'bg-green-100 text-green-800' :
                    service.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                    service.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {service.status}
                  </span>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-gray-600">Provider: {service.provider}</p>
                <p className="text-gray-600">Destination: {service.destination}</p>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-gray-500">Cost: {service.currency} {service.cost}</span>
                  <span className="font-medium text-green-600">Profit: {service.currency} {service.profit}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
