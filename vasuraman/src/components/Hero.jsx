import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, ChevronDown, ChevronUp, Menu } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import Button from "./Button.jsx"
import Container from "./Container.jsx"
import oversized from "../assets/img/oversized_slides.png"

const SLIDE_MS = 6500 

export default function Hero() {
  const slides = useMemo(
    () => [
      {
        image: oversized,
        kicker: "New drop",
        heading: "Unique\nT-shirts\nwith prints",
        subtext:
          "We love simple, interesting design and premium finishing — elevated tees made for repeat wear.",
        chips: ["Pattern", "Graphic", "Text", "Oversized"],
        theme: {
          bg: "#F6F3EE",
          pill: "rgba(11,11,14,0.06)",
          accent: "#BDE6A3",
        },
      },
      {
        image: null,
        kicker: "Trending",
        heading: "Oversized\nmade\npremium",
        subtext:
          "Relaxed proportions with clean lines — designed to drape right and stay in rotation.",
        chips: ["Oversized", "Heavyweight", "Neutrals", "Best fit"],
        theme: {
          bg: "#EEF4FF",
          pill: "rgba(11,11,14,0.06)",
          accent: "#F97316",
        },
      },
      {
        image: null,
        kicker: "Best sellers",
        heading: "Polos,\nreimagined",
        subtext:
          "A minimal collar. Premium finishing. A sharper everyday — without loud branding.",
        chips: ["Polo", "Textured", "Minimal", "Smart"],
        theme: {
          bg: "#F3F4F6",
          pill: "rgba(11,11,14,0.06)",
          accent: "#0A66C2",
        },
      },
      {
        image: null,
        kicker: "Quiet luxury",
        heading: "Full sleeves,\nclean finish",
        subtext:
          "Layer-ready essentials in neutrals — built for comfort, structure, and repeat wear.",
        chips: ["Full sleeves", "Rib", "Layering", "Daily"],
        theme: {
          bg: "#F7F3EA",
          pill: "rgba(11,11,14,0.06)",
          accent: "#111827",
        },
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
  const theme = slide.theme ?? {
    bg: "#F7F3EA",
    pill: "rgba(11,11,14,0.06)",
    accent: "#F97316",
  }

  function go(next) {
    setIndex((i) => (i + next + slides.length) % slides.length)
  }

  return (
    <section className="pt-6">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] shadow-card ring-1 ring-black/10"
          style={{ background: theme.bg }}
        >
          <div className="relative grid min-h-[560px] grid-cols-1 md:grid-cols-[1.1fr_0.9fr]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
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
                <div className="relative h-[320px] w-full md:h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/5 via-transparent to-black/10" />
                  <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#0b0b0e_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute left-6 top-6 rounded-2xl bg-white/70 px-4 py-2 text-[11px] font-semibold tracking-[0.26em] uppercase text-black/55 ring-1 ring-black/10 backdrop-blur">
                    {slide.image ? (
                      <img src={slide.image} alt={slide.heading} className="h-full w-full object-cover" />
                    ) : (
                      "Image coming soon"
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative flex flex-col justify-center px-6 py-10 md:px-10">
              <div
                className="pointer-events-none absolute inset-0 hidden md:block"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.58) 55%, rgba(255,255,255,0.38) 100%)",
                }}
                aria-hidden="true"
              />

              <div className="relative">
                <p className="text-xs font-semibold tracking-[0.32em] uppercase text-black/55">
                  {slide.kicker}
                </p>
                <h1 className="mt-4 whitespace-pre-line font-heading text-5xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-6xl">
                  {slide.heading}
                </h1>
                <Button
                  as={Link}
                  to="/shop"
                  className="mt-7 w-fit text-black shadow-soft"
                  style={{ background: theme.accent }}
                >
                  Explore More <ArrowUpRight className="h-4 w-4" />
                </Button>
                <p className="mt-6 max-w-md text-sm leading-relaxed text-black/60">
                  {slide.subtext}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {(slide.chips ?? []).map((c) => (
                    <span
                      key={c}
                      className="rounded-full px-4 py-2 text-xs font-medium text-black/65 ring-1 ring-black/10"
                      style={{ background: theme.pill }}
                    >
                      {c}
                    </span>
                  ))}
                </div>

                <div className="mt-10 hidden h-px w-full bg-black/10 md:block" />
                <div className="mt-6 hidden items-center gap-2 md:flex">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      className={`h-1.5 rounded-full transition ${
                        i === index
                          ? "w-12 bg-black/50"
                          : "w-6 bg-black/15 hover:bg-black/25"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex">
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid h-11 w-11 place-items-center rounded-2xl bg-white/60 text-ink ring-1 ring-black/10 backdrop-blur transition hover:bg-white/80 hover:ring-black/20"
                aria-label="Previous slide"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
              <div className="flex flex-col items-center gap-2">
                <span className="h-10 w-px bg-black/15" />
                <Menu className="h-5 w-5 text-black/40" />
                <span className="h-10 w-px bg-black/15" />
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                className="grid h-11 w-11 place-items-center rounded-2xl bg-white/60 text-ink ring-1 ring-black/10 backdrop-blur transition hover:bg-white/80 hover:ring-black/20"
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
