import { Link } from "@tanstack/react-router";
import { CAROUSELS } from "../catalog/carousels";
import type { HomeContent } from "../types";

function categoryFor(href: string): string | undefined {
  const id = href.replace(/^#/, "");
  if (id === "fruits") return "produce";
  return CAROUSELS.find((category) => category.id === id)?.id;
}

export function HomeBanners({ home }: { home: HomeContent }) {
  return <section className="home-banners" aria-label="پیشنهادهای فروشگاه">
    {[home.hero, home.side].map((banner) => {
      const category = categoryFor(banner.cta.href);
      return <article className="home-banner" key={banner.title}>
        <div><h2>{banner.title}</h2><p>{banner.text}</p>
          {category && <Link to="/plp/$carouselId" params={{ carouselId: category }} search={{ sort: "default" }}>
            {banner.cta.label}
          </Link>}
        </div><span aria-hidden="true">{banner.emoji}</span>
      </article>;
    })}
  </section>;
}

export function HomePromos({ home }: { home: HomeContent }) {
  return <section className="home-promos" aria-label="پیشنهادهای کوتاه">
    {home.promos.map((promo) => {
      const category = categoryFor(promo.href);
      return category && <Link key={promo.href} to="/plp/$carouselId" params={{ carouselId: category }} search={{ sort: "default" }}>
        <span aria-hidden="true">{promo.emoji}</span> {promo.text}
      </Link>;
    })}
  </section>;
}
