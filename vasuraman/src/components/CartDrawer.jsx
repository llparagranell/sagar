import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatINR } from '../lib/format.js'
import useLockBodyScroll from '../hooks/useLockBodyScroll.js'
import { useAuthStore } from '../store/authStore.js'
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
  const navigate = useNavigate()

  const user = useAuthStore((s) => s.user)
  const itemsById = useCartStore((s) => s.itemsById)
  const items = useMemo(() => Object.values(itemsById), [itemsById])

  const remove = useCartStore((s) => s.remove)
  const setQty = useCartStore((s) => s.setQty)
  const clear = useCartStore((s) => s.clear)
  const subtotal = useCartStore((s) => s.getSubtotal())

  useLockBodyScroll(open)

  const handleCheckout = () => {
    if (!user) {
      navigate('/login')
      onClose?.()
      return
    }
    onClose?.()
    navigate('/checkout')
  }

  return (
    <AnimatePresence>
      {open && (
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
          >
            {/* HEADER */}
            <div className="flex items-center justify-between border-b px-6 py-5">
              <h2 className="text-lg font-semibold">Cart</h2>
              <button onClick={onClose}>
                <X />
              </button>
            </div>

            {/* ITEMS */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <p>Your cart is empty</p>
              ) : (
                items.map(({ product, qty }) => (
                  <div key={product.id} className="flex gap-4 mb-4">
                    <img src={product.image} className="h-20 w-16" />

                    <div className="flex-1">
                      <p>{product.name}</p>

                      <div className="flex justify-between items-center mt-2">
                        <div className="flex gap-2">
                          <QtyButton onClick={() => setQty(product.id, qty - 1)}>
                            <Minus />
                          </QtyButton>

                          <span>{qty}</span>

                          <QtyButton onClick={() => setQty(product.id, qty + 1)}>
                            <Plus />
                          </QtyButton>
                        </div>

                        <button onClick={() => remove(product.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* FOOTER */}
            <div className="p-6 border-t">
              <div className="flex justify-between">
                <p>Subtotal</p>
                <p>{formatINR(subtotal)}</p>
              </div>

              <Button onClick={handleCheckout}>
                Checkout
              </Button>

              {items.length > 0 && (
                <button onClick={clear}>Clear cart</button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}