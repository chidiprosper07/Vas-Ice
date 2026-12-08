import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { getSeo } from '@/data/seo'
import { SITE } from '@/config/site'
import { breadcrumbSchema } from '@/lib/structuredData'

export default function Terms() {
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Terms & Conditions', path: '/terms-and-conditions' },
      ]),
    ],
    [],
  )

  return (
    <>
      <Seo {...getSeo('/terms-and-conditions')} jsonLd={jsonLd} />

      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span style={{ display: 'inline-flex', gap: 8 }}>
              <ChevronRight size={14} className="breadcrumb__sep" aria-hidden="true" />
              <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            </span>
          </nav>

          <h1 style={{ margin: '16px 0 10px' }}>Terms &amp; Conditions</h1>
          <p className="lead">
            These terms govern your use of the {SITE.name} website, your orders and any distributor
            enquiries you submit to us.
          </p>

          <p className="notice" style={{ marginTop: 24 }}>
            <strong>Placeholder:</strong> this is a general template. Final, business-specific terms
            must be reviewed and approved by {SITE.name} before launch.
          </p>

          <div className="prose" style={{ marginTop: 28 }}>
            <h2>1. Use of this website</h2>
            <p>
              By accessing this website you agree to use it lawfully and not to misuse its content,
              features or ordering flows.
            </p>

            <h2>2. Products and availability</h2>
            <p>
              Product names, descriptions and prices are shown for information. Availability may
              change and is confirmed with you directly when you place an order.
            </p>

            <h2>3. Orders and payment</h2>
            <p>
              Orders are placed by sending your cart details to our team on WhatsApp. An order is
              only confirmed once our team acknowledges it and agrees delivery and payment terms
              with you.
            </p>

            <h2>4. Delivery</h2>
            <p>
              Delivery timelines and fees depend on your location and are confirmed on order. Please
              ensure your delivery details are accurate.
            </p>

            <h2>5. Distributor enquiries</h2>
            <p>
              Submitting a distributor application does not create a binding agreement. Partnership
              terms, pricing and minimum quantities are agreed separately.
            </p>

            <h2>6. Intellectual property</h2>
            <p>
              All brand names, logos and content on this website belong to {SITE.name} or their
              respective owners and may not be reused without permission.
            </p>

            <h2>7. Limitation of liability</h2>
            <p>
              To the extent permitted by law, {SITE.name} is not liable for indirect or
              consequential losses arising from the use of this website.
            </p>

            <h2>8. Contact</h2>
            <p>
              Questions about these terms? Email us at{' '}
              <a className="link-arrow" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
