import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

function PolicyBlock({ title, children }) {
  return (
    <div className="rounded-[2rem] bg-white p-6 ring-1 ring-black/10 shadow-soft">
      <p className="text-sm font-semibold">{title}</p>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-black/70">
        {children}
      </div>
    </div>
  )
}

export default function RefundPolicy() {
  return (
    <section className="pt-10">
      <Container>
        <Reveal>
          <SectionHeading kicker="Support" title="Refund Policy" />
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-black/65 sm:text-base">
            We want you to love your Vasuraman T-shirt. If something isn’t right,
            here’s how returns and refunds work.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <PolicyBlock title="Return window">
              <p>
                Returns are accepted within <strong>7 days</strong> of delivery,
                provided the item is unused, unwashed, and in original condition.
              </p>
            </PolicyBlock>
            <PolicyBlock title="Eligible items">
              <p>
                Items must include tags and packaging. Products showing signs of
                wear, damage, or alteration may be rejected.
              </p>
            </PolicyBlock>
            <PolicyBlock title="Refund timeline">
              <p>
                Once inspected, refunds are processed to the original payment
                method within <strong>5–7 business days</strong>.
              </p>
            </PolicyBlock>
          </div>

          <div className="mt-5 rounded-[2.25rem] bg-bone/60 p-8 ring-1 ring-black/10">
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
              Need help?
            </p>
            <p className="mt-2 text-sm text-black/70 sm:text-base">
              Contact support with your order ID and a short description. (You
              can wire this to a real email/contact form later.)
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

