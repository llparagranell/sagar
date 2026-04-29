import { useEffect } from 'react'
import { Package, ShoppingCart, Tags, DollarSign } from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useAdminStore } from '../../store/adminStore.js'
import { useCategoryStore } from '../../store/categoryStore.js'

export default function AdminDashboard() {
  const { products, orders, fetchCategories, fetchProducts, fetchAllOrders } = useAdminStore()
  const categories = useCategoryStore((s) => s.categories)

  useEffect(() => {
    fetchCategories()
    fetchProducts()
    fetchAllOrders()
  }, [])

  const totalRevenue = orders.reduce((sum, order) => sum + Number(order.total), 0)

  const revenueMap = new Map()
  orders.forEach(order => {
    const d = new Date(order.created_at)
    const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    const time = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
    
    if (!revenueMap.has(dateStr)) {
      revenueMap.set(dateStr, { date: dateStr, revenue: 0, time })
    }
    revenueMap.get(dateStr).revenue += Number(order.total)
  })

  const chartData = Array.from(revenueMap.values())
    .sort((a, b) => a.time - b.time)
    .map(item => ({ date: item.date, revenue: Number(item.revenue.toFixed(2)) }))

  const statCards = [
    { title: 'Total Categories', value: categories.length, icon: Tags, color: 'text-blue-500' },
    { title: 'Total Products', value: products.length, icon: Package, color: 'text-emerald-500' },
    { title: 'Total Orders', value: orders.length, icon: ShoppingCart, color: 'text-purple-500' },
    { title: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'text-amber-500' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Dashboard</h1>
        <p className="text-black/60 mt-2">Welcome to the Sagar shop owner dashboard.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((s) => (
          <div key={s.title} className="bg-white rounded-2xl p-6 ring-1 ring-black/5 shadow-soft">
             <div className="flex items-center justify-between">
               <p className="font-medium text-black/60">{s.title}</p>
               <s.icon className={`h-6 w-6 ${s.color}`} />
             </div>
             <p className="mt-4 text-4xl font-bold tracking-tight text-ink">{s.value}</p>
          </div>
        ))}
      </div>

      {orders.length > 0 && (
        <div className="bg-white rounded-2xl p-6 ring-1 ring-black/5 shadow-soft">
          <h2 className="text-xl font-bold tracking-tight text-ink mb-6">Revenue Overview</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#00000010" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#00000060', fontSize: 12 }} dy={10} />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#00000060', fontSize: 12 }} 
                  tickFormatter={(value) => `$${value}`}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => [`$${value}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
