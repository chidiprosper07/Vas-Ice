import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Handshake, Menu, ShoppingCart } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { MobileMenu } from './MobileMenu'
import { NAV_LINKS } from './navLinks'
import { useCart } from '@/hooks/useCart'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { itemCount, openCart } = useCart()

  return (
    <>
      <header className="nav">
        <div className="container container--wide nav__inner">
          <BrandLogo />

          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={openCart}
              aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
            >
              <ShoppingCart size={22} />
              {itemCount > 0 && <span className="icon-btn__badge">{itemCount}</span>}
            </button>

            <NavLink to="/become-a-distributor" className="btn btn--primary btn--nav-cta">
              <Handshake size={18} /> Become a Distributor
            </NavLink>

            <button
              type="button"
              className="icon-btn nav__burger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
