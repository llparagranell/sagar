import { Link } from 'react-router-dom'

export default function Logo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2"
      aria-label="Vasuraman home"
    >
      <span className="grid h-9 w-9 place-items-center rounded-2xl border border-black/10 bg-white shadow-soft">
        <span className="text-sm font-semibold tracking-tight">V</span>
      </span>
      <span className="text-sm font-semibold tracking-[0.22em] uppercase text-ink">
        Vasuraman
      </span>
    </Link>
  )
}

