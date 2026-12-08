import { useMemo } from 'react'
import { ArrowRight, Handshake, Leaf, ShieldCheck, Sparkles } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BenefitCard } from '@/components/ui/BenefitCard'
import { ProductGrid } from '@/components/product/ProductGrid'
import { Accordion } from '@/components/accordion/Accordion'
import { CertificationSection } from '@/components/sections/CertificationSection'
import { DistributorCTA } from '@/components/cta/DistributorCTA'
import { getSeo } from '@/data/seo'
import { products } from '@/data/products'
import { benefits } from '@/data/benefits'
import { homeFaqs } from '@/data/faq'
import { IMAGES } from '@/data/images'
import { organizationSchema, websiteSchema } from '@/lib/structuredData'

const featured = products.slice(0, 4)

export default function Home() {
  const jsonLd = useMemo(() => [organizationSchema(), websiteSchema()], [])

  return (
    <>
      <Seo {...getSeo('/')} jsonLd={jsonLd} />

      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <span className="eyebrow eyebrow--pill">Nigerian yoghurt, freshly made</span>
            <h1 className="hero__title">
              Fresh Probiotic.
              <br />
              Naturally Cultured.
              <span className="serif-accent">Vas Ice Yoghurt</span>
            </h1>
            <p className="hero__copy lead">
              Creamy, delicious and packed with goodness — the perfect treat for you and your
              family. Made with care, every single day.
            </p>
            <div className="hero__actions">
              <Button size="lg" to="/become-a-distributor">
                <Handshake size={19} /> Become a Distributor
              </Button>
              <Button size="lg" variant="outline" to="/products">
                Explore Products
              </Button>
            </div>
            <div className="hero__trust">
              <span>
                <Leaf size={17} aria-hidden="true" /> Naturally cultured
              </span>
              <span>
                <ShieldCheck size={17} aria-hidden="true" /> Quality ingredients
              </span>
              <span>
                <Sparkles size={17} aria-hidden="true" /> Proudly Nigerian
              </span>
            </div>
          </div>

          <div className="hero__media">
            <img
              src={IMAGES.hero}
              alt="Three bottles of Vas Ice Yoghurt in strawberry, natural plain and vanilla bean flavours"
              width={720}
              height={540}
            />
            <div className="hero__stamp" aria-hidden="true">
              <span>
                <strong>Naturally</strong>
                <small>Cultured</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            withRule
            eyebrow="Our favourite flavours"
            title="Deliciously Yours"
            sub="Explore a few of the flavours our customers reach for again and again."
          />
          <ProductGrid products={featured} />
          <div className="center" style={{ marginTop: 34 }}>
            <Button variant="outline" size="lg" to="/products">
              View All Products <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Goodness in every spoon */}
      <section className="section section--blush">
        <div className="container split">
          <Reveal className="split__media">
            <img
              src={IMAGES.goodnessBowl}
              alt="A bowl of creamy Vas Ice Yoghurt topped with fresh strawberries and blueberries"
              loading="lazy"
              width={560}
              height={420}
            />
          </Reveal>
          <Reveal className="split__body" delay={0.1}>
            <span className="eyebrow eyebrow--rule">Our story</span>
            <h2>Goodness in Every Spoon</h2>
            <p className="lead">
              Enjoy the perfect blend of taste and nutrition with Vas Ice Yoghurt — a healthy
              choice for every moment of the day, from breakfast to an afternoon treat.
            </p>
            <div className="hero__actions" style={{ marginBottom: 0 }}>
              <Button to="/about">
                Our Story <ArrowRight size={17} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose Vas */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Why choose Vas?"
            title="More Than Just Yoghurt"
            sub="Thoughtfully made, so you can enjoy every bottle with confidence."
          />
          <div className="benefits">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.id} delay={index * 0.06}>
                <BenefitCard benefit={benefit} />
              </Reveal>
            ))}
          </div>
          <div className="center" style={{ marginTop: 34 }}>
            <Button variant="outline" to="/why-us">
              Learn More <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      <CertificationSection />

      {/* FAQ preview */}
      <section className="section">
        <div className="container">
          <div className="split-layout">
            <Reveal>
              <span className="eyebrow eyebrow--pill">Got questions?</span>
              <h2 style={{ margin: '14px 0 12px' }}>Everything you need to know</h2>
              <p className="lead" style={{ marginBottom: 22 }}>
                Quick answers about our products, ordering and delivery. If you need anything else,
                our team is a message away.
              </p>
              <Button variant="outline" to="/faq">
                View FAQs <ArrowRight size={17} />
              </Button>
            </Reveal>
            <Reveal delay={0.1}>
              <Accordion items={homeFaqs} defaultOpenId={homeFaqs[0].id} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Distributor CTA */}
      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <DistributorCTA />
          </Reveal>
        </div>
      </section>
    </>
  )
}
