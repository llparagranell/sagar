import { Link } from 'react-router-dom'
import { productPlaceholder } from '../data/placeholders.js'
import Container from './Container.jsx'
import Reveal from './Reveal.jsx'

function HighlightCard({ title, cta, image, to }) {
  return (
    <Link
      to={to}
      className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-black/10 shadow-soft transition hover:shadow-card"
    >
      <img
        src={image}
        alt=""
        className="h-44 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
      <div className="absolute inset-0 flex items-end justify-between gap-4 p-6">
        <p className="max-w-[14rem] text-lg font-semibold leading-snug tracking-tight text-white drop-shadow">
          {title}
        </p>
        <span className="rounded-2xl bg-white/90 px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-ink ring-1 ring-black/10 transition group-hover:bg-white">
          {cta}
        </span>
      </div>
    </Link>
  )
}

export default function CollectionHighlights() {
  return (
    <section className="pt-8">
      <Container>
        <Reveal className="grid gap-4 md:grid-cols-2">
          <HighlightCard
            title="Quiet luxury. Loud comfort."
            cta="Shop now"
            to="/shop"
            image={productPlaceholder({ label: 'COUTURE', tone: 'mist' })}
          />
          <HighlightCard
            title="T-shirts made for repeat wear"
            cta="Shop now"
            to="/shop"
            image={productPlaceholder({ label: 'ENCHANT', tone: 'sand' })}
          />
        </Reveal>
      </Container>
    </section>
  )
}
