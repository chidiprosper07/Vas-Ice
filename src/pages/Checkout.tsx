import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronRight, Send, ShoppingBag, Trash2 } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { formatNaira } from '@/lib/format'
import { useCart } from '@/hooks/useCart'
import { createZodResolver } from '@/lib/createZodResolver'
import { buildOrderMessage } from '@/services/whatsapp'
import { useWhatsApp } from '@/hooks/useWhatsApp'

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .min(7, 'Enter a valid phone number')
    .regex(/^[0-9+()\-\s]+$/, 'Enter a valid phone number'),
  address: z.string().min(5, 'Please enter your delivery address'),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { send } = useWhatsApp()
  const [sent, setSent] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: createZodResolver<FormData>(schema) })

  const onSubmit = (data: FormData) => {
    const opened = send(buildOrderMessage(data, items, subtotal))
    if (opened) {
      setSent(true)
      toast.success('WhatsApp has opened with your order — press send to confirm.')
    }
  }

  return (
    <>
      <Seo
        title="Checkout"
        description="Review your Vas Ice Yoghurt order and send it to our team on WhatsApp for confirmation."
        path="/checkout"
      />

      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span style={{ display: 'inline-flex', gap: 8 }}>
              <ChevronRight size={14} className="breadcrumb__sep" aria-hidden="true" />
              <Link to="/checkout">Checkout</Link>
            </span>
          </nav>

          <h1 style={{ margin: '16px 0 10px' }}>Checkout</h1>
          <p className="lead">
            Review your order, add your delivery details, then send it straight to us on WhatsApp.
            We&apos;ll confirm availability, delivery and payment with you directly.
          </p>

          {items.length === 0 ? (
            <div className="empty" style={{ marginTop: 32 }}>
              <span className="empty__icon" aria-hidden="true">
                <ShoppingBag size={30} />
              </span>
              <h2>Your cart is empty</h2>
              <p>Add a few of our delicious yoghurts to get started.</p>
              <Button to="/products">Browse products</Button>
            </div>
          ) : sent ? (
            <div className="order-summary" style={{ marginTop: 32, maxWidth: 620 }}>
              <span className="empty__icon" aria-hidden="true" style={{ marginBottom: 6 }}>
                <CheckCircle2 size={30} />
              </span>
              <h2>Order sent</h2>
              <p style={{ color: 'var(--body-text)' }}>
                Your order details have been prepared in WhatsApp. Once you&apos;ve sent the message
                and we&apos;ve confirmed it with you, you can clear your cart.
              </p>
              <div className="hero__actions" style={{ marginBottom: 0 }}>
                <Button
                  onClick={() => {
                    clearCart()
                    setSent(false)
                    toast.success('Cart cleared.')
                  }}
                >
                  <Trash2 size={17} /> Clear cart
                </Button>
                <Button variant="outline" to="/products">
                  Continue shopping
                </Button>
              </div>
            </div>
          ) : (
            <div className="checkout" style={{ marginTop: 32 }}>
              <form className="checkout__form" onSubmit={handleSubmit(onSubmit)} noValidate>
                <h2 style={{ fontSize: '1.35rem' }}>Delivery details</h2>
                <div className="form-grid">
                  <div className="field field--full">
                    <label className="field__label" htmlFor="c-fullName">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      id="c-fullName"
                      className="input"
                      autoComplete="name"
                      aria-invalid={errors.fullName ? 'true' : 'false'}
                      {...register('fullName')}
                    />
                    {errors.fullName && (
                      <span className="field__error">{errors.fullName.message}</span>
                    )}
                  </div>

                  <div className="field field--full">
                    <label className="field__label" htmlFor="c-phone">
                      Phone Number <span className="req">*</span>
                    </label>
                    <input
                      id="c-phone"
                      className="input"
                      type="tel"
                      autoComplete="tel"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      {...register('phone')}
                    />
                    {errors.phone && <span className="field__error">{errors.phone.message}</span>}
                  </div>

                  <div className="field field--full">
                    <label className="field__label" htmlFor="c-address">
                      Delivery Address <span className="req">*</span>
                    </label>
                    <textarea
                      id="c-address"
                      className="textarea"
                      autoComplete="street-address"
                      style={{ minHeight: 96 }}
                      aria-invalid={errors.address ? 'true' : 'false'}
                      {...register('address')}
                    />
                    {errors.address && (
                      <span className="field__error">{errors.address.message}</span>
                    )}
                  </div>

                  <div className="field field--full">
                    <label className="field__label" htmlFor="c-notes">
                      Order Notes <span className="text-muted">(optional)</span>
                    </label>
                    <textarea
                      id="c-notes"
                      className="textarea"
                      style={{ minHeight: 96 }}
                      placeholder="Preferred delivery time, landmark, or anything else we should know."
                      {...register('notes')}
                    />
                  </div>
                </div>

                <Button type="submit" size="lg" block disabled={isSubmitting}>
                  <Send size={18} /> Send Order via WhatsApp
                </Button>
              </form>

              <aside className="order-summary">
                <h2 style={{ fontSize: '1.35rem' }}>Order Summary</h2>
                {items.map((item) => (
                  <div className="order-summary__row" key={item.product.id}>
                    <span>
                      {item.product.name} <span className="text-muted">× {item.quantity}</span>
                    </span>
                    <strong>{formatNaira(item.product.price * item.quantity)}</strong>
                  </div>
                ))}
                <hr className="hr-soft" />
                <div className="order-summary__row">
                  <span>Subtotal</span>
                  <strong>{formatNaira(subtotal)}</strong>
                </div>
                <div className="order-summary__row">
                  <span>Delivery</span>
                  <strong>Confirmed on order</strong>
                </div>
                <div className="order-summary__row cart-total__row--grand">
                  <span>Total</span>
                  <span>{formatNaira(subtotal)}</span>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                  Delivery fees are confirmed by our team on WhatsApp based on your location.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
