import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, ChevronUp, Menu } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from './Button.jsx'
import Container from './Container.jsx'

const SLIDE_MS = 6500

export default function Hero() {
  const slides = useMemo(
    () => [
      {
        image: 'https://source.unsplash.com/1600x1200/?tshirt,streetwear&sig=31',
        kicker: 'New drop',
        heading: 'Unique\nT-shirts\nwith prints',
        subtext:
          'We love simple, interesting design and premium finishing — elevated tees made for repeat wear.',
        chips: ['Pattern', 'Graphic', 'Text', 'Oversized'],
      },
      {
        image: 'https://source.unsplash.com/1600x1200/?tshirt,minimal,model&sig=32',
        kicker: 'Trending',
        heading: 'Oversized\nmade\npremium',
        subtext:
          'Relaxed proportions with clean lines — designed to drape right and stay in rotation.',
        chips: ['Oversized', 'Heavyweight', 'Neutrals', 'Best fit'],
      },
      {
        image:
          'https://plus.unsplash.com/premium_photo',
        kicker: 'Best sellers',
        heading: 'Polos,\nreimagined',
        subtext:
          'A minimal collar. Premium finishing. A sharper everyday — without loud branding.',
        chips: ['Polo', 'Textured', 'Minimal', 'Smart'],
      },
      {
        image: 'https://source.unsplash.com/1600x1200/?long-sleeve,tshirt,fashion&sig=34',
        kicker: 'Quiet luxury',
        heading: 'Full sleeves,\nclean finish',
        subtext:
          'Layer-ready essentials in neutrals — built for comfort, structure, and repeat wear.',
        chips: ['Full sleeves', 'Rib', 'Layering', 'Daily'],
      },
    ],
    [],
  )

  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, SLIDE_MS)
    return () => window.clearInterval(id)
  }, [slides.length])

  const slide = slides[index]

  function go(next) {
    setIndex((i) => {
      const n = (i + next + slides.length) % slides.length
      return n
    })
  }

  return (
    <section className="pt-6">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] bg-[#58584f] shadow-card ring-1 ring-black/10"
        >
          <div className="relative grid min-h-[560px] grid-cols-1 md:grid-cols-[1.1fr_0.9fr]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.image}
                className="relative md:col-span-1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.06}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80 || info.velocity.x < -600) go(1)
                  if (info.offset.x > 80 || info.velocity.x > 600) go(-1)
                }}
              >
                <img
                  src={slide.image}
                  alt={slide.heading}
                  className="h-[320px] w-full object-cover md:h-full"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="relative flex flex-col justify-center px-6 py-10 md:px-10">
              <p className="text-xs font-semibold tracking-[0.32em] uppercase text-white/70">
                {slide.kicker}
              </p>
              <h1 className="mt-4 whitespace-pre-line font-heading text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl">
                {slide.heading}
              </h1>
              <Button
                as={Link}
                to="/shop"
                className="mt-7 w-fit bg-[#BDE6A3] text-black shadow-soft hover:bg-[#aee094]"
              >
                Explore More <ArrowUpRight className="h-4 w-4" />
              </Button>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70">
                {slide.subtext}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {(slide.chips ?? []).map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="mt-10 hidden h-px w-full bg-white/10 md:block" />
              <div className="mt-6 hidden items-center gap-2 md:flex">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition ${
                      i === index
                        ? 'w-12 bg-white/80'
                        : 'w-6 bg-white/25 hover:bg-white/40'
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex">
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15 hover:ring-white/30"
                aria-label="Previous slide"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
              <div className="flex flex-col items-center gap-2">
                <span className="h-10 w-px bg-white/25" />
                <Menu className="h-5 w-5 text-white/55" />
                <span className="h-10 w-px bg-white/25" />
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15 hover:ring-white/30"
                aria-label="Next slide"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
