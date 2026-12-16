import { createContext, useContext, useEffect, useState } from "react";
import { getJSON, isHome, isOffer, isProduct, isStock } from "../api/api";
import { keepValid } from "../api/validation";
import type { Catalog, LoadState } from "../types";

export function useCatalogRequest() {
  const [state, setState] = useState<LoadState<Catalog>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    const home = getJSON("home").then((value) => isHome(value) ? value : null).catch(() => null);
    Promise.all([getJSON("products"), getJSON("stock"), getJSON("offers"), home])
      .then(([rawProducts, rawStock, rawOffers, homeContent]) => {
        const products = keepValid(rawProducts, isProduct, "products");
        const offers = keepValid(rawOffers, isOffer, "offers");
        if (!isStock(rawStock)) throw new Error("داده موجودی معتبر نیست.");
        if (ignore) return;
        if (products.length === 0) {
          setState({ status: "empty" });
          return;
        }
        setState({ status: "success", products, stock: rawStock, offers, home: homeContent });
      })
      .catch((error: unknown) => {
        if (ignore) return;
        console.error("بارگذاری اطلاعات فروشگاه ناموفق بود:", error);
        setState({
          status: "error",
          message: error instanceof Error ? error.message : "خطای ناشناخته",
        });
      });

    return () => { ignore = true; };
  }, [attempt]);

  const retry = () => {
    setState({ status: "loading" });
    setAttempt((value) => value + 1);
  };

  return { state, retry };
}

export const CatalogContext = createContext<ReturnType<typeof useCatalogRequest> | null>(null);

export function useCatalog() {
  const catalog = useContext(CatalogContext);
  if (!catalog) throw new Error("Catalog provider is missing");
  return catalog;
}
