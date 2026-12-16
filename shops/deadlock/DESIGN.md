# Herman Shop — React Design

## Component tree

```text
App (RouterProvider)
└── Layout
    ├── Header (search, theme, cart link)
    ├── Outlet
    │   ├── HomePage (categories, countdown, product rows)
    │   ├── PlpPage (search results and sorting)
    │   ├── ProductPage (product details)
    │   ├── CartPage (cart quantities and checkout link)
    │   └── CheckoutPage (buyer form)
    └── Footer
```

`ProductGrid` renders memoized `ProductCard` components. The cards select only
the cart action they need; changing cart lines updates the header and cart
panel without subscribing every card to the cart.

## Routes

| URL | Page |
|---|---|
| `#/` | Home, categories, offers and demo countdown |
| `#/plp/$carouselId` | Product list; `sort` and `q` are stored in the URL |
| `#/product/$productId` | Product details |
| `#/cart` | Cart quantities, removal and total |
| `#/checkout` | Buyer form and order confirmation |
| Other URLs | Not found page |

TanStack Router uses hash history so these routes also work on static hosting.

## Data flow

- `CatalogProvider` shares the catalog between the header and pages.
  `useCatalogRequest` loads and validates products, stock, offers and optional
  home banners through `src/api/`. Retry starts the requests again if loading fails.
- `src/features/products/catalog.ts` filters by search text and sorts by the
  discounted price. `src/shared/pricing.ts` calculates the price used in the
  card, cart and order.
- `useCartStore` updates quantities up to the available stock and saves cart
  lines through `src/storage/cartStorage.ts` in local storage.
- Checkout checks the buyer fields and current stock, focuses the first invalid
  field, and saves the demo order through `src/storage/orderStorage.ts`. After
  a successful save it clears the cart and returns home. Orders are stored only
  in the current browser; there is no server or payment integration.
- The demo countdown keeps its deadline in session storage, so a refresh does
  not reset it. It can be restarted after it ends.
- Home banners and promotions use the shop API and link to matching categories.
