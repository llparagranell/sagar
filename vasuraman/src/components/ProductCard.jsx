import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatINR } from '../lib/format.js'
import { useCartStore } from '../store/cartStore.js'
import { useWishlistStore } from '../store/wishlistStore.js'

export default function ProductCard({ product }) {
  const add = useCartStore((s) => s.add)
  const wishIds = useWishlistStore((s) => s.ids)
  const toggleWish = useWishlistStore((s) => s.toggle)
  const wished = wishIds.includes(product.id)
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group rounded-2xl bg-white p-4 ring-1 ring-black/10 shadow-soft hover:shadow-card"
    >
      <div className="relative overflow-hidden rounded-2xl bg-bone/60">
        <Link
          to={`/product/${product.id}`}
          className="absolute inset-0 z-10"
          aria-label={`View ${product.name}`}
        />
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
        <button
          type="button"
          onClick={() => toggleWish(product.id)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-2xl bg-white/90 ring-1 ring-black/10 transition hover:bg-white"
        >
          <Heart
            className={`h-5 w-5 ${wished ? 'fill-[#E1306C] text-[#E1306C]' : 'text-black/60'}`}
          />
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link to={`/product/${product.id}`} className="block hover:text-accent">
            <p className="truncate text-sm font-medium text-ink">{product.name}</p>
            <p className="mt-1 text-xs tracking-[0.2em] uppercase text-black/45">
              {product.category}
            </p>
          </Link>
        </div>
        <p className="shrink-0 text-sm font-semibold">{formatINR(product.price)}</p>
      </div>
      <button
        type="button"
        onClick={() => add(product, 1)}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-accent-600 hover:-translate-y-0.5 active:translate-y-0"
      >
        <ShoppingBag className="h-4 w-4" />
        Add to Cart
      </button>
    </motion.div>
  )
}
