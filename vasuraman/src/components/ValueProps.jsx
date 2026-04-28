import { Headset, RefreshCcw, ShieldCheck, Truck } from 'lucide-react'
import Container from './Container.jsx'
import Reveal from './Reveal.jsx'

function Card({ icon: Icon, title, description }) {
  return (
    <div className="group relative overflow-hidden rounded-[2rem] bg-white/70 p-6 ring-1 ring-black/10 shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:shadow-card">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-bone ring-1 ring-black/10">
          <Icon className="h-5 w-5 text-ink" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-tight text-ink">
            {title}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-black/65">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function ValueProps() {
  return (
    <section className="mt-16">
      <Container>
        <Reveal className="rounded-[2.5rem] bg-bone/40 p-6 ring-1 ring-black/10 sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
                Store promises
              </p>
              <p className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Premium experience, always
              </p>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-black/55">
              Fast delivery, real support, easy returns, and secure payments — the essentials
              you should expect from a premium store.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Card
              icon={Truck}
              title="Free shipping"
              description="Free shipping across India on orders above ₹499."
            />
            <Card
              icon={Headset}
              title="Online support"
              description="24/7 customer support — message us anytime and we’ll help right away."
            />
            <Card
              icon={RefreshCcw}
              title="7-day returns"
              description="Exchange or return within 7 days. Please keep items unused and undamaged."
            />
            <Card
              icon={ShieldCheck}
              title="Secure payments"
              description="Trusted checkout with UPI options like GPay and Paytm."
            />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
