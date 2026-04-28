import Container from '../components/Container.jsx'

export default function Help() {
  return (
    <Container className="py-12">
      <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/10 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-black/45">
          Support
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Help Center</h1>
        <p className="mt-2 text-sm text-black/60">
          This is a placeholder help page. Add FAQs, contact options, and shipping info
          here.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-bone/60 p-5 ring-1 ring-black/10">
            <p className="text-sm font-medium text-ink">Shipping</p>
            <p className="mt-1 text-sm text-black/60">
              Delivery timelines and tracking details.
            </p>
          </div>
          <div className="rounded-2xl bg-bone/60 p-5 ring-1 ring-black/10">
            <p className="text-sm font-medium text-ink">Returns</p>
            <p className="mt-1 text-sm text-black/60">
              Policies, eligibility, and refund processing.
            </p>
          </div>
        </div>
      </div>
    </Container>
  )
}

