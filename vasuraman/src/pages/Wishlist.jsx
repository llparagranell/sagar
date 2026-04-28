import { HeartOff, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import { products } from '../data/products.js'
import { formatINR } from '../lib/format.js'
import { useCartStore } from '../store/cartStore.js'
import { useWishlistStore } from '../store/wishlistStore.js'

export default function Wishlist() {
  const ids = useWishlistStore((s) => s.ids)
  const remove = useWishlistStore((s) => s.remove)
  const clear = useWishlistStore((s) => s.clear)
  const add = useCartStore((s) => s.add)

  const wishedProducts = ids
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)

  return (
    <section className="pt-10">
      <Container>
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
                Wishlist
              </p>
              <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                Saved picks
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-black/65 sm:text-base">
                Keep your favorites here — add them to cart when you’re ready.
              </p>
            </div>
            {ids.length ? (
              <button
                type="button"
                onClick={clear}
                className="hidden text-xs font-medium text-black/55 underline-offset-4 hover:underline sm:inline"
              >
                Clear wishlist
              </button>
            ) : null}
          </div>

          {wishedProducts.length === 0 ? (
            <div className="mt-8 rounded-[2rem] bg-bone/60 p-10 ring-1 ring-black/10">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white ring-1 ring-black/10">
                  <HeartOff className="h-5 w-5 text-black/60" />
                </div>
                <div>
                  <p className="text-sm font-semibold">No items saved yet</p>
                  <p className="mt-1 text-sm text-black/65">
                    Browse T-shirts and tap the heart to save.
                  </p>
                </div>
              </div>
              <Button as={Link} to="/shop" className="mt-6">
                Browse T-shirts
              </Button>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {wishedProducts.map((p) => (
                <div
                  key={p.id}
                  className="rounded-[2rem] bg-white p-5 ring-1 ring-black/10 shadow-soft"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-bone/60">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-56 w-full object-cover"
                      loading="lazy"
                    />
                    <button
                      type="button"
                      onClick={() => remove(p.id)}
                      aria-label="Remove from wishlist"
                      className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-2xl bg-white/90 ring-1 ring-black/10 transition hover:bg-white"
                    >
                      <Trash2 className="h-4 w-4 text-black/60" />
                    </button>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{p.name}</p>
                      <p className="mt-1 text-xs tracking-[0.2em] uppercase text-black/45">
                        {p.category}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold">
                      {formatINR(p.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => add(p, 1)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-accent-600 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  )
}

