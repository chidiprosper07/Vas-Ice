import type { SVGProps } from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { SITE } from '@/config/site'
import { NAV_LINKS } from './navLinks'
import { useWhatsApp } from '@/hooks/useWhatsApp'

/**
 * Brand social glyphs, rendered inline because lucide-react no longer ships
 * brand icons. Sized to match the surrounding icon set.
 */
function SocialIcon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

const Facebook = (props: SVGProps<SVGSVGElement>) => (
  <SocialIcon {...props}>
    <path d="M14 8.5h2.2V5.7c-.38-.05-1.3-.15-2.37-.15-2.35 0-3.96 1.43-3.96 4.06V11.5H7.6v3.13h2.27V22h3.2v-7.37h2.44l.37-3.13h-2.81V9.98c0-.9.25-1.48 1.53-1.48Z" />
  </SocialIcon>
)

const Instagram = (props: SVGProps<SVGSVGElement>) => (
  <SocialIcon {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
  </SocialIcon>
)

const Youtube = (props: SVGProps<SVGSVGElement>) => (
  <SocialIcon {...props}>
    <rect x="2.5" y="6" width="19" height="12" rx="3.6" />
    <path d="M10.4 9.4 15 12l-4.6 2.6Z" fill="currentColor" stroke="none" />
  </SocialIcon>
)

const SOCIALS = [
  { label: 'Facebook', href: SITE.socials.facebook, Icon: Facebook },
  { label: 'Instagram', href: SITE.socials.instagram, Icon: Instagram },
  { label: 'YouTube', href: SITE.socials.youtube, Icon: Youtube },
]

export function Footer() {
  const { chatSupport } = useWhatsApp()

  return (
    <footer className="footer">
      <div className="container container--wide">
        <div className="footer__brand-row">
          <BrandLogo />
          <span className="footer__tagline">{SITE.tagline}</span>
        </div>

        <div className="footer__grid">
          <div>
            <p className="footer__col-title">Vas Ice Yoghurt</p>
            <p style={{ color: 'var(--on-wine-muted)', fontSize: '0.94rem', maxWidth: '38ch' }}>
              Fresh probiotic, naturally cultured yoghurt made with quality ingredients — for a
              healthier, happier you.
            </p>
            <div className="footer__socials">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  className="footer__social"
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="footer__col-title">Explore</p>
            <div className="footer__list">
              {NAV_LINKS.map((link) => (
                <Link key={link.to} className="footer__link" to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="footer__col-title">Company</p>
            <div className="footer__list">
              <Link className="footer__link" to="/become-a-distributor">
                Become a Distributor
              </Link>
              <Link className="footer__link" to="/privacy-policy">
                Privacy Policy
              </Link>
              <Link className="footer__link" to="/terms-and-conditions">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div>
            <p className="footer__col-title">Get in touch</p>
            <div className="footer__list">
              <button type="button" className="footer__link" onClick={() => chatSupport()}>
                <MessageCircle size={16} /> Chat with us on WhatsApp
              </button>
              <a className="footer__link" href={`mailto:${SITE.email}`}>
                <Mail size={16} /> {SITE.email}
              </a>
              <span className="footer__link">
                <MapPin size={16} /> {SITE.country}
              </span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span className="footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
