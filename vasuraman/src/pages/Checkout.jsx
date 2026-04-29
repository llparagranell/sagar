import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, ChevronLeft } from 'lucide-react'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import { useAuthStore } from '../store/authStore.js'
import { useCartStore } from '../store/cartStore.js'
import { useAddressStore } from '../store/addressStore.js'
import { formatINR } from '../lib/format.js'

export default function Checkout() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  
  const itemsById = useCartStore((s) => s.itemsById)
  const items = Object.values(itemsById)
  const subtotal = useCartStore((s) => s.getSubtotal())
  const checkout = useCartStore((s) => s.checkout)

  const { addresses, fetchAddresses, addAddress, deleteAddress, loading: addressLoading } = useAddressStore()

  useEffect(() => {
    fetchAddresses()
  }, [fetchAddresses])

  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')

  const [isAddingNew, setIsAddingNew] = useState(false)
  const [selectedAddressId, setSelectedAddressId] = useState(null)

  const [formData, setFormData] = useState({
    first_name: '', last_name: '', address: '', city: '', pincode: '', phone: ''
  })

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddressId) {
      setSelectedAddressId(addresses[0].id)
    }
  }, [addresses, selectedAddressId])

  const handleAddNew = async (e) => {
    e.preventDefault()
    const res = await addAddress(formData)
    if (res?.ok) {
        setIsAddingNew(false)
        setSelectedAddressId(res.data.id)
        setFormData({ first_name: '', last_name: '', address: '', city: '', pincode: '', phone: '' })
    }
  }

  const handleCheckout = async () => {
    setCheckoutError('')

    if (!user) {
        navigate('/login')
        return
    }

    if (!selectedAddressId && !isAddingNew) {
        setCheckoutError('Please select a shipping address.')
        return
    }

    setCheckoutLoading(true)
    const result = await checkout()
    setCheckoutLoading(false)

    if (!result.ok) {
        setCheckoutError(result.error)
        return
    }

    navigate('/orders')
  }

  if (items.length === 0) {
    return (
      <section className="pt-10">
        <Container>
          <div className="mt-8 rounded-[2rem] bg-bone/60 p-8 ring-1 ring-black/10">
            <p className="text-sm text-black/70">Your cart is empty.</p>
            <Button onClick={() => navigate('/shop')} className="mt-5">
              Back to shopping
            </Button>
          </div>
        </Container>
      </section>
    )
  }

  return (
    <section className="py-12 bg-white">
      <Container>
        <button
          onClick={() => navigate('/cart')}
          className="mb-6 flex items-center text-sm font-medium text-black/50 transition hover:text-ink"
        >
          <ChevronLeft className="mr-1 h-4 w-4" /> Return to Cart
        </button>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="rounded-[2rem] bg-bone/30 p-8 ring-1 ring-black/10 shadow-soft">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  Shipping Address
                </h1>
                {addresses.length > 0 && !isAddingNew && (
                  <Button variant="ghost" onClick={() => setIsAddingNew(true)}>
                    + Add New
                  </Button>
                )}
              </div>

              {addressLoading && <p className="text-sm text-black/50">Loading addresses...</p>}

              {!addressLoading && addresses.length > 0 && !isAddingNew && (
                <div className="space-y-4">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id} 
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`relative cursor-pointer rounded-[1.5rem] p-5 ring-1 transition-all ${
                        selectedAddressId === addr.id 
                          ? 'bg-white ring-2 ring-accent shadow-soft' 
                          : 'bg-transparent ring-black/10 hover:bg-white/50'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                           <p className="font-semibold text-ink">{addr.first_name} {addr.last_name}</p>
                           <p className="text-sm text-black/60 mt-1">{addr.address}</p>
                           <p className="text-sm text-black/60">{addr.city}, {addr.pincode}</p>
                           <p className="text-sm text-black/60 mt-2 font-medium">{addr.phone}</p>
                        </div>
                        {selectedAddressId === addr.id && (
                           <CheckCircle2 className="text-accent h-6 w-6" />
                        )}
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); deleteAddress(addr.id); }}
                        className="absolute right-5 bottom-5 text-sm text-red-500 hover:text-red-700 font-medium"
                      >
                         Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {(!addressLoading && (addresses.length === 0 || isAddingNew)) && (
                <form onSubmit={handleAddNew} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-ink">First Name</label>
                      <input
                        type="text" required
                        value={formData.first_name}
                        onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                        className="mt-2 block w-full rounded-xl border-none bg-white px-4 py-3 text-sm ring-1 ring-black/10 transition focus:ring-2 focus:ring-accent"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink">Last Name</label>
                      <input
                        type="text" required
                        value={formData.last_name}
                        onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                        className="mt-2 block w-full rounded-xl border-none bg-white px-4 py-3 text-sm ring-1 ring-black/10 transition focus:ring-2 focus:ring-accent"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink">Address</label>
                    <input
                      type="text" required
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      className="mt-2 block w-full rounded-xl border-none bg-white px-4 py-3 text-sm ring-1 ring-black/10 transition focus:ring-2 focus:ring-accent"
                      placeholder="123 Fashion Street, Apt 4B"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-ink">City</label>
                      <input
                        type="text" required
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                        className="mt-2 block w-full rounded-xl border-none bg-white px-4 py-3 text-sm ring-1 ring-black/10 transition focus:ring-2 focus:ring-accent"
                        placeholder="Mumbai"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink">PIN Code</label>
                      <input
                        type="text" required
                        value={formData.pincode}
                        onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                        className="mt-2 block w-full rounded-xl border-none bg-white px-4 py-3 text-sm ring-1 ring-black/10 transition focus:ring-2 focus:ring-accent"
                        placeholder="400001"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink">Phone Number</label>
                    <input
                      type="tel" required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="mt-2 block w-full rounded-xl border-none bg-white px-4 py-3 text-sm ring-1 ring-black/10 transition focus:ring-2 focus:ring-accent"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  
                  <div className="flex gap-4 pt-4">
                     <Button type="submit" disabled={addressLoading}>Save Address</Button>
                     {addresses.length > 0 && (
                        <Button variant="ghost" type="button" onClick={() => setIsAddingNew(false)}>Cancel</Button>
                     )}
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-4">
            <div className="rounded-[2rem] bg-bone/60 p-6 ring-1 ring-black/10 lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
                Order Summary
              </p>
              
              <div className="mt-6 flex flex-col gap-4 max-h-[40vh] overflow-y-auto pr-2">
                {items.map(({ product, qty }) => (
                  <div key={product.id} className="flex items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
                      <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-[10px] font-bold text-white backdrop-blur-sm">
                        {qty}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{product.name}</p>
                      <p className="text-xs text-black/45">{formatINR(product.price)}</p>
                    </div>
                    <p className="text-sm font-medium text-ink">{formatINR(product.price * qty)}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-black/5">
                <div className="flex items-center justify-between text-sm text-black/60">
                  <p>Subtotal</p>
                  <p>{formatINR(subtotal)}</p>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-black/60">
                  <p>Shipping</p>
                  <p>Free</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-base font-semibold text-ink">Total</p>
                  <p className="text-xl font-bold tracking-tight text-ink">{formatINR(subtotal)}</p>
                </div>
              </div>

              {checkoutError && (
                <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200">
                  {checkoutError}
                </div>
              )}

              <Button
                onClick={handleCheckout}
                className="mt-6 w-full py-4 text-base shadow-lg shadow-accent/20"
                disabled={checkoutLoading || isAddingNew || addressLoading || (!selectedAddressId && addresses.length === 0)}
              >
                {checkoutLoading ? 'Processing Order...' : 'Place Order Now'}
                {!checkoutLoading && <CheckCircle2 className="ml-2 h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
