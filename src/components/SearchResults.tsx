import type { ReactNode } from 'react'
import type { Catalog } from '../catalog/carousel'
import { matchesSearch } from '../catalog/search'
import { useCartStore } from '../hooks/useCartStore'
import ProductCard from './ProductCard'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface SearchResultsProps {
  catalog: Catalog
  query: string
}

export default function SearchResults({ catalog, query }: SearchResultsProps): ReactNode {
  const addToCart = useCartStore((state) => state.add)
  const revealRef = useScrollReveal<HTMLElement>()
  const products = catalog.products.filter((product) =>
    matchesSearch(query, product.name, product.unit),
  )

  return (
    <section ref={revealRef} className="section product-listing-page scroll-reveal">
      <div className="section-title">
        <h2>نتایج جست‌وجو برای «{query}»</h2>
      </div>
      {products.length > 0 ? (
        <div className="products product-listing-grid" tabIndex={0}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              offer={catalog.offers.find((offer) => offer.productId === product.id)}
              stock={catalog.stock}
              onAdd={addToCart}
            />
          ))}
        </div>
      ) : (
        <p role="status">محصولی با این مشخصات پیدا نشد.</p>
      )}
    </section>
  )
}
