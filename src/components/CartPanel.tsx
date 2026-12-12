import type { ReactNode } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import type { Product } from '../types'
import { useCartStore } from '../hooks/useCartStore'

interface CartPanelProps {
  products: Product[]
}

export default function CartPanel({ products }: CartPanelProps): ReactNode {
  const isOpen = useLocation({
    select: (location) => location.hash === 'cart',
  })
  const lines = useCartStore((state) => state.lines)
  const addToCart = useCartStore((state) => state.add)
  const removeFromCart = useCartStore((state) => state.remove)
  const clearCart = useCartStore((state) => state.clear)
  const getTotal = useCartStore((state) => state.getTotal)

  if (!isOpen) return null

  const total = getTotal(products)

  return (
    <div id="cart" className="cart-panel open">
      <div className="cart-content">
        <Link to="." hash="" className="close-cart" aria-label="بستن سبد خرید">×</Link>
        <h2>سبد خرید</h2>
        {lines.length === 0 ? (
          <p>سبد خرید شما خالی است</p>
        ) : (
          <>
            <ul>
              {lines.map((line) => {
                const product = products.find((p) => p.id === line.productId)
                if (!product) return null
                const subtotal = product.price * line.quantity
                return (
                  <li className="cart-item" key={line.productId}>
                    <div className="cart-item-image" aria-hidden="true">{product.emoji}</div>
                    <div className="cart-item-details">
                      <span className="cart-item-name">{product.name} {product.unit}</span>
                      <strong>{product.price.toLocaleString('fa-IR')} تومان</strong>
                    </div>
                    <div className="cart-item-quantity" aria-label={`تعداد ${product.name}`}>
                      <button
                        type="button"
                        onClick={() => removeFromCart(line.productId)}
                        aria-label={`حذف ${product.name} از سبد`}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5" /></svg>
                      </button>
                      <span>{line.quantity.toLocaleString('fa-IR')}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(line.productId)}
                        aria-label={`افزودن یک ${product.name}`}
                      >+</button>
                    </div>
                    <span className="visually-hidden">جمع ردیف: {subtotal.toLocaleString('fa-IR')} تومان</span>
                  </li>
                )
              })}
            </ul>
            <div className="cart-summary">
              <p><span>جمع مبلغ سبد خرید:</span><strong>{total.toLocaleString('fa-IR')} تومان</strong></p>
              <div className="cart-summary-actions">
                <button type="button" className="cart-clear" onClick={clearCart}>حذف سبد خرید</button>
                <button type="button" className="cart-checkout">تکمیل خرید</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
