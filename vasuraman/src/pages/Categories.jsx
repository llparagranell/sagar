import { Link } from 'react-router-dom'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { categories } from '../data/categories.js'

export default function Categories() {
  return (
    <section className="pt-10">
      <Container>
        <Reveal>
          <SectionHeading kicker="T-shirt fits" title="Categories" />
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/shop?category=${encodeURIComponent(c.id)}`}
                className="group relative overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/10 shadow-soft transition hover:shadow-card"
              >
                <img
                  src={c.image}
                  alt={c.label}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-lg font-semibold text-white">{c.label}</p>
                  <p className="mt-1 text-xs tracking-[0.24em] uppercase text-white/70">
                    Shop now
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
