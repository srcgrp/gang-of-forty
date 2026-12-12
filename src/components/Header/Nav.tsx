import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import type { Category } from '../../types'

interface NavProps {
  categories: Category[]
}

export default function Nav({
  categories,
}: NavProps): ReactNode {
  const findCategorySlug = (matcher: (value: string) => boolean): string =>
    categories.find(({ slug, name }) => matcher(`${slug} ${name}`.toLowerCase()))?.slug ?? ''

  const snackSlug = findCategorySlug((value) =>
    value.includes('snack') || value.includes('تنقل') || value.includes('شیرینی'),
  )
  const dairySlug = findCategorySlug((value) =>
    value.includes('dairy') || value.includes('لبنی'),
  )
  const drinksSlug = findCategorySlug((value) =>
    value.includes('drink') || value.includes('beverage') || value.includes('نوشید'),
  )
  const beautySlug = findCategorySlug((value) =>
    value.includes('cosmetic') || value.includes('beauty') || value.includes('hygiene') || value.includes('آرایشی') || value.includes('بهداشتی'),
  )

  return (
    <nav aria-label="منوی اصلی">
      <div className="nav-inner">
        <div className="categories-menu">
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded="false"
          >
            دسته‌بندی‌ها
          </button>
          <div className="categories-dropdown" role="menu">
            {categories.map((category) => (
              <Link
                key={category.id}
                to="/plp/$carouselId"
                params={{ carouselId: category.slug }}
                className="nav-link"
                role="menuitem"
              >
                <span aria-hidden="true">{category.emoji}</span> {category.name}
              </Link>
            ))}
          </div>
        </div>
        <Link className="nav-link" to="/" hash="categories">پیشنهادهای امروز</Link>
        <Link className="nav-link" to="/" hash="categories">تخفیفدار ها</Link>
        {dairySlug && <Link className="nav-link" to="/plp/$carouselId" params={{ carouselId: dairySlug }}>لبنیات</Link>}
        {snackSlug && <Link className="nav-link" to="/plp/$carouselId" params={{ carouselId: snackSlug }}>تنقلات</Link>}
        {drinksSlug && <Link className="nav-link" to="/plp/$carouselId" params={{ carouselId: drinksSlug }}>نوشیدنی</Link>}
        {beautySlug && <Link className="nav-link" to="/plp/$carouselId" params={{ carouselId: beautySlug }}>آرایشی و بهداشتی</Link>}
        <Link className="nav-link" to="." hash="footer">درباره‌ی ما</Link>
      </div>
    </nav>
  )
}
