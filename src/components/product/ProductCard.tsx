import { ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { formatNaira } from '@/lib/format'
import { useCart } from '@/hooks/useCart'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()

  return (
    <article className="product-card">
      <div className="product-card__media">
        {product.badge && <span className="tag product-card__tag">{product.badge}</span>}
        <img
          src={product.image}
          alt={`${product.name} — ${product.unit}`}
          loading="lazy"
          decoding="async"
          width={400}
          height={500}
        />
      </div>

      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__desc">{product.shortDescription}</p>

      <div className="product-card__foot">
        <span className="price">
          {formatNaira(product.price)}
          <span className="price__unit">{product.unit}</span>
        </span>
        <Button
          size="sm"
          onClick={() => addItem(product)}
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag size={16} /> Add to Cart
        </Button>
      </div>
    </article>
  )
}
