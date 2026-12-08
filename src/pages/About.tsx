import { useMemo } from 'react'
import { Gem, Handshake, Heart, Leaf, ShieldCheck } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageHero } from '@/components/layout/PageHero'
import { TestimonialCarousel } from '@/components/testimonials/TestimonialCarousel'
import { DistributorCTA } from '@/components/cta/DistributorCTA'
import { getSeo } from '@/data/seo'
import { IMAGES } from '@/data/images'
import { testimonials } from '@/data/testimonials'
import { breadcrumbSchema } from '@/lib/structuredData'

const PILLARS = [
  { Icon: ShieldCheck, label: 'Probiotic Goodness' },
  { Icon: Leaf, label: 'Quality Ingredients' },
  { Icon: Gem, label: 'Premium Quality' },
  { Icon: Heart, label: 'Naturally Delicious' },
]

export default function About() {
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
    [],
  )

  return (
    <>
      <Seo {...getSeo('/about')} jsonLd={jsonLd} />

      <PageHero
        eyebrow="About Vas Ice Yoghurt"
        title={
          <>
            Our Story
            <br />
            <span className="serif-accent">Goodness in every bottle.</span>
          </>
        }
        description="Vas Ice Yoghurt was born out of a simple belief — that everyone deserves delicious, nutritious and refreshing yoghurt, made from quality ingredients."
        image={IMAGES.aboutStory}
        imageAlt="A family sharing glasses of creamy Vas Ice Yoghurt with fresh fruit"
        crumbs={[{ name: 'About', path: '/about' }]}
        actions={
          <Button to="/become-a-distributor">
            <Handshake size={18} /> Become a Distributor
          </Button>
        }
      />

      {/* Who we are */}
      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <img
              src={IMAGES.goodnessBowl}
              alt="A bowl of creamy Vas Ice Yoghurt topped with fresh strawberries and blueberries"
              loading="lazy"
              width={560}
              height={420}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 18,
                left: 18,
                width: 96,
                height: 96,
                borderRadius: '50%',
                background: 'var(--white)',
                border: '2px solid var(--wine-700)',
                display: 'grid',
                placeItems: 'center',
                textAlign: 'center',
                boxShadow: 'var(--sh-md)',
                padding: 8,
              }}
            >
              <span>
                <strong
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.35rem',
                    color: 'var(--wine-800)',
                    lineHeight: 1,
                  }}
                >
                  100%
                </strong>
                <small
                  style={{
                    fontSize: '0.6rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-700)',
                    fontWeight: 700,
                  }}
                >
                  Natural
                </small>
              </span>
            </span>
          </Reveal>

          <Reveal className="split__body" delay={0.1}>
            <span className="eyebrow eyebrow--rule">Who we are</span>
            <h2>A Healthier, Happier You with Vas Ice Yoghurt</h2>
            <p className="lead">
              At Vas, we are passionate about good nutrition and great taste. Our yoghurt is
              carefully crafted using quality ingredients, with live cultures to support your
              everyday wellness.
            </p>
            <p>
              From our creamy texture to our delightful flavours, Vas Ice Yoghurt is more than just
              a snack — it is a small, delicious step towards a healthier, happier you.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                gap: 16,
                marginTop: 8,
              }}
            >
              {PILLARS.map(({ Icon, label }) => (
                <div key={label} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
                  <span className="icon-pill" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span
                    style={{
                      textAlign: 'center',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--ink)',
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section--blush">
        <div className="container">
          <SectionHeading
            center
            withRule
            eyebrow="What our customers say"
            title="Real People. Real Satisfaction."
            sub="Don't just take our word for it. Here's what our valued customers have to say:"
          />
          <TestimonialCarousel testimonials={testimonials} />
          <p className="notice" style={{ marginTop: 26, maxWidth: '70ch', marginInline: 'auto' }}>
            <strong>Placeholder:</strong> these reviews are illustrative sample content. Approved,
            genuine customer feedback must be supplied before launch.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <DistributorCTA
              title="Join the Vas Family Today!"
              text="Experience the goodness of Vas Ice Yoghurt — fresh, natural and made with care."
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
