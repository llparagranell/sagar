import Container from '../components/Container.jsx'
import ProductSection from '../components/ProductSection.jsx'
import Reveal from '../components/Reveal.jsx'
import { useSearchParams } from 'react-router-dom'

export default function Shop() {
  const [params] = useSearchParams()
  const tabParam = (params.get('tab') ?? '').trim().toLowerCase()
  const isTrend = tabParam === 'trending'
  const isBest = tabParam === 'best'

  return (
    <>
      <section className="pt-10">
        <Container>
          <Reveal>
            <div className="rounded-[2.25rem] bg-bone/50 p-8 ring-1 ring-black/10">
              <p className="text-xs font-semibold tracking-[0.3em] uppercase text-black/45">
                Shop
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Premium T-shirts, curated
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-black/65 sm:text-base">
                Oversized, regular, full-sleeve, and polos — built in neutrals,
                designed for repeat wear.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
      {isTrend || isBest ? (
        <ProductSection
          title={isTrend ? 'Trending' : 'Best Sellers'}
          initialFilter={isTrend ? 'trending' : 'best'}
          showTabs={false}
          filterMode="tag"
        />
      ) : (
        <ProductSection title="Shop T-Shirts" />
      )}
    </>
  )
}
