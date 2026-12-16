import { Link } from "@tanstack/react-router";
import { useCatalog } from "../../hooks/useCatalog";
import CartPanel from "../CartPanel";

export default function CartPage() {
  const { state, retry } = useCatalog();
  return (
    <main className="cart-page">
      <Link className="page-back-link" to="/">بازگشت به خانه</Link>
      {state.status === "success" ? (
        <CartPanel products={state.products} offers={state.offers} stock={state.stock} />
      ) : state.status === "error" ? (
        <div role="alert"><p>{state.message}</p><button type="button" onClick={retry}>تلاش دوباره</button></div>
      ) : <p role="status">{state.status === "loading" ? "در حال بارگذاری..." : "محصولی موجود نیست."}</p>}
    </main>
  );
}
