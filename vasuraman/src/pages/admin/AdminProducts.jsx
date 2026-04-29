import { useState, useEffect } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import Button from '../../components/Button.jsx'
import { useAdminStore } from '../../store/adminStore.js'
import { formatINR } from '../../lib/format.js'

export default function AdminProducts() {
  const { products, categories, fetchProducts, fetchCategories, addProduct, deleteProduct } = useAdminStore()
  
  const [formData, setFormData] = useState({
    name: '', price: '', category: '', description: '', image: ''
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setError('')
    const res = await addProduct(formData)
    if (res.ok) {
      setFormData({ name: '', price: '', category: '', description: '', image: '' })
    } else {
      setError(res.error)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Products</h1>
        <p className="text-black/60 mt-2">Manage shop inventory.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-1">
          <div className="bg-white rounded-2xl p-6 ring-1 ring-black/5 shadow-soft sticky top-8">
            <h2 className="text-xl font-semibold mb-6">Add New Product</h2>
            <form onSubmit={handleCreate} className="space-y-4">
               <div>
                  <label className="block text-sm font-medium text-ink">Name</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-2 block w-full rounded-xl border-none bg-bone/30 px-4 py-3 text-sm ring-1 ring-black/10 focus:ring-accent" placeholder="Basic Tee" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-ink">Price (INR)</label>
                  <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="mt-2 block w-full rounded-xl border-none bg-bone/30 px-4 py-3 text-sm ring-1 ring-black/10 focus:ring-accent" placeholder="999" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-ink">Category</label>
                  <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="mt-2 block w-full rounded-xl border-none bg-bone/30 px-4 py-3 text-sm ring-1 ring-black/10 focus:ring-accent">
                    <option value="" disabled>Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-medium text-ink">Image URL</label>
                  <input required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="mt-2 block w-full rounded-xl border-none bg-bone/30 px-4 py-3 text-sm ring-1 ring-black/10 focus:ring-accent" placeholder="https://..." />
               </div>
               <div>
                  <label className="block text-sm font-medium text-ink">Description</label>
                  <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} className="mt-2 block w-full rounded-xl border-none bg-bone/30 px-4 py-3 text-sm ring-1 ring-black/10 focus:ring-accent" placeholder="A brief description..." />
               </div>
               
               {error && <p className="text-sm text-red-500 font-medium">{error}</p>}

               <Button type="submit" className="w-full flex items-center justify-center gap-2">
                  <Plus size={18} /> Create Product
               </Button>
            </form>
          </div>
        </div>
        <div className="xl:col-span-2">
           <div className="bg-white rounded-2xl overflow-hidden ring-1 ring-black/5 shadow-soft">
              <div className="overflow-x-auto">
                 <table className="min-w-full divide-y border-collapse divide-black/5">
                    <thead className="bg-bone/30">
                       <tr>
                         <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Product</th>
                         <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Price</th>
                         <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Category</th>
                         <th className="px-6 py-4 text-right font-semibold text-black/60 text-sm">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                       {products.map((p) => (
                         <tr key={p.id} className="hover:bg-black/[0.02]">
                            <td className="px-6 py-4">
                               <div className="flex items-center gap-3">
                                 <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg object-cover bg-bone" />
                                 <p className="text-sm font-medium text-ink line-clamp-1">{p.name}</p>
                               </div>
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-ink">{formatINR(p.price)}</td>
                            <td className="px-6 py-4 text-sm text-black/60">{p.category}</td>
                            <td className="px-6 py-4 text-sm text-right">
                              <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg transition">
                                 <Trash2 size={16} />
                              </button>
                            </td>
                         </tr>
                       ))}
                       {products.length === 0 && (
                         <tr><td colSpan={4} className="px-6 py-12 text-center text-black/45">No products found.</td></tr>
                       )}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
