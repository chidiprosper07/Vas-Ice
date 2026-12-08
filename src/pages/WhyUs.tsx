import { useMemo } from 'react'
import { Check, Handshake } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BenefitCard } from '@/components/ui/BenefitCard'
import { PageHero } from '@/components/layout/PageHero'
import { TestimonialCarousel } from '@/components/testimonials/TestimonialCarousel'
import { CertificationSection } from '@/components/sections/CertificationSection'
import { DistributorCTA } from '@/components/cta/DistributorCTA'
import { getSeo } from '@/data/seo'
import { IMAGES } from '@/data/images'
import { benefits } from '@/data/benefits'
import { testimonials } from '@/data/testimonials'
import { breadcrumbSchema } from '@/lib/structuredData'

const QUALITY_POINTS = [
  'Approved by NAFDAC (details pending confirmation)',
  'Certified by SON (certification details pending)',
  'Produced under strict hygiene standards',
]

export default function WhyUs() {
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Why Us', path: '/why-us' },
      ]),
    ],
    [],
  )

  return (
    <>
      <Seo {...getSeo('/why-us')} jsonLd={jsonLd} />

      <PageHero
        eyebrow="Why Choose Vas?"
        title={
          <>
            More Than Just Yoghurt.
            <br />
            <span className="serif-accent">A Healthier Choice.</span>
          </>
        }
        description="At Vas Ice Yoghurt, we are committed to delivering nutritious, delicious and refreshing yoghurt, made from the finest ingredients."
        image={IMAGES.heroBottles}
        imageAlt="Bottles of Vas Ice Yoghurt in strawberry, natural plain and vanilla bean flavours"
        crumbs={[{ name: 'Why Us', path: '/why-us' }]}
        actions={
          <Button to="/become-a-distributor">
            <Handshake size={18} /> Become a Distributor
          </Button>
        }
      />

      {/* Key advantages */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            withRule
            eyebrow="Our Key Advantages"
            title="Why Vas Stands Out"
            sub="Thoughtfully made, so you can enjoy every bottle with confidence."
          />
          <div className="benefits">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.id} delay={index * 0.06}>
                <BenefitCard benefit={benefit} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment / freshness */}
      <section className="section section--blush">
        <div className="container split">
          <Reveal className="split__media">
            <img
              src={IMAGES.freshnessBowl}
              alt="A bowl of thick, creamy Vas Ice Yoghurt with fresh strawberry slices and blueberries"
              loading="lazy"
              width={560}
              height={420}
            />
          </Reveal>
          <Reveal className="split__body" delay={0.1}>
            <span className="eyebrow eyebrow--pill">Our Commitment</span>
            <h2>Freshness You Can Trust</h2>
            <p className="lead">
              We maintain strict quality control from production to packaging, ensuring that every
              bottle of Vas Ice Yoghurt is fresh, safe and nourishing for you and your family.
            </p>
            <ul className="split__list">
              {QUALITY_POINTS.map((point) => (
                <li key={point}>
                  <span className="split__list-icon" aria-hidden="true">
                    <Check size={15} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="notice">
              <strong>Placeholder:</strong> certification numbers and approved NAFDAC / SON artwork
              must be supplied by the business before these claims are published as verified.
            </p>
          </Reveal>
        </div>
      </section>

      <CertificationSection />

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            withRule
            eyebrow="What our customers say"
            title="Real People. Real Satisfaction."
            sub="Don't just take our word for it. Here's what our valued customers have to say:"
          />
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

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
