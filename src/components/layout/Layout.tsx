import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnnouncementBar } from './AnnouncementBar'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { CartFab } from '@/components/cart/CartFab'
import { WhatsAppFloat } from '@/components/whatsapp/WhatsAppFloat'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export function Layout() {
  return (
    <>
      <ScrollToTop />
      <a className="visually-hidden" href="#main">
        Skip to content
      </a>
      <AnnouncementBar />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <CartFab />
      <WhatsAppFloat />
      <CartDrawer />
    </>
  )
}
