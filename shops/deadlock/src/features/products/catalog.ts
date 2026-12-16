import type { Offer, Product } from "../../types";
import { productPrice } from "../../shared/pricing";

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/‌/g, " ");
}

export function filterAndSortProducts(products: Product[], offers: Offer[], query: string, sort: "default" | "price"): Product[] {
  const term = normalize(query);
  const matching = term ? products.filter((product) =>
    normalize([product.name, product.unit, ...product.tags].join(" ")).includes(term),
  ) : products;
  return sort === "price"
    ? [...matching].sort((a, b) => productPrice(a, offers) - productPrice(b, offers) || a.id - b.id)
    : matching;
}
