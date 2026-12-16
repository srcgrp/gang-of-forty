import type { CartLine, Offer, Product } from "../types";
import { productPrice } from "../shared/pricing";

type Buyer = { name: string; mobile: string; address: string };
const ORDER_KEY = "deadlock-orders";

export function saveOrder(buyer: Buyer, lines: CartLine[], products: Product[], offers: Offer[]): boolean {
  const items = lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ ...line, name: product.name, price: productPrice(product, offers) }] : [];
  });
  if (items.length !== lines.length || items.length === 0) return false;
  const order = {
    id: Date.now().toString(36),
    createdAt: new Date().toISOString(),
    buyer,
    items,
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  };
  try {
    const saved = localStorage.getItem(ORDER_KEY);
    const previous: unknown = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(previous)) return false;
    localStorage.setItem(ORDER_KEY, JSON.stringify([...previous, order]));
    return true;
  } catch {
    return false;
  }
}
