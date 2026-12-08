import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Handshake, MessageCircle, ShieldCheck, ShoppingBag, Truck, Users } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { PageHero } from '@/components/layout/PageHero'
import { Accordion } from '@/components/accordion/Accordion'
import { DistributorCTA } from '@/components/cta/DistributorCTA'
import { getSeo } from '@/data/seo'
import { IMAGES } from '@/data/images'
import { faqs } from '@/data/faq'
import { breadcrumbSchema, faqSchema } from '@/lib/structuredData'
import { useWhatsApp } from '@/hooks/useWhatsApp'

const QUICK_LINKS = [
  { Icon: ShoppingBag, label: 'Product Information', to: '/products' },
  { Icon: Truck, label: 'Delivery & Ordering', to: '/checkout' },
  { Icon: ShieldCheck, label: 'Our Quality Standards', to: '/why-us' },
  { Icon: Users, label: 'Becoming a Distributor', to: '/become-a-distributor' },
]

export default function Faq() {
  const { chatSupport } = useWhatsApp()

  const jsonLd = useMemo(
    () => [
      faqSchema(faqs),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'FAQ', path: '/faq' },
      ]),
    ],
    [],
  )

  return (
    <>
      <Seo {...getSeo('/faq')} jsonLd={jsonLd} />

      <PageHero
        eyebrow="Got Questions?"
        title="Frequently Asked Questions"
        description="Find quick answers to common questions about Vas Ice Yoghurt — our products, ordering, delivery and partnerships."
        image={IMAGES.goodnessBowl}
        imageAlt="A bowl of Vas Ice Yoghurt topped with fresh berries"
        crumbs={[{ name: 'FAQ', path: '/faq' }]}
        actions={
          <Button to="/become-a-distributor">
            <Handshake size={18} /> Become a Distributor
          </Button>
        }
      />

      <section className="section">
        <div className="container split-layout">
          <Reveal>
            <aside className="quick-help">
              <h3 style={{ fontSize: '1.35rem' }}>Quick Help</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--body-text)' }}>
                Can&apos;t find what you&apos;re looking for? Here are some quick links:
              </p>

              {QUICK_LINKS.map(({ Icon, label, to }) => (
                <Link key={to} to={to} className="quick-help__item">
                  <span className="quick-help__icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  {label}
                  <ArrowRight size={18} className="quick-help__arrow" />
                </Link>
              ))}

              <hr className="hr-soft" />

              <button
                type="button"
                className="quick-help__item"
                onClick={() => chatSupport('I have a question about Vas Ice Yoghurt.')}
              >
                <span className="quick-help__icon" aria-hidden="true">
                  <MessageCircle size={19} />
                </span>
                Chat with us on WhatsApp
                <ArrowRight size={18} className="quick-help__arrow" />
              </button>
              <p style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                Instant support for orders, products and partnerships.
              </p>
            </aside>
          </Reveal>

          <Reveal delay={0.1}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <DistributorCTA
              title="Still Have a Question?"
              text="Our team is here to help. Reach out to us anytime and we will get back to you."
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
