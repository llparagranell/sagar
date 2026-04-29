import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import useLockBodyScroll from '../hooks/useLockBodyScroll.js'
import { useCategoryStore } from '../store/categoryStore.js'
import { useAccountDrawerStore } from '../store/accountDrawerStore.js'
import { useCartStore } from '../store/cartStore.js'
import { useWishlistStore } from '../store/wishlistStore.js'
import { useAuthStore } from '../store/authStore.js'
import AccountDrawer from './AccountDrawer.jsx'
import Button from './Button.jsx'
import CartDrawer from './CartDrawer.jsx'
import Container from './Container.jsx'
import Logo from './Logo.jsx'

const links = [
  { to: '/shop', label: 'All Products' },
  { to: '/shop?tab=trending', label: 'Trending' },
  { to: '/shop?tab=best', label: 'Best Sellers' },
]

function NavItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `text-sm transition ${
          isActive ? 'text-ink' : 'text-black/60 hover:text-ink'
        }`
      }
    >
      {label}
    </NavLink>
  )
}

function CategoriesDropdown({ onNavigate }) {
  const categories = useCategoryStore(s => s.categories)
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    function onDown(e) {
      if (!ref.current) return
      if (!ref.current.contains(e.target)) setOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [open])

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 text-sm text-black/60 transition hover:text-ink"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Categories
        <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute left-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl bg-white p-2 shadow-card ring-1 ring-black/10"
            role="menu"
          >
            <Link
              to="/categories"
              onClick={() => {
                setOpen(false)
                onNavigate?.()
              }}
              className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium text-ink hover:bg-bone/60"
              role="menuitem"
            >
              View all categories
              <span className="text-xs text-black/45">{categories.length}</span>
            </Link>
            <div className="my-2 h-px bg-black/5" />
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/shop?category=${encodeURIComponent(c.name)}`}
                onClick={() => {
                  setOpen(false)
                  onNavigate?.()
                }}
                className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm text-black/70 hover:bg-bone/60 hover:text-ink"
                role="menuitem"
              >
                <span>{c.name}</span>
                <span className="text-[11px] tracking-[0.2em] uppercase text-black/35">
                  Shop
                </span>
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default function Navbar() {
  const categories = useCategoryStore(s => s.categories)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false)
  const navigate = useNavigate()
  const openCart = useCartStore((s) => s.openCart)
  const cartCount = useCartStore((s) => s.getCount())
  const cartOpen = useCartStore((s) => s.open)
  const closeCart = useCartStore((s) => s.closeCart)
  const wishlistCount = useWishlistStore((s) => s.count())
  const accountOpen = useAccountDrawerStore((s) => s.open)
  const openAccount = useAccountDrawerStore((s) => s.openAccount)
  const closeAccount = useAccountDrawerStore((s) => s.closeAccount)
  const user = useAuthStore((s) => s.user)

  useLockBodyScroll(mobileOpen || cartOpen || accountOpen)

  function onSearchSubmit(e) {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate(`/shop?q=${encodeURIComponent(q)}`)
    setMobileOpen(false)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/75 backdrop-blur">
        <Container className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-2xl ring-1 ring-black/10 transition hover:ring-black/20 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo />
          </div>

          <nav className="hidden items-center gap-7 lg:flex">
            <CategoriesDropdown />
            {links.map((l) => (
              <NavItem
                key={l.to}
                to={l.to}
                label={l.label}
                onClick={() => setMobileOpen(false)}
              />
            ))}
          </nav>

          <div className="hidden w-full max-w-sm items-center lg:flex">
            <form
              onSubmit={onSearchSubmit}
              className="relative w-full rounded-2xl bg-bone/70 ring-1 ring-black/10 focus-within:ring-black/20"
            >
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search essentials..."
                className="w-full bg-transparent py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-black/40"
              />
            </form>
          </div>

          <div className="flex items-center gap-2">
            {user && user.role === 'admin' && (
              <Link
                to="/admin"
                className="grid h-10 w-10 place-items-center rounded-2xl bg-black text-white ring-1 ring-black/10 transition hover:bg-black/80"
                aria-label="Admin Dashboard"
              >
                <ShieldCheck className="h-4 w-4" />
              </Link>
            )}
            <Link
              to="/wishlist"
              className="relative grid h-10 w-10 place-items-center rounded-2xl ring-1 ring-black/10 transition hover:ring-black/20"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#E1306C] px-1 text-[11px] font-semibold text-white shadow-soft">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative grid h-10 w-10 place-items-center rounded-2xl ring-1 ring-black/10 transition hover:ring-black/20"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white shadow-soft">
                  {cartCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={openAccount}
              className="grid h-10 w-10 place-items-center rounded-2xl ring-1 ring-black/10 transition hover:ring-black/20"
              aria-label="Open account"
            >
              <User className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-[60] bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.aside
            className="fixed inset-y-0 left-0 z-[70] w-[86%] max-w-sm overflow-y-auto bg-white shadow-card"
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -24, opacity: 0 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between px-5 py-6">
              <Logo onClick={() => setMobileOpen(false)} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-2xl ring-1 ring-black/10"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5">
              <form
                onSubmit={onSearchSubmit}
                className="relative w-full rounded-2xl bg-bone/70 ring-1 ring-black/10 focus-within:ring-black/20"
              >
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/50" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search essentials..."
                  className="w-full bg-transparent py-3 pl-9 pr-3 text-sm outline-none placeholder:text-black/40"
                />
              </form>
            </div>

            <nav className="flex flex-col gap-4 px-5 pb-6 pt-6">
              <button
                type="button"
                onClick={() => setMobileCatsOpen((v) => !v)}
                className="flex items-center justify-between rounded-2xl px-3 py-3 text-sm text-black/70 ring-1 ring-black/10"
                aria-expanded={mobileCatsOpen}
              >
                <span>Categories</span>
                <ChevronDown className={`h-4 w-4 transition ${mobileCatsOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {mobileCatsOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="overflow-hidden rounded-2xl bg-bone/50 ring-1 ring-black/10"
                  >
                    <div className="p-2">
                      <Link
                        to="/categories"
                        onClick={() => {
                          setMobileOpen(false)
                          setMobileCatsOpen(false)
                        }}
                        className="block rounded-2xl px-3 py-2 text-sm font-medium text-ink hover:bg-white/60"
                      >
                        View all categories
                      </Link>
                      {categories.map((c) => (
                        <Link
                          key={c.id}
                          to={`/shop?category=${encodeURIComponent(c.name)}`}
                          onClick={() => {
                            setMobileOpen(false)
                            setMobileCatsOpen(false)
                          }}
                          className="block rounded-2xl px-3 py-2 text-sm text-black/70 hover:bg-white/60 hover:text-ink"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {links.map((l) => (
                <NavItem
                  key={l.to}
                  to={l.to}
                  label={l.label}
                  onClick={() => setMobileOpen(false)}
                />
              ))}
              {user && user.role === 'admin' && (
                <NavItem to="/admin" label="Admin Dashboard" onClick={() => setMobileOpen(false)} />
              )}
            </nav>

            <div className="px-5 pb-8">
              <Button
                className="w-full"
                onClick={() => {
                  setMobileOpen(false)
                  openCart()
                }}
              >
                View Cart
              </Button>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={closeCart} />
      <AccountDrawer open={accountOpen} onClose={closeAccount} />
    </>
  )
}
