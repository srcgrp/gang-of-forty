import type { ReactNode } from 'react'

export default function HeroBanner(): ReactNode {
  return (
    <div className="banner01 hero-entrance">
      <picture>
        <source media="(max-width: 680px)" srcSet="/hero-mobile.webp" />
        <img
          id="banner01"
          src="/hero-desktop.webp"
          alt="بنر اسپیس مارکت"
          width="1920"
          height="600"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="banner01-copy">
        <h1 className="banner01-content">
          تازه، سریع، <span>از خود فضا!</span>
        </h1>
        <p className="banner01-sub">
          خرید روزانه با طعم یک ماجراجویی فضایی
        </p>
      </div>
    </div>
  )
}
