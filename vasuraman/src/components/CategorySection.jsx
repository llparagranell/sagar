import { Link } from 'react-router-dom'
import { useCategoryStore } from '../store/categoryStore.js'
import { productPlaceholder } from '../data/placeholders.js'
import Container from './Container.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function CategorySection() {
  const categories = useCategoryStore(s => s.categories)
  return (
    <section className="pt-14">
      <Container>
        <Reveal>
          <SectionHeading kicker="T-shirt fits" title="Browse by categories" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/shop?category=${encodeURIComponent(c.name)}`}
                className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-black/10 shadow-soft transition hover:shadow-card"
              >
                <img
                  src={productPlaceholder({ label: String(c.name).toUpperCase(), tone: 'sand' })}
                  alt={c.name}
                  className="h-40 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase text-ink ring-1 ring-black/10">
                    {c.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
