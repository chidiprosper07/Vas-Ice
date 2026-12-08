import { ProductCard } from './ProductCard'
import { Reveal } from '@/components/ui/Reveal'
import type { Product } from '@/types'

interface ProductGridProps {
  products: Product[]
  columns?: 3 | 4
}

export function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  return (
    <div className={`product-grid${columns === 3 ? ' product-grid--3' : ''}`}>
      {products.map((product, index) => (
        <Reveal key={product.id} delay={Math.min(index * 0.06, 0.3)}>
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  )
}
