import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { productFilters, products } from '../data/products.js'
import Container from './Container.jsx'
import ProductCard from './ProductCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function FilterTabs({ activeId, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-2 ring-1 ring-black/10">
      {productFilters.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange(t.id)}
          className={`rounded-2xl px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase transition ${
            activeId === t.id
              ? 'bg-accent text-white shadow-soft'
              : 'text-black/55 hover:text-ink'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export default function ProductSection({
  initialFilter = 'all',
  title,
  showTabs = true,
  filterMode = 'auto',
}) {
  const [params] = useSearchParams()
  const tabParam = (params.get('tab') ?? '').trim().toLowerCase()
  const [tab, setTab] = useState(() =>
    tabParam ? tabParam : initialFilter,
  )
  const q = (params.get('q') ?? '').trim().toLowerCase()
  const categoryParam = (params.get('category') ?? '').trim().toLowerCase()

  const filtered = useMemo(() => {
    const effectiveMode =
      filterMode === 'auto'
        ? tab === 'best' || tab === 'trending'
          ? 'tag'
          : 'category'
        : filterMode
    const byTab =
      tab === 'all'
        ? products
        : effectiveMode === 'tag'
          ? products.filter((p) => (p.tags ?? []).includes(tab))
          : products.filter((p) => p.category === tab)
    const byCategory = categoryParam
      ? byTab.filter((p) => p.category === categoryParam)
      : byTab
    if (!q) return byCategory
    return byCategory.filter((p) => p.name.toLowerCase().includes(q))
  }, [tab, q, categoryParam, filterMode])

  return (
    <section className="pt-14">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker="Signature tees"
              title={title ?? 'Popular T-Shirts'}
            />
            {showTabs ? <FilterTabs activeId={tab} onChange={setTab} /> : null}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
