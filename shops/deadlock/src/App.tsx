import {
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import HomePage from "./components/pages/HomePage";
import NotFound from "./components/pages/NotFound";
import PlpPage from "./components/pages/PlpPage";
import ProductPage from "./components/pages/ProductPage";
import CartPage from "./components/pages/CartPage";
import CheckoutPage from "./components/pages/CheckoutPage";

const rootRoute = createRootRoute({ component: Layout, notFoundComponent: NotFound });
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage });
const plpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/plp/$carouselId",
  component: PlpPage,
  validateSearch: (search: Record<string, unknown>): { sort: "default" | "price"; q?: string } => ({
    sort: search.sort === "price" ? "price" : "default",
    ...(typeof search.q === "string" && search.q.trim() ? { q: search.q.trim() } : {}),
  }),
});
const productRoute = createRoute({ getParentRoute: () => rootRoute, path: "/product/$productId", component: ProductPage });
const cartRoute = createRoute({ getParentRoute: () => rootRoute, path: "/cart", component: CartPage });
const checkoutRoute = createRoute({ getParentRoute: () => rootRoute, path: "/checkout", component: CheckoutPage });
const routeTree = rootRoute.addChildren([homeRoute, plpRoute, productRoute, cartRoute, checkoutRoute]);
const router = createRouter({ routeTree, history: createHashHistory() });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
