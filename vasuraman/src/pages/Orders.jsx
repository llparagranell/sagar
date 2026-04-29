import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import { formatINR } from '../lib/format.js'
import { useAuthStore } from '../store/authStore.js'
import api from '../lib/api.js'

export default function Orders() {
  const user = useAuthStore((s) => s.user)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadOrders = async () => {
      if (!user) return
      setLoading(true)
      setError('')

      try {
        const response = await api.get('/orders')
        setOrders(response.data)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load orders')
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [user])

  return (
    <Container className="py-12">
      <Reveal>
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/10 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-black/45">
            Orders
          </p>
          <h1 className="mt-2 text-2xl font-semibold">Order history</h1>
          <p className="mt-2 text-sm text-black/60">
            {user
              ? 'Review your recent purchases and order details.'
              : 'Sign in to view your order history.'}
          </p>

          {!user ? (
            <div className="mt-6 rounded-2xl bg-bone/60 p-6 ring-1 ring-black/10">
              <p className="text-sm text-black/70">
                You need to be logged in to see your orders.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button as={Link} to="/login">
                  Log in
                </Button>
                <Button as={Link} to="/shop" variant="ghost">
                  Shop now
                </Button>
              </div>
            </div>
          ) : loading ? (
            <div className="mt-6 rounded-2xl bg-bone/60 p-6 ring-1 ring-black/10 text-sm text-black/70">
              Loading your orders...
            </div>
          ) : error ? (
            <div className="mt-6 rounded-2xl bg-red-50 p-6 ring-1 ring-red-200 text-sm text-red-700">
              {error}
            </div>
          ) : orders.length === 0 ? (
            <div className="mt-6 rounded-2xl bg-bone/60 p-6 ring-1 ring-black/10">
              <p className="text-sm text-black/70">
                No orders yet. Add items to your cart and checkout to create one.
              </p>
              <Button as={Link} to="/shop" className="mt-4">
                Browse products
              </Button>
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="rounded-3xl bg-bone/70 p-6 ring-1 ring-black/10">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-black/60">Order #{order.id}</p>
                      <p className="mt-1 text-lg font-semibold">{formatINR(order.total)}</p>
                    </div>
                    <p className="text-sm uppercase tracking-[0.24em] text-black/45">{order.status}</p>
                  </div>
                  <div className="mt-4 space-y-3">
                    {order.items.map((item) => (
                      <div key={`${order.id}-${item.productId}`} className="grid grid-cols-[auto_1fr_auto] gap-3 items-center">
                        <img src={item.image} alt={item.name} className="h-16 w-16 rounded-2xl object-cover" loading="lazy" />
                        <div>
                          <p className="text-sm font-semibold">{item.name}</p>
                          <p className="text-xs uppercase tracking-[0.2em] text-black/45">{item.category}</p>
                        </div>
                        <p className="text-sm font-semibold">{formatINR(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Reveal>
    </Container>
  )
}

