import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { getSeo } from '@/data/seo'
import { SITE } from '@/config/site'
import { breadcrumbSchema } from '@/lib/structuredData'

export default function PrivacyPolicy() {
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ]),
    ],
    [],
  )

  return (
    <>
      <Seo {...getSeo('/privacy-policy')} jsonLd={jsonLd} />

      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span style={{ display: 'inline-flex', gap: 8 }}>
              <ChevronRight size={14} className="breadcrumb__sep" aria-hidden="true" />
              <Link to="/privacy-policy">Privacy Policy</Link>
            </span>
          </nav>

          <h1 style={{ margin: '16px 0 10px' }}>Privacy Policy</h1>
          <p className="lead">
            This policy explains how {SITE.name} collects, uses and protects your personal
            information when you browse our website or place an order.
          </p>

          <p className="notice" style={{ marginTop: 24 }}>
            <strong>Placeholder:</strong> this is a general template. It must be reviewed and
            finalised by {SITE.name} (and, where appropriate, a legal adviser) before launch.
          </p>

          <div className="prose" style={{ marginTop: 28 }}>
            <h2>1. Information we collect</h2>
            <p>
              We may collect the information you provide directly to us, such as your name, phone
              number, delivery address and order details when you place an order or contact us.
            </p>

            <h2>2. How we use your information</h2>
            <ul>
              <li>To process, fulfil and deliver your orders.</li>
              <li>To respond to enquiries, including distributor applications.</li>
              <li>To improve our products, website and customer experience.</li>
            </ul>

            <h2>3. WhatsApp and third-party services</h2>
            <p>
              Some of our ordering and enquiry flows open WhatsApp with your details pre-filled so
              you can send them to our team. Messages you send are handled under WhatsApp&apos;s own
              terms and privacy policy.
            </p>

            <h2>4. Sharing your information</h2>
            <p>
              We do not sell your personal information. We may share it with trusted service
              providers strictly to help us operate our business and deliver your orders.
            </p>

            <h2>5. Data retention and security</h2>
            <p>
              We keep personal information only for as long as necessary for the purposes described
              here, and we take reasonable steps to protect it.
            </p>

            <h2>6. Your choices</h2>
            <p>
              You may contact us to request access to, correction of, or deletion of your personal
              information, subject to applicable law.
            </p>

            <h2>7. Contact us</h2>
            <p>
              For any privacy questions, contact us at{' '}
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
