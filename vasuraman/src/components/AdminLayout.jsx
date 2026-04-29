import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, Tags, Package, ShoppingCart, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { useEffect } from 'react'

export default function AdminLayout() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login')
    }
  }, [user, navigate])

  if (!user || user.role !== 'admin') return null;

  const links = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Categories', path: '/admin/categories', icon: Tags },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
  ]

  return (
    <div className="flex h-screen bg-bone/30 text-ink">
      <aside className="w-64 flex flex-col bg-white border-r border-black/5 shadow-soft">
        <div className="p-6 pb-8">
          <Link to="/" className="text-xl font-bold tracking-tight">Sagar Admin</Link>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {links.map(l => (
            <Link key={l.name} to={l.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${location.pathname === l.path ? 'bg-accent shadow-md text-white' : 'text-black/60 hover:bg-black/5 hover:text-ink'}`}>
               <l.icon size={20} />
               <span className="font-medium">{l.name}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-black/5">
           <button onClick={() => { logout(); navigate('/') }} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-red-500 hover:bg-red-50 transition font-medium">
             <LogOut size={20} /> Sign Out
           </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-8 lg:p-12">
           <Outlet />
        </div>
      </main>
    </div>
  )
}
