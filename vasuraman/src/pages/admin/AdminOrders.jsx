import { useEffect } from 'react'
import { useAdminStore } from '../../store/adminStore.js'
import { formatINR } from '../../lib/format.js'

export default function AdminOrders() {
  const { orders, fetchAllOrders } = useAdminStore()

  useEffect(() => {
    fetchAllOrders()
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Orders</h1>
        <p className="text-black/60 mt-2">View all customer orders natively across the platform.</p>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden ring-1 ring-black/5 shadow-soft">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y border-collapse divide-black/5">
             <thead className="bg-bone/30">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Order ID</th>
                  <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Date</th>
                  <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Customer</th>
                  <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Amount</th>
                  <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Status</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-black/5">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-black/[0.02]">
                     <td className="px-6 py-4 text-sm font-medium text-ink">#{o.id}</td>
                     <td className="px-6 py-4 text-sm text-black/60">{new Date(o.created_at).toLocaleDateString()}</td>
                     <td className="px-6 py-4">
                        <p className="text-sm font-medium text-ink">{o.user_name}</p>
                        <p className="text-xs text-black/45">{o.user_email}</p>
                     </td>
                     <td className="px-6 py-4 text-sm font-bold text-ink">{formatINR(o.total)}</td>
                     <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold uppercase tracking-wider">
                           {o.status}
                        </span>
                     </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr><td colSpan={5} className="px-6 py-12 text-center text-black/45">No orders found.</td></tr>
                )}
             </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
