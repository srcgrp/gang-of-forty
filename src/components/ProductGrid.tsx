import type { ReactNode } from 'react'
import type { Product, Stock } from '../types'
import ProductCard from './ProductCard'

interface ProductGridProps {
  products: Product[]
  onAddToCart: (productId: number) => void
  stock: Stock
}

export default function ProductGrid({ products, onAddToCart, stock }: ProductGridProps): ReactNode {
  return (
    <div className="products" tabIndex={0}>
        {products.map((product) => (
        <ProductCard key={product.id} product={product} stock={stock} onAdd={onAddToCart} />
      ))}
    </div>
  )
}
