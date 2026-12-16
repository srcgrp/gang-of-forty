import type { ReactNode } from "react";
import { CatalogContext, useCatalogRequest } from "../hooks/useCatalog";

export default function CatalogProvider({ children }: { children: ReactNode }) {
  const catalog = useCatalogRequest();
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}
