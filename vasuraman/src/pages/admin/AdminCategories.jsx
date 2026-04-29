import { useState, useEffect } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import Button from '../../components/Button.jsx'
import { useAdminStore } from '../../store/adminStore.js'
import { useCategoryStore } from '../../store/categoryStore.js'

export default function AdminCategories() {
  const { fetchCategories, addCategory, deleteCategory } = useAdminStore()
  const categories = useCategoryStore((s) => s.categories)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setError('')
    const res = await addCategory({ name, description })
    if (res.ok) {
      setName('')
      setDescription('')
    } else {
      setError(res.error)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Categories</h1>
        <p className="text-black/60 mt-2">Manage your product groupings and tags.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 ring-1 ring-black/5 shadow-soft sticky top-8">
            <h2 className="text-xl font-semibold mb-6">Add New Category</h2>
            <form onSubmit={handleCreate} className="space-y-4">
               <div>
                  <label className="block text-sm font-medium text-ink">Name (Unique)</label>
                  <input required value={name} onChange={e => setName(e.target.value)} className="mt-2 block w-full rounded-xl border-none bg-bone/30 px-4 py-3 text-sm ring-1 ring-black/10 focus:ring-accent" placeholder="e.g oversized" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-ink">Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="mt-2 block w-full rounded-xl border-none bg-bone/30 px-4 py-3 text-sm ring-1 ring-black/10 focus:ring-accent" placeholder="A brief description..." />
               </div>
               
               {error && <p className="text-sm text-red-500 font-medium">{error}</p>}

               <Button type="submit" className="w-full flex items-center justify-center gap-2">
                  <Plus size={18} /> Create Category
               </Button>
            </form>
          </div>
        </div>
        <div className="lg:col-span-2">
           <div className="bg-white rounded-2xl overflow-hidden ring-1 ring-black/5 shadow-soft">
              <table className="min-w-full divide-y border-collapse divide-black/5">
                 <thead className="bg-bone/30">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">ID</th>
                      <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Name</th>
                      <th className="px-6 py-4 text-left font-semibold text-black/60 text-sm">Description</th>
                      <th className="px-6 py-4 text-right font-semibold text-black/60 text-sm">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-black/5">
                    {categories.map((cat) => (
                      <tr key={cat.id} className="hover:bg-black/[0.02]">
                         <td className="px-6 py-4 text-sm text-black/45">{cat.id}</td>
                         <td className="px-6 py-4 text-sm font-medium text-ink">{cat.name}</td>
                         <td className="px-6 py-4 text-sm text-black/60 truncate max-w-[200px]">{cat.description}</td>
                         <td className="px-6 py-4 text-sm text-right">
                           <button onClick={() => deleteCategory(cat.id)} className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg transition">
                              <Trash2 size={16} />
                           </button>
                         </td>
                      </tr>
                    ))}
                    {categories.length === 0 && (
                      <tr><td colSpan={4} className="px-6 py-12 text-center text-black/45">No categories found.</td></tr>
                    )}
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    </div>
  )
}
