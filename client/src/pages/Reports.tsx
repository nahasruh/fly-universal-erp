import { BarChart3, Download, FileText, Calendar } from 'lucide-react'

export default function Reports() {
  const reports = [
    { name: 'Sales Report', description: 'Monthly ticket sales summary', icon: BarChart3 },
    { name: 'Profit Analysis', description: 'Revenue vs expenses breakdown', icon: FileText },
    { name: 'Supplier Statement', description: 'Cross-match reconciliation', icon: Calendar },
    { name: 'Customer Ledger', description: 'Payment history by customer', icon: FileText },
    { name: 'Cash Box Report', description: 'Daily cash flow summary', icon: BarChart3 },
    { name: 'Audit Log', description: 'System changes tracking', icon: FileText },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Reports & Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => (
          <div key={report.name} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <report.icon size={24} className="text-blue-600" />
              </div>
              <button className="text-gray-400 hover:text-blue-600">
                <Download size={20} />
              </button>
            </div>
            <h3 className="font-semibold mb-1">{report.name}</h3>
            <p className="text-sm text-gray-500">{report.description}</p>
            <button className="mt-4 w-full py-2 border rounded-lg text-sm hover:bg-gray-50 transition">
              Generate Report
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
