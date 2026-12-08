import { NavLink } from 'react-router-dom'
import { Handshake, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { useScrollLock } from '@/hooks/useScrollLock'
import { NAV_LINKS } from './navLinks'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useScrollLock(open)

  if (!open) return null

  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu">
      <button className="mobile-menu__scrim" onClick={onClose} aria-label="Close menu" />
      <div className="mobile-menu__panel">
        <div className="mobile-menu__head">
          <BrandLogo />
          <button className="icon-btn" onClick={onClose} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <nav className="mobile-menu__links" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onClose}
              className={({ isActive }) =>
                `mobile-menu__link${isActive ? ' is-active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <NavLink
            to="/become-a-distributor"
            onClick={onClose}
            className="btn btn--primary btn--block"
          >
            <Handshake size={18} /> Become a Distributor
          </NavLink>
        </div>
      </div>
    </div>
  )
}
