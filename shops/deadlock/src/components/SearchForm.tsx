import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useCatalog } from "../hooks/useCatalog";
import { filterAndSortProducts } from "../features/products/catalog";

export default function SearchForm() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const { state } = useCatalog();
  const navigate = useNavigate();
  const suggestions = state.status === "success" && query.trim()
    ? filterAndSortProducts(state.products, state.offers, query, "default").slice(0, 5)
    : [];
  const expanded = open && !!query.trim();

  function showResults(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    setOpen(false);
    setActive(-1);
    void navigate({ to: "/plp/$carouselId", params: { carouselId: "all" },
      search: { sort: "default", ...(term ? { q: term } : {}) } });
  }

  function selectProduct(id: number) {
    setQuery("");
    setOpen(false);
    setActive(-1);
    void navigate({ to: "/product/$productId", params: { productId: String(id) } });
  }

  return (
    <form className="search" role="search" onSubmit={showResults}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { setOpen(false); setActive(-1); } }}>
      <label className="sr-only" htmlFor="search-box">جستجوی محصول</label>
      <input id="search-box" type="search" role="combobox" value={query} autoComplete="off"
        aria-expanded={expanded} aria-controls={expanded ? "search-suggestions" : undefined}
        aria-autocomplete="list" aria-activedescendant={expanded && active >= 0 ? `suggestion-${active}` : undefined}
        onFocus={() => setOpen(true)}
        onChange={(event) => { setQuery(event.target.value); setOpen(true); setActive(-1); }}
        onKeyDown={(event) => {
          if (event.key === "Escape") { setOpen(false); setActive(-1); }
          const selected = suggestions[active];
          if (event.key === "Enter" && expanded && selected) {
            event.preventDefault();
            selectProduct(selected.id);
          }
          if ((event.key === "ArrowDown" || event.key === "ArrowUp") && suggestions.length) {
            event.preventDefault();
            setOpen(true);
            setActive((previous) => event.key === "ArrowDown"
              ? (previous + 1) % suggestions.length
              : previous <= 0 ? suggestions.length - 1 : previous - 1);
          }
        }} placeholder="جستجوی محصول..." />
      <button type="submit" className="search-btn" aria-label="جستجو">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="16.5" y1="16.5" x2="22" y2="22" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      {expanded && <div className="search-suggestions">
        <ul id="search-suggestions" role="listbox" aria-label="پیشنهاد محصولات">
          {suggestions.map((product, index) => <li key={product.id} id={`suggestion-${index}`}
            role="option" aria-selected={index === active} onMouseDown={(event) => event.preventDefault()}
            onClick={() => selectProduct(product.id)}>{product.emoji} {product.name}</li>)}
        </ul>
        {suggestions.length === 0 && <p role="status">محصولی پیدا نشد.</p>}
      </div>}
    </form>
  );
}
