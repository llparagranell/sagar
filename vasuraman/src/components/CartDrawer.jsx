import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { formatINR } from '../lib/format.js'
import useLockBodyScroll from '../hooks/useLockBodyScroll.js'
import { useCartStore } from '../store/cartStore.js'
import Button from './Button.jsx'

function QtyButton({ onClick, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-xl ring-1 ring-black/10 transition hover:ring-black/20 active:scale-[0.98]"
    >
      {children}
    </button>
  )
}

export default function CartDrawer({ open, onClose }) {
  const itemsById = useCartStore((s) => s.itemsById)
  const items = useMemo(() => Object.values(itemsById), [itemsById])
  const remove = useCartStore((s) => s.remove)
  const setQty = useCartStore((s) => s.setQty)
  const clear = useCartStore((s) => s.clear)
  const subtotal = useCartStore((s) => s.getSubtotal())

  useLockBodyScroll(open)

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-white shadow-card"
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 24, opacity: 0 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Cart"
          >
            <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
              <div>
                <p className="text-xs tracking-[0.22em] uppercase text-black/50">
                  Your bag
                </p>
                <h2 className="mt-1 text-lg font-semibold">Cart</h2>
              </div>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-2xl ring-1 ring-black/10"
                onClick={onClose}
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="rounded-2xl bg-bone/60 p-6 ring-1 ring-black/10">
                  <p className="text-sm text-black/70">
                    Your cart is empty. Add something you love.
                  </p>
                  <Button
                    as={Link}
                    to="/shop"
                    className="mt-4 w-full"
                    onClick={onClose}
                  >
                    Explore products
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/10"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-20 w-16 rounded-xl object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">
                              {product.name}
                            </p>
                            <p className="mt-1 text-xs tracking-[0.2em] uppercase text-black/45">
                              {product.category}
                            </p>
                          </div>
                          <button
                            type="button"
                            className="text-xs font-medium text-black/50 hover:text-ink"
                            onClick={() => remove(product.id)}
                          >
                            Remove
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <QtyButton
                              label="Decrease quantity"
                              onClick={() => setQty(product.id, qty - 1)}
                            >
                              <Minus className="h-4 w-4" />
                            </QtyButton>
                            <span className="w-7 text-center text-sm font-medium">
                              {qty}
                            </span>
                            <QtyButton
                              label="Increase quantity"
                              onClick={() => setQty(product.id, qty + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </QtyButton>
                          </div>
                          <p className="text-sm font-semibold">
                            {formatINR(product.price * qty)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-black/5 p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm text-black/55">Subtotal</p>
                <p className="text-lg font-semibold">{formatINR(subtotal)}</p>
              </div>
              <p className="mt-1 text-xs text-black/45">
                Shipping and taxes calculated at checkout.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button
                  as={Link}
                  to="/cart"
                  variant="ghost"
                  onClick={onClose}
                >
                  View cart
                </Button>
                <Button onClick={() => alert('Checkout flow not implemented.')}>
                  Checkout
                </Button>
              </div>

              {items.length ? (
                <button
                  type="button"
                  onClick={clear}
                  className="mt-4 w-full text-xs font-medium text-black/50 underline-offset-4 hover:underline"
                >
                  Clear cart
                </button>
              ) : null}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
