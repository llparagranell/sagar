import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'

export default function NotFound() {
  return (
    <section className="pt-10">
      <Container>
        <Reveal className="rounded-[2.25rem] bg-bone/60 p-10 ring-1 ring-black/10">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-black/45">
            404
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 max-w-xl text-sm text-black/65 sm:text-base">
            The page you’re looking for doesn’t exist. Head back home or browse
            the shop.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button as={Link} to="/">
              Go home
            </Button>
            <Button as={Link} to="/shop" variant="ghost">
              Shop
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

