export default function Button({
  as: As = 'button',
  className = '',
  variant = 'primary',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium transition will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'
  const variants = {
    primary:
      'bg-accent text-white shadow-soft hover:bg-accent-600 hover:-translate-y-0.5 active:translate-y-0',
    ghost:
      'bg-white text-ink ring-1 ring-black/10 hover:ring-black/20 hover:-translate-y-0.5 active:translate-y-0',
  }

  return <As className={`${base} ${variants[variant]} ${className}`} {...props} />
}

