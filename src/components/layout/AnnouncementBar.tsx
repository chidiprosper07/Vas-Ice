import { Leaf, Mail, MessageCircle } from 'lucide-react'
import { SITE } from '@/config/site'

export function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="container container--wide announce__inner">
        <span className="announce__left">
          <Leaf size={15} aria-hidden="true" />
          <span className="announce__item">Freshly made. Naturally cultured.</span>
        </span>

        <span className="announce__badges">
          <span className="announce__item">
            <MessageCircle size={14} aria-hidden="true" /> Order &amp; support on WhatsApp
          </span>
          <a className="announce__item" href={`mailto:${SITE.email}`}>
            <Mail size={14} aria-hidden="true" /> {SITE.email}
          </a>
        </span>
      </div>
    </div>
  )
}
