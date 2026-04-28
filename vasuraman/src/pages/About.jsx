import { productPlaceholder } from '../data/placeholders.js'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

export default function About() {
  return (
    <section className="pt-10">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading kicker="About" title="Designed for modern minimalism" />
            <p className="mt-4 text-sm leading-relaxed text-black/70 sm:text-base">
              Vasuraman is a fashion label inspired by quiet luxury — clean
              lines, neutral palettes, and premium finishing. We believe in
              elevated essentials that feel effortless and look refined.
            </p>
            <div className="mt-6 grid gap-4 rounded-[2rem] bg-bone/60 p-6 ring-1 ring-black/10">
              <div>
                <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
                  Materials
                </p>
                <p className="mt-2 text-sm text-black/70">
                  Thoughtful fabrics, comfortable drape, and lasting texture.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
                  Craft
                </p>
                <p className="mt-2 text-sm text-black/70">
                  Refined stitching, clean seams, and premium detailing.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
                  Philosophy
                </p>
                <p className="mt-2 text-sm text-black/70">
                  Buy less, choose well — style that stays in rotation.
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-white shadow-card ring-1 ring-black/10">
            <img
              src={productPlaceholder({ label: 'STORY', tone: 'mist' })}
              alt="Vasuraman story"
              className="h-80 w-full object-cover sm:h-[520px]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

