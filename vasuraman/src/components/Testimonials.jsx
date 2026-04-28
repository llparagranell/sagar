import { Quote } from 'lucide-react'
import { testimonials } from '../data/testimonials.js'
import Container from './Container.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Avatar({ name }) {
  const initials = name
    .split(' ')
    .map((p) => p.slice(0, 1))
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-bone ring-1 ring-black/10 text-sm font-semibold">
      {initials}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="pt-14">
      <Container>
        <Reveal>
          <SectionHeading kicker="Loved by" title="Customer stories" />
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl bg-white p-6 ring-1 ring-black/10 shadow-soft"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={t.name} />
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-black/45">{t.title}</p>
                    </div>
                  </div>
                  <Quote className="h-5 w-5 text-black/30" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-black/70">
                  “{t.quote}”
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

