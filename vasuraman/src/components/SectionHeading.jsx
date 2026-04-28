export default function SectionHeading({ kicker, title, className = '' }) {
  return (
    <div className={className}>
      {kicker ? (
        <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
          {kicker}
        </p>
      ) : null}
      <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}
