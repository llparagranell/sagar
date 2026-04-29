import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import { useAuthStore } from '../store/authStore.js'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const register = useAuthStore((s) => s.register)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    const res = await register(name, email, password)
    setLoading(false)
    if (!res.ok) {
      setError(res.error)
      return
    }
    navigate('/')
  }

  return (
    <Container className="py-12">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/10 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-black/45">
          Create account
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Register</h1>
        <p className="mt-2 text-sm text-black/60">
          Save your wishlist, track orders, and checkout faster.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-black/60">Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              inputMode="text"
              autoComplete="name"
              placeholder="Your full name"
              className="mt-2 h-11 w-full rounded-2xl bg-bone/60 px-4 text-sm outline-none ring-1 ring-black/10 focus:ring-black/20"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-black/60">Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="mt-2 h-11 w-full rounded-2xl bg-bone/60 px-4 text-sm outline-none ring-1 ring-black/10 focus:ring-black/20"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-black/60">Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="new-password"
              placeholder="At least 6 characters"
              className="mt-2 h-11 w-full rounded-2xl bg-bone/60 px-4 text-sm outline-none ring-1 ring-black/10 focus:ring-black/20"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-black/60">Confirm password</span>
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              type="password"
              autoComplete="new-password"
              placeholder="Repeat password"
              className="mt-2 h-11 w-full rounded-2xl bg-bone/60 px-4 text-sm outline-none ring-1 ring-black/10 focus:ring-black/20"
              required
            />
          </label>

          {error ? (
            <div className="rounded-2xl bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
              {error}
            </div>
          ) : null}

          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-black/60">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-ink underline-offset-4 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </Container>
  )
}

