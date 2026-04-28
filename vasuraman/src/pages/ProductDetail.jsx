import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import { products } from '../data/products.js'
import { formatINR } from '../lib/format.js'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.id === id)

  if (!product) {
    return (
      <Container className="py-20">
        <div className="mx-auto max-w-2xl rounded-[2rem] bg-white p-10 text-center shadow-card ring-1 ring-black/10">
          <p className="text-lg font-semibold text-ink">Product not found</p>
          <p className="mt-3 text-sm text-black/65">
            The product you are looking for may no longer be available.
          </p>
          <div className="mt-8 flex justify-center">
            <Button onClick={() => navigate('/shop')}>Back to shop</Button>
          </div>
        </div>
      </Container>
    )
  }

  return (
    <section className="py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="rounded-[2.5rem] bg-white p-6 shadow-card ring-1 ring-black/10">
            <div className="overflow-hidden rounded-[2rem] bg-bone/60">
              <img
                src={product.image}
                alt={product.name}
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-black/55">
              <span className="rounded-full bg-black/5 px-3 py-2 uppercase tracking-[0.2em]">
                {product.category}
              </span>
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-bone/70 px-3 py-2 uppercase tracking-[0.2em] text-black/55"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">
                Product detail
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {product.name}
              </h1>
              <p className="text-3xl font-semibold text-ink">{formatINR(product.price)}</p>
              <p className="max-w-2xl text-sm leading-7 text-black/70">
                {product.description}
              </p>
            </div>

            <div className="rounded-[2rem] bg-bone/50 p-6 text-sm leading-7 text-black/70">
              <h2 className="text-base font-semibold text-ink">What makes this product special</h2>
              <ul className="mt-4 space-y-3">
                {product.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-ink/40" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button onClick={() => navigate('/shop')}>Back to shop</Button>
              <Button variant="ghost" onClick={() => navigate('/wishlist')}>
                View wishlist
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
