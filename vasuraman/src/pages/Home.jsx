import BrandStory from '../components/BrandStory.jsx'
import CategorySection from '../components/CategorySection.jsx'
import CollectionHighlights from '../components/CollectionHighlights.jsx'
import Hero from '../components/Hero.jsx'
import ProductSection from '../components/ProductSection.jsx'
import Testimonials from '../components/Testimonials.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <CollectionHighlights />
      <CategorySection />
      <ProductSection
        title="Trending"
        initialFilter="trending"
        showTabs={false}
        filterMode="tag"
      />
      <ProductSection
        title="Best Sellers"
        initialFilter="best"
        showTabs={false}
        filterMode="tag"
      />
      <Testimonials />
      <BrandStory />
    </>
  )
}
