import { Outlet } from "@tanstack/react-router";
import { useThemeStore } from "../hooks/useThemeStore";
import Header from "./Header";
import Footer from "./Footer";
import CatalogProvider from "./CatalogProvider";

export default function Layout() {
  const theme = useThemeStore((state) => state.theme);
  return <CatalogProvider><div className="app" data-theme={theme}><Header /><div id="main-content" tabIndex={-1}><Outlet /></div><Footer /></div></CatalogProvider>;
}
