import { AnimatePresence, motion } from 'framer-motion'
import {
  Headphones,
  Heart,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useLockBodyScroll from '../hooks/useLockBodyScroll.js'
import { useAuthStore } from '../store/authStore.js'
import { useCartStore } from '../store/cartStore.js'
import { useWishlistStore } from '../store/wishlistStore.js'
import Button from './Button.jsx'

function RowLink({ to, icon: Icon, title, subtitle, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/10 transition hover:ring-black/20"
    >
      <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-2xl bg-bone/60 text-ink ring-1 ring-black/5">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink">{title}</span>
        {subtitle ? (
          <span className="mt-0.5 block text-sm text-black/60">{subtitle}</span>
        ) : null}
      </span>
    </Link>
  )
}

export default function AccountDrawer({ open, onClose }) {
  const navigate = useNavigate()
  const userEmail = useAuthStore((s) => s.userEmail)
  const userName = useAuthStore((s) => s.usersByEmail[s.userEmail]?.name)
  const logout = useAuthStore((s) => s.logout)
  const changePassword = useAuthStore((s) => s.changePassword)
  const clearCart = useCartStore((s) => s.clear)
  const clearWishlist = useWishlistStore((s) => s.clear)

  const [pwOpen, setPwOpen] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState('')

  useLockBodyScroll(open)

  const headerSubtitle = useMemo(() => {
    if (!userEmail) return 'Guest'
    return userName ? `Hi, ${userName}` : userEmail
  }, [userEmail, userName])

  function goto(path) {
    onClose?.()
    navigate(path)
  }

  function onPasswordSubmit(e) {
    e.preventDefault()
    setPwError('')
    setPwSuccess('')
    const res = changePassword(currentPassword, newPassword)
    if (!res.ok) {
      setPwError(res.error)
      return
    }
    setCurrentPassword('')
    setNewPassword('')
    setPwSuccess('Password updated.')
  }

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
            aria-label="Account"
          >
            <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
              <div className="min-w-0">
                <p className="text-xs tracking-[0.22em] uppercase text-black/50">
                  Account
                </p>
                <h2 className="mt-1 truncate text-lg font-semibold">
                  {headerSubtitle}
                </h2>
              </div>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-2xl ring-1 ring-black/10"
                onClick={onClose}
                aria-label="Close account panel"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {!userEmail ? (
                <div className="rounded-2xl bg-bone/60 p-6 ring-1 ring-black/10">
                  <p className="text-sm text-black/70">
                    Log in to see your orders, wishlist, and saved details.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <Button onClick={() => goto('/login')}>Log in</Button>
                    <Button variant="ghost" onClick={() => goto('/register')}>
                      Register
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <RowLink
                    to="/orders"
                    icon={Package}
                    title="Orders"
                    subtitle="Track packages & order history"
                    onClick={onClose}
                  />
                  <RowLink
                    to="/wishlist"
                    icon={Heart}
                    title="Wishlist"
                    subtitle="Saved items you love"
                    onClick={onClose}
                  />
                  <RowLink
                    to="/cart"
                    icon={ShoppingBag}
                    title="Cart"
                    subtitle="Review your bag"
                    onClick={onClose}
                  />
                  <RowLink
                    to="/help"
                    icon={Headphones}
                    title="Help"
                    subtitle="Support, shipping, returns"
                    onClick={onClose}
                  />

                  <div className="rounded-2xl bg-white ring-1 ring-black/10">
                    <button
                      type="button"
                      onClick={() => setPwOpen((v) => !v)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-4 text-left transition hover:bg-bone/50"
                      aria-expanded={pwOpen}
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-2xl bg-bone/60 text-ink ring-1 ring-black/5">
                          <Settings className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-ink">
                            Change password
                          </span>
                          <span className="mt-0.5 block text-sm text-black/60">
                            Update your account security
                          </span>
                        </span>
                      </span>
                      <span className="text-xs font-medium text-black/45">
                        {pwOpen ? 'Hide' : 'Edit'}
                      </span>
                    </button>

                    {pwOpen ? (
                      <form onSubmit={onPasswordSubmit} className="px-4 pb-4">
                        <div className="grid gap-3">
                          <input
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            type="password"
                            autoComplete="current-password"
                            placeholder="Current password"
                            className="h-11 w-full rounded-2xl bg-bone/60 px-4 text-sm outline-none ring-1 ring-black/10 focus:ring-black/20"
                          />
                          <input
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            type="password"
                            autoComplete="new-password"
                            placeholder="New password (min 6 chars)"
                            className="h-11 w-full rounded-2xl bg-bone/60 px-4 text-sm outline-none ring-1 ring-black/10 focus:ring-black/20"
                          />
                        </div>

                        {pwError ? (
                          <div className="mt-3 rounded-2xl bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
                            {pwError}
                          </div>
                        ) : null}
                        {pwSuccess ? (
                          <div className="mt-3 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-700 ring-1 ring-emerald-200">
                            {pwSuccess}
                          </div>
                        ) : null}

                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <Button type="submit">Save</Button>
                          <Button
                            type="button"
                            variant="ghost"
                            onClick={() => {
                              setPwOpen(false)
                              setPwError('')
                              setPwSuccess('')
                              setCurrentPassword('')
                              setNewPassword('')
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    ) : null}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-black/5 p-6">
              {userEmail ? (
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    clearCart()
                    clearWishlist()
                    onClose?.()
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium text-ink ring-1 ring-black/10 transition hover:bg-red-50 hover:text-red-600 hover:ring-red-200"
                >
                  <LogOut className="h-5 w-5" />
                  Log out
                </button>
              ) : (
                <p className="text-center text-xs text-black/45">
                  You’re browsing as a guest.
                </p>
              )}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
