import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import About from './pages/About.jsx'
import Cart from './pages/Cart.jsx'
import Categories from './pages/Categories.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import RefundPolicy from './pages/RefundPolicy.jsx'
import Shop from './pages/Shop.jsx'
import Wishlist from './pages/Wishlist.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
