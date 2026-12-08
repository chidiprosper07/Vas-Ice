import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { CartProvider } from '@/context/CartContext'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Products from '@/pages/Products'
import WhyUs from '@/pages/WhyUs'
import Faq from '@/pages/FAQ'
import Distributor from '@/pages/Distributor'
import PrivacyPolicy from '@/pages/PrivacyPolicy'
import Terms from '@/pages/Terms'
import Checkout from '@/pages/Checkout'
import NotFound from '@/pages/NotFound'

/** Route tree, shared by the client app and the build-time prerenderer. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="why-us" element={<WhyUs />} />
        <Route path="faq" element={<Faq />} />
        <Route path="become-a-distributor" element={<Distributor />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-and-conditions" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster position="top-center" richColors closeButton />
      </BrowserRouter>
    </CartProvider>
  )
}
