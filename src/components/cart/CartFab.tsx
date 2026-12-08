import { ShoppingBag } from 'lucide-react'
import { formatNaira } from '@/lib/format'
import { useCart } from '@/hooks/useCart'

export function CartFab() {
  const { itemCount, subtotal, openCart, isOpen } = useCart()

  if (isOpen) return null

  return (
    <button
      type="button"
      className="cart-fab"
      onClick={openCart}
      aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
    >
      <ShoppingBag size={20} />
      <span>Your Cart</span>
      <span className="cart-fab__count">{itemCount}</span>
      {itemCount > 0 && <span className="cart-fab__total">{formatNaira(subtotal)}</span>}
    </button>
  )
}
