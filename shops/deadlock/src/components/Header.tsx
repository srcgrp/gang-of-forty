import { Link, useNavigate } from "@tanstack/react-router";
import { useCartStore } from "../hooks/useCartStore";
import ThemeToggle from "./ThemeToggle";
import SearchForm from "./SearchForm";
const LINKS = [
  { label: "دسته‌بندی‌ها", hash: "categories" },
  { label: "پیشنهاد ویژه", hash: "offers" },
  { label: "محصولات", hash: "all" },
  { label: "تماس با ما", hash: "contact" },
];

export default function Header() {
  const navigate = useNavigate();
  const cartCount = useCartStore((state) =>
    state.lines.reduce((count, line) => count + line.quantity, 0),
  );
  return (
    <>
      <a href="#main-content" className="skip-link" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content")?.focus();
      }}>پرش به محتوای اصلی</a>
      <header>
        <div className="info-nav">🎁 با خرید ۲ محصول یکی هدیه بگیر 🎁</div>
        <div className="logo-container">
          <Link to="/" className="logo">
            <svg viewBox="0 0 100 70" className="logo-mark" aria-hidden="true">
              <circle cx="66" cy="20" r="14" className="sun" />
              <polygon points="2,66 38,14 74,66" className="mountain-back" />
              <polygon points="30,66 62,22 98,66" className="mountain-front" />
            </svg>
            <span className="logo-words">
              <strong className="logo-text">HERMAN SHOP</strong>
              <span className="logo-sub">GEAR FOR A WILDER LIFE</span>
            </span>
          </Link>
          <SearchForm />
          <ThemeToggle />
          <Link to="/cart" className="cart" aria-label="سبد خرید">
            <span className="btn-icon" aria-hidden="true">🛒</span>
            <span className="btn-text">سبد خرید</span>
            <span className="cart-count">{cartCount.toLocaleString("fa-IR")}</span>
          </Link>
        </div>
        <nav className="main-nav" aria-label="منوی اصلی">
          {LINKS.map((link) => <Link key={link.hash} to="/" onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            void navigate({ to: "/" }).then(() => {
              window.requestAnimationFrame(() => document.getElementById(link.hash)?.scrollIntoView({ behavior: "smooth" }));
            });
          }}>{link.label}</Link>)}
        </nav>
      </header>
    </>
  );
}
