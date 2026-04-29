import { Minus, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import { formatINR } from '../lib/format.js'
import { useAuthStore } from '../store/authStore.js'
import { useCartStore } from '../store/cartStore.js'

export default function Cart() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const itemsById = useCartStore((s) => s.itemsById)
  const items = useMemo(() => Object.values(itemsById), [itemsById])
  const remove = useCartStore((s) => s.remove)
  const setQty = useCartStore((s) => s.setQty)
  const subtotal = useCartStore((s) => s.getSubtotal())
  const handleCheckout = () => {
    if (!user) {
      navigate('/login')
      return
    }
    navigate('/checkout')
  }

  return (
    <section className="pt-10">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
              Cart
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Your bag
            </h1>
          </div>

          {items.length === 0 ? (
            <div className="mt-8 rounded-[2rem] bg-bone/60 p-8 ring-1 ring-black/10">
              <p className="text-sm text-black/70">
                Your cart is empty. Start with our best sellers.
              </p>
              <Button as={Link} to="/shop" className="mt-5">
                Explore products
              </Button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-3 lg:items-start">
              <div className="space-y-4 lg:col-span-2">
                {items.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex flex-col gap-4 rounded-[2rem] bg-white p-5 ring-1 ring-black/10 shadow-soft sm:flex-row sm:items-center"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-28 w-full rounded-2xl object-cover sm:h-24 sm:w-24"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs tracking-[0.2em] uppercase text-black/45">
                        {product.category}
                      </p>
                      <p className="mt-3 text-sm font-semibold">
                        {formatINR(product.price)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <div className="flex items-center gap-2 rounded-2xl bg-white px-2 py-2 ring-1 ring-black/10">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty - 1)}
                          className="grid h-9 w-9 place-items-center rounded-xl hover:bg-bone/70"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty + 1)}
                          className="grid h-9 w-9 place-items-center rounded-xl hover:bg-bone/70"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(product.id)}
                        className="grid h-10 w-10 place-items-center rounded-2xl ring-1 ring-black/10 transition hover:ring-black/20"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-[2rem] bg-bone/60 p-6 ring-1 ring-black/10 lg:sticky lg:top-24">
                <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
                  Summary
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-black/60">Subtotal</p>
                  <p className="text-lg font-semibold">{formatINR(subtotal)}</p>
                </div>
                <p className="mt-2 text-xs text-black/45">
                  Shipping and taxes calculated at checkout.
                </p>
                <Button
                  className="mt-5 w-full"
                  onClick={handleCheckout}
                >
                  Checkout
                </Button>
                <Button as={Link} to="/shop" variant="ghost" className="mt-3 w-full">
                  Continue shopping
                </Button>
              </div>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
