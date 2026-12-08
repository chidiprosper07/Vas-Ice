import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatNaira } from '@/lib/format'
import { useCart } from '@/hooks/useCart'
import { useScrollLock } from '@/hooks/useScrollLock'
import { Button } from '@/components/ui/Button'

const EASE = [0.22, 1, 0.36, 1] as const

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isOpen,
    closeCart,
    increment,
    decrement,
    removeItem,
  } = useCart()
  const navigate = useNavigate()

  useScrollLock(isOpen)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  const goToCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            className="cart-scrim"
            aria-label="Close cart"
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <div className="cart-drawer__head">
              <span className="cart-drawer__title">
                <ShoppingBag size={20} /> Your Cart
                <span>
                  ({itemCount} item{itemCount === 1 ? '' : 's'})
                </span>
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={closeCart}
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cart-drawer__body">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <span className="cart-empty__icon" aria-hidden="true">
                    <ShoppingBag size={30} />
                  </span>
                  <h3>Your cart is empty</h3>
                  <p>Add a few of our delicious yoghurts to get started.</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      closeCart()
                      navigate('/products')
                    }}
                  >
                    Browse products
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <article className="cart-line" key={item.product.id}>
                    <div className="cart-line__img">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        loading="lazy"
                        width={68}
                        height={82}
                      />
                    </div>
                    <div>
                      <h4 className="cart-line__name">{item.product.name}</h4>
                      <p className="cart-line__price">
                        {formatNaira(item.product.price)} · {item.product.unit}
                      </p>
                    </div>
                    <div className="cart-line__actions">
                      <div className="qty">
                        <button
                          type="button"
                          onClick={() => decrement(item.product.id)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                        >
                          <Minus size={15} />
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => increment(item.product.id)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-line__remove"
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-drawer__foot">
                <div className="cart-total">
                  <div className="cart-total__row">
                    <span>Subtotal</span>
                    <span>{formatNaira(subtotal)}</span>
                  </div>
                  <div className="cart-total__row">
                    <span>Delivery</span>
                    <span>Confirmed on order</span>
                  </div>
                  <div className="cart-total__row cart-total__row--grand">
                    <span>Total</span>
                    <span>{formatNaira(subtotal)}</span>
                  </div>
                </div>
                <Button block onClick={goToCheckout}>
                  Proceed to Checkout
                </Button>
                <Button variant="outline" block onClick={closeCart}>
                  Continue shopping
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
