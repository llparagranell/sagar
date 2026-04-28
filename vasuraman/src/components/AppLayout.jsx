import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import ValueProps from './ValueProps.jsx'

export default function AppLayout() {
  const location = useLocation()

  return (
    <div className="min-h-dvh bg-white text-ink">
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="pt-20"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <ValueProps />
      <Footer />
    </div>
  )
}
