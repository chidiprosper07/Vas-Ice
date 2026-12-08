import { BadgeCheck, ShieldCheck } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

/**
 * Certification area. The NAFDAC / SON marks are reserved slots only —
 * populate them once the business supplies the verified certification
 * details and approved logo artwork.
 */
export function CertificationSection() {
  return (
    <section className="section section--beige">
      <div className="container">
        <SectionHeading
          center
          eyebrow="Quality you can trust"
          title="Certifications & Standards"
          sub="Produced under strict quality and hygiene standards for your safety and peace of mind."
        />

        <div className="cert-strip">
          <span className="cert-badge">
            <span className="cert-badge__mark" aria-hidden="true">
              <BadgeCheck size={22} />
            </span>
            <span>
              <span className="cert-badge__title">NAFDAC</span>
              <span className="cert-badge__sub">Approval details pending</span>
            </span>
          </span>

          <span className="cert-badge">
            <span className="cert-badge__mark" aria-hidden="true">
              <ShieldCheck size={22} />
            </span>
            <span>
              <span className="cert-badge__title">SON</span>
              <span className="cert-badge__sub">Certification details pending</span>
            </span>
          </span>

          <span className="cert-badge">
            <span className="cert-badge__mark" aria-hidden="true">
              <ShieldCheck size={22} />
            </span>
            <span>
              <span className="cert-badge__title">Hygiene Standards</span>
              <span className="cert-badge__sub">Strict production controls</span>
            </span>
          </span>
        </div>

        <p className="notice" style={{ marginTop: 24, maxWidth: '70ch', marginInline: 'auto' }}>
          <strong>Placeholder:</strong> official certification numbers and approved NAFDAC / SON
          logo artwork still need to be supplied by Vas Ice Yoghurt before these badges are
          published as verified claims.
        </p>
      </div>
    </section>
  )
}
