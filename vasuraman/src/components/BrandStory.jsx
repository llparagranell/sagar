import { Link } from 'react-router-dom'
import { productPlaceholder } from '../data/placeholders.js'
import Button from './Button.jsx'
import Container from './Container.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function BrandStory() {
  return (
    <section className="pt-14">
      <Container>
        <Reveal className="grid items-center gap-8 rounded-[2.25rem] bg-bone/60 p-6 ring-1 ring-black/10 sm:p-10 lg:grid-cols-2">
          <div>
            <SectionHeading kicker="Our vision" title="A quiet luxury mindset" />
            <p className="mt-4 text-sm leading-relaxed text-black/70 sm:text-base">
              Vasuraman is built around T-shirts — refined fits, intentional
              fabrics, and premium finishing. We design in neutrals, focus on
              proportion, and create tees that elevate your everyday without
              loud logos.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as={Link} to="/about">
                Read our story
              </Button>
              <Button as={Link} to="/shop" variant="ghost">
                Shop T-shirts
              </Button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-soft">
            <img
              src={productPlaceholder({ label: 'VASURAMAN', tone: 'mist' })}
              alt="Brand story"
              className="h-72 w-full object-cover sm:h-96"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
