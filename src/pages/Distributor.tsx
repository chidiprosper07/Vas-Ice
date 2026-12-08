import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { toast } from 'sonner'
import { BadgePercent, Handshake, Megaphone, Send, TrendingUp, Truck } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageHero } from '@/components/layout/PageHero'
import { Accordion } from '@/components/accordion/Accordion'
import { getSeo } from '@/data/seo'
import { IMAGES } from '@/data/images'
import { distributorFaqs } from '@/data/faq'
import { breadcrumbSchema } from '@/lib/structuredData'
import { createZodResolver } from '@/lib/createZodResolver'
import { buildDistributorMessage } from '@/services/whatsapp'
import { useWhatsApp } from '@/hooks/useWhatsApp'

const BUSINESS_TYPES = [
  'Retailer',
  'Wholesaler',
  'Supermarket',
  'Distributor',
  'Reseller',
  'Other',
]

const OPPORTUNITIES = [
  {
    Icon: TrendingUp,
    title: 'Growing demand',
    text: 'Consumer demand for fresh, naturally cultured yoghurt keeps rising across Nigeria.',
  },
  {
    Icon: Truck,
    title: 'Reliable supply',
    text: 'Consistent production and carefully managed delivery so you can plan with confidence.',
  },
  {
    Icon: BadgePercent,
    title: 'Attractive margins',
    text: 'Competitive distributor pricing that rewards partners who grow with us.',
  },
  {
    Icon: Megaphone,
    title: 'Brand support',
    text: 'Brand assets and guidance to help you market Vas Ice Yoghurt in your area.',
  },
]

const STEPS = [
  { title: 'Apply', text: 'Complete the short application form with your business details.' },
  { title: 'Review', text: 'Our team reviews your enquiry and confirms next steps with you.' },
  { title: 'Agree', text: 'We align on pricing, quantities and delivery for your area.' },
  { title: 'Sell', text: 'Stock up, start selling and grow with ongoing brand support.' },
]

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  businessName: z.string().min(2, 'Please enter your business name'),
  email: z
    .string()
    .min(1, 'Please enter your email address')
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'),
  phone: z
    .string()
    .min(7, 'Enter a valid phone number')
    .regex(/^[0-9+()\-\s]+$/, 'Enter a valid phone number'),
  state: z.string().min(2, 'Please enter your state'),
  city: z.string().min(2, 'Please enter your city'),
  address: z.string().min(5, 'Please enter your business address'),
  businessType: z.string().min(1, 'Please select your type of business'),
  message: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function Distributor() {
  const { send } = useWhatsApp()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: createZodResolver<FormData>(schema),
    defaultValues: { businessType: '' },
  })

  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Become a Distributor', path: '/become-a-distributor' },
      ]),
    ],
    [],
  )

  const onSubmit = (data: FormData) => {
    const opened = send(buildDistributorMessage(data))
    if (opened) {
      toast.success('Thanks! WhatsApp has opened with your enquiry — just press send.')
      reset()
    }
  }

  const scrollToForm = () =>
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <>
      <Seo {...getSeo('/become-a-distributor')} jsonLd={jsonLd} />

      <PageHero
        eyebrow="Become a Distributor"
        title={
          <>
            Partner with Vas.
            <br />
            <span className="serif-accent">Grow with every bottle.</span>
          </>
        }
        description="Join a growing community of retailers, wholesalers and distributors bringing fresh, naturally cultured Vas Ice Yoghurt to more homes across Nigeria."
        image={IMAGES.distributor}
        imageAlt="A store owner arranging chilled Vas Ice Yoghurt bottles on a shelf"
        crumbs={[{ name: 'Become a Distributor', path: '/become-a-distributor' }]}
        actions={
          <Button size="lg" onClick={scrollToForm}>
            <Handshake size={18} /> Apply now
          </Button>
        }
      />

      {/* Opportunity */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            withRule
            eyebrow="The opportunity"
            title="Why Partner with Vas?"
            sub="Bring a product customers enjoy — and grow a business with dependable support behind you."
          />
          <div className="benefits">
            {OPPORTUNITIES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="benefit">
                  <span className="benefit__icon" aria-hidden="true">
                    <item.Icon size={26} />
                  </span>
                  <h3 className="benefit__title">{item.title}</h3>
                  <p className="benefit__text">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="notice" style={{ marginTop: 30, maxWidth: '72ch', marginInline: 'auto' }}>
            <strong>Placeholder:</strong> minimum order quantities, distributor pricing and
            agreement terms must be confirmed by Vas Ice Yoghurt before they are shown here.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="section section--blush">
        <div className="container">
          <SectionHeading
            center
            eyebrow="How it works"
            title="Becoming a Distributor in Four Steps"
          />
          <div className="steps">
            {STEPS.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <article className="step">
                  <span className="step__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__text">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Distributor FAQs */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Distributor FAQs"
            title="Good to Know Before You Apply"
          />
          <div style={{ maxWidth: 860, marginInline: 'auto' }}>
            <Accordion items={distributorFaqs} defaultOpenId={distributorFaqs[0].id} />
          </div>
        </div>
      </section>

      {/* Application form */}
      <section className="section section--beige" id="apply">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Apply"
            title="Distributor Application"
            sub="Fill in your details and we'll open WhatsApp so you can send your enquiry straight to our team."
          />
          <div style={{ maxWidth: 760, marginInline: 'auto' }}>
            <form className="checkout__form" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label className="field__label" htmlFor="d-fullName">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    id="d-fullName"
                    className="input"
                    autoComplete="name"
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <span className="field__error">{errors.fullName.message}</span>
                  )}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="d-businessName">
                    Business Name <span className="req">*</span>
                  </label>
                  <input
                    id="d-businessName"
                    className="input"
                    autoComplete="organization"
                    aria-invalid={errors.businessName ? 'true' : 'false'}
                    {...register('businessName')}
                  />
                  {errors.businessName && (
                    <span className="field__error">{errors.businessName.message}</span>
                  )}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="d-email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="d-email"
                    className="input"
                    type="email"
                    autoComplete="email"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    {...register('email')}
                  />
                  {errors.email && <span className="field__error">{errors.email.message}</span>}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="d-phone">
                    Phone <span className="req">*</span>
                  </label>
                  <input
                    id="d-phone"
                    className="input"
                    type="tel"
                    autoComplete="tel"
                    aria-invalid={errors.phone ? 'true' : 'false'}
                    {...register('phone')}
                  />
                  {errors.phone && <span className="field__error">{errors.phone.message}</span>}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="d-state">
                    State <span className="req">*</span>
                  </label>
                  <input
                    id="d-state"
                    className="input"
                    autoComplete="address-level1"
                    aria-invalid={errors.state ? 'true' : 'false'}
                    {...register('state')}
                  />
                  {errors.state && <span className="field__error">{errors.state.message}</span>}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="d-city">
                    City <span className="req">*</span>
                  </label>
                  <input
                    id="d-city"
                    className="input"
                    autoComplete="address-level2"
                    aria-invalid={errors.city ? 'true' : 'false'}
                    {...register('city')}
                  />
                  {errors.city && <span className="field__error">{errors.city.message}</span>}
                </div>

                <div className="field field--full">
                  <label className="field__label" htmlFor="d-address">
                    Business Address <span className="req">*</span>
                  </label>
                  <input
                    id="d-address"
                    className="input"
                    autoComplete="street-address"
                    aria-invalid={errors.address ? 'true' : 'false'}
                    {...register('address')}
                  />
                  {errors.address && <span className="field__error">{errors.address.message}</span>}
                </div>

                <div className="field field--full">
                  <label className="field__label" htmlFor="d-businessType">
                    Type of Business <span className="req">*</span>
                  </label>
                  <select
                    id="d-businessType"
                    className="select"
                    aria-invalid={errors.businessType ? 'true' : 'false'}
                    {...register('businessType')}
                  >
                    <option value="">Select an option</option>
                    {BUSINESS_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.businessType && (
                    <span className="field__error">{errors.businessType.message}</span>
                  )}
                </div>

                <div className="field field--full">
                  <label className="field__label" htmlFor="d-message">
                    Message <span className="text-muted">(optional)</span>
                  </label>
                  <textarea
                    id="d-message"
                    className="textarea"
                    placeholder="Tell us about your business, location and the volumes you're interested in."
                    {...register('message')}
                  />
                </div>
              </div>

              <Button type="submit" size="lg" block disabled={isSubmitting}>
                <Send size={18} /> Send Enquiry via WhatsApp
              </Button>
              <p style={{ fontSize: '0.84rem', color: 'var(--muted)', textAlign: 'center' }}>
                Your details are only used to prepare your WhatsApp enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
