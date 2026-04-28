import { Link } from 'react-router-dom'
import Container from './Container.jsx'
import Logo from './Logo.jsx'

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="text-sm text-black/60 transition hover:text-ink"
    >
      {children}
    </Link>
  )
}

function SocialIcon({ label, children }) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-2xl bg-white ring-1 ring-black/10 transition hover:-translate-y-0.5 hover:ring-black/20"
    >
      {children}
    </a>
  )
}

function Icon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d={path} />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 bg-bone/35">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-black/60">
              Elevated essentials crafted for modern wardrobes — minimal, refined,
              and made to last.
            </p>
          </div>
          <div className="grid gap-3">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-black/45">
              Links
            </p>
            <FooterLink to="/about">About</FooterLink>
            <FooterLink to="/categories">Categories</FooterLink>
            <FooterLink to="/shop">Shop</FooterLink>
            <FooterLink to="/about">Contact</FooterLink>
            <FooterLink to="/refund-policy">Refund Policy</FooterLink>
            <FooterLink to="/about">Privacy</FooterLink>
          </div>
          <div className="md:justify-self-end">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-black/45">
              Social
            </p>
            <div className="mt-3 flex items-center gap-3">
              <SocialIcon label="Instagram">
                <span className="grid h-9 w-9 place-items-center rounded-2xl bg-[#E1306C]/10 text-[#E1306C]">
                  <Icon path="M16 3H8a5 5 0 0 0-5 5v8a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5V8a5 5 0 0 0-5-5Zm3 13a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8ZM12 7a5 5 0 1 0 5 5a5 5 0 0 0-5-5Zm0 8a3 3 0 1 1 3-3a3 3 0 0 1-3 3Zm5.5-9.6a1.2 1.2 0 1 1-1.2 1.2a1.2 1.2 0 0 1 1.2-1.2Z" />
                </span>
              </SocialIcon>
              <SocialIcon label="X">
                <span className="grid h-9 w-9 place-items-center rounded-2xl bg-black/5 text-black">
                  <Icon path="M18.9 3H21l-6.9 7.9L21.7 21h-6l-4.7-6.1L5.7 21H3.6l7.4-8.5L2.7 3h6.1l4.2 5.6L18.9 3Zm-1.1 16h1.7L7 4.9H5.2L17.8 19Z" />
                </span>
              </SocialIcon>
              <SocialIcon label="LinkedIn">
                <span className="grid h-9 w-9 place-items-center rounded-2xl bg-[#0A66C2]/10 text-[#0A66C2]">
                  <Icon path="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.3-1.8c3.6 0 4.3 2.4 4.3 5.5v6.1ZM5.2 7.4a2.1 2.1 0 1 1 0-4.2a2.1 2.1 0 0 1 0 4.2ZM7 20.4H3.4V9H7v11.4ZM22.2 0H1.8C.8 0 0 .8 0 1.8v20.4C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.8V1.8C24 .8 23.2 0 22.2 0Z" />
                </span>
              </SocialIcon>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-black/5 pt-6 text-xs text-black/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vasuraman. All rights reserved.</p>
          <p>Designed with a minimal luxury aesthetic.</p>
        </div>
      </Container>
    </footer>
  )
}
