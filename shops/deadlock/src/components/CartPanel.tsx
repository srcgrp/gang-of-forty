import { Link } from "@tanstack/react-router";
import type { Offer, Product, Stock } from "../types";
import { useCartStore } from "../hooks/useCartStore";
import { cartTotal } from "../features/cart/cartState";
import { productPrice } from "../shared/pricing";

type Props = { products: Product[]; offers: Offer[]; stock: Stock };

export default function CartPanel({ products, offers, stock }: Props) {
  const cart = useCartStore((state) => state.lines);
  const remove = useCartStore((state) => state.remove);
  const decrease = useCartStore((state) => state.decrease);
  const add = useCartStore((state) => state.addAvailable);
  const total = cartTotal(cart, products, offers);

  return (
    <aside className="cart-panel" aria-label="سبد خرید">
      <h2>سبد خرید</h2>
      {cart.length === 0 ? <p>سبد خرید شما خالی است.</p> : cart.map((line) => {
        const product = products.find((item) => item.id === line.productId);
        if (!product) return null;
        const available = stock.items[product.id] ?? 0;
        return (
          <div className="cart-row" key={line.productId}>
            <span>{product.name} · {(productPrice(product, offers) * line.quantity).toLocaleString("fa-IR")} تومان</span>
            <div className="cart-quantity">
              <button type="button" aria-label={`کم کردن ${product.name}`} onClick={() => decrease(product.id)}>−</button>
              <output aria-label="تعداد">{line.quantity.toLocaleString("fa-IR")}</output>
              <button type="button" aria-label={`زیاد کردن ${product.name}`} disabled={line.quantity >= available}
                onClick={() => add(product.id, available)}>+</button>
            </div>
            <button type="button" onClick={() => remove(line.productId)}>حذف</button>
          </div>
        );
      })}
      <p>جمع: {total.toLocaleString("fa-IR")} تومان</p>
      {cart.length > 0 && <Link className="page-back-link checkout-action" to="/checkout">ادامه تا تسویه‌حساب</Link>}
    </aside>
  );
}
