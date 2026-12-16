import type { Offer, Product } from "../types";

export function calculateDiscountedPrice(
  price: number,
  percent: number,
): number {
  return Math.round(((100 - percent) * price) / 100);
}

export function productPrice(product: Product, offers: Offer[]): number {
  const offer = offers.find((item) => item.productId === product.id);
  return offer ? calculateDiscountedPrice(product.price, offer.percent) : product.price;
}
