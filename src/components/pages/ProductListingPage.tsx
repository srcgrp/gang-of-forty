import type { ReactNode } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import type { Offer } from '../../types'
import { getProductsForCarousel } from '../../catalog/carousel'
import { useCatalogContext } from '../../context/CatalogContext'
import { useCartStore } from '../../hooks/useCartStore'
import ProductCard from '../ProductCard'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useSearchContext } from '../../context/SearchContext'
import { matchesSearch } from '../../catalog/search'

const route = getRouteApi('/plp/$carouselId')

export default function ProductListingPage(): ReactNode {
  const { carouselId } = route.useParams()
  const catalog = useCatalogContext()
  const { query } = useSearchContext()
  const addToCart = useCartStore((state) => state.add)
  const revealRef = useScrollReveal<HTMLElement>()
  const categoryProducts = getProductsForCarousel(catalog, carouselId)

  if (!categoryProducts) return <p>این فهرست پیدا نشد</p>
  const products = query.trim()
    ? categoryProducts.filter((product) => {
      return matchesSearch(query, product.name, product.unit)
    })
    : categoryProducts

  const carousel = catalog.carousels.find((item) => item.id === carouselId)
  const category = catalog.categories.find((item) => item.slug === carouselId)
  const offers: Offer[] =
    carousel?.source === 'offers' || category ? catalog.offers : []
  const findOffer = (productId: number): Offer | undefined =>
    offers.find((offer) => offer.productId === productId)

  return (
    <section ref={revealRef} className="section product-listing-page scroll-reveal">
      <div className="section-title">
        <h2>{query.trim() ? `نتایج جست‌وجو برای «${query}»` : `${carousel?.emoji ?? category?.emoji} ${carousel?.title ?? category?.name}`}</h2>
      </div>
      {products.length > 0 ? <div className="products product-listing-grid" tabIndex={0}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            offer={findOffer(product.id)}
            stock={catalog.stock}
            onAdd={addToCart}
          />
        ))}
      </div> : <p role="status">محصولی با این مشخصات پیدا نشد.</p>}
    </section>
  )
}
