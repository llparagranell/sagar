import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import { useAuthStore } from '../store/authStore.js'

export default function Orders() {
  const userEmail = useAuthStore((s) => s.userEmail)

  return (
    <Container className="py-12">
      <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/10 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-black/45">
          Account
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Orders</h1>
        <p className="mt-2 text-sm text-black/60">
          {userEmail ? `Signed in as ${userEmail}.` : 'Sign in to view your order history.'}
        </p>

        <div className="mt-6 rounded-2xl bg-bone/60 p-6 ring-1 ring-black/10">
          <p className="text-sm text-black/70">
            Order history is not connected to a backend yet.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/shop">
              Continue shopping
            </Button>
            {!userEmail ? (
              <Button as={Link} to="/login" variant="ghost">
                Log in
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </Container>
  )
}

