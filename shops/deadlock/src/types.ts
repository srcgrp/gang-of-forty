export type Product = {
  id: number;
  categoryId: number;
  name: string;
  emoji: string;
  unit: string;
  price: number;
  tags: string[];
};
export type CartLine = { productId: number; quantity: number };

export type Category = {
  id: number;
  slug: string;
  name: string;
  emoji: string;
  color: string;
};
export type Offer = { productId: number; percent: number; label: string };
export type Stock = { updatedAt: string; items: Record<string, number> };
export const API_FILES = ["products", "offers", "stock", "home"] as const;
export type ApiFile = (typeof API_FILES)[number];

export type ProductCard = Pick<Product, "emoji" | "name" | "price" | "unit">;

export type ShopLink = {
  label: string;
  href: string;
};

export type ScheduleItem = {
  days: string;
  time: string;
};

export type HomeBanner = { title: string; text: string; emoji: string; cta: ShopLink };
export type HomePromo = { text: string; emoji: string; color: string; href: string };
export type HomeContent = { hero: HomeBanner; side: HomeBanner; promos: HomePromo[] };

export type Shop = {
  name: string;
  slogan: string;
  owner: string;
  city: string;
  phone: string;
  hours: {
    open: string;
    close: string;
  };

  deliveryFee: number;
  freeDeliveryOver: number;
  currency: string;
  notice: string;
  about: string;
  address: string;
  schedule: ScheduleItem[];
  menu: ShopLink[];
  help: ShopLink[];
  copyright: string;
};

export type Catalog = {
  products: Product[];
  stock: Stock;
  offers: Offer[];
  home?: HomeContent | null;
};

export type LoadState<T> =
  | { status: "loading" }
  | ({ status: "success" } & T)
  | { status: "empty" }
  | { status: "error"; message: string };
