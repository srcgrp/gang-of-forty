## تمرین هفته ششم: سوپرمارکت چندصفحه‌ای

در هفته پنجم سوپرمارکت شما React شد: کامپوننت‌ها، State در `App`، داده از `api/` در یک `useEffect` و سبدی که در `storage/` ذخیره می‌شود. ولی هنوز یک صفحه است: هر کاروسل صفحه اصلی فقط چند محصول نشان می‌دهد و راهی برای دیدن «همه» نیست، و همه State در `App` جمع شده و با props پایین می‌رود.

**این هفته فروشگاه چند صفحه می‌شود و State مشترک از `App` بیرون می‌آید.** دو ابزار تازه که در کلاس فقط معرفی شدند، این‌جا با قطعه‌کد آماده استفاده می‌شوند:

- ابزار **Zustand** برای State مشترک: یک store بیرون از درخت React که هر کامپوننت فقط تکه‌ای را که لازم دارد از آن می‌خواند. تم (روشن و تیره) حتما با Zustand است؛ برای سبد خرید بین Zustand و `useContext` + `useReducer` درس ۲ انتخاب با خودتان است.
- ابزار **TanStack Router** برای مسیرها: صفحه اصلی، و یک صفحه فهرست محصولات (PLP، Product Listing Page) برای هر کاروسل. مسیرها نوع دارند: اشتباه تایپی در آدرس یک لینک، خطای TypeScript است.

این تمرین درس‌های هفته ششم را کنار هم می‌گذارد: State مشترک (درس ۲)، `memo` و selector (درس ۳)، هوک سفارشی (درس ۴)، مسیریابی (درس ۵) و React DevTools (درس ۶). فرم و `useRef` (درس ۱) در امتیاز اضافه است.

**تمرکز این تمرین روی مسیرها و State است، نه ظاهر.** برای PLP همان `ProductCard` هفته قبل را دوباره به کار ببرید و وقت را صرف طراحی تازه نکنید؛ برای تم هم دو سه متغیر رنگ کافی است.

**این تمرین دو سطح دارد:**

- **سطح قبولی (۱۰۰ امتیاز):** گام‌های ۰ تا ۶.
- **امتیاز اضافه (تا ۴۵ امتیاز):** چهار بخش مستقل در انتهای این فایل؛ هر کدام را جدا انجام دهید و امتیازش را بگیرید.

**گام‌ها به ترتیب انجام شوند.** بعد از هر گام صفحه در `npm run dev` کار کند و `npm run check` بدون خطا باشد؛ هر گام یک Commit جدا.

### قبل از شروع

- همه دستورها داخل پوشه سوپرمارکت خودتان اجرا می‌شوند (`cd shops/<slug>`)، مگر جایی که گفته شده از ریشه مخزن.
- آخرین نسخه مخزن را بگیرید و مطمئن شوید پروژه هفته پنجم سالم است: `npm install`، `npm run check`، `npm run lint` و `npm run dev`.
- افزونه React DevTools را روی مرورگرتان نصب کنید (درس ۶)؛ در گام ۵ لازم است.

**ساختار پوشه شما در پایان تمرین:**

```text
shops/<slug>/
  shop.json  package.json  style.css        ← گام ۰ و ۱
  DESIGN.md                                 ← گام ۶
  src/
    types.ts  api/  storage/  cart/  catalog/ …   ← هفته ۴
    hooks/
      useThemeStore.ts                      ← گام ۱
      useCartStore.ts  (یا useCart.ts + CartProvider.tsx)   ← گام ۲
      useCatalog.ts                         ← گام ۳
    components/
      Layout.tsx  Header.tsx  ThemeToggle.tsx  ProductCard.tsx  CarouselRow.tsx …
      pages/
        HomePage.tsx  PlpPage.tsx  NotFound.tsx   ← گام ۴
    App.tsx                                 ← گام ۴: فقط مسیرها
    main.tsx
```

## گام ۰: آماده‌سازی

```sh
npm i @tanstack/react-router zustand
```

- **فایل `shop.json`:** `{ "week": 6 }`. از این هفته CI قانون `lint` را هم اجرا می‌کند.
- **اسکریپت lint** در `package.json`: `"lint": "oxlint src --deny-warnings"`. هر هشدار حالا خطا حساب می‌شود.
- **نسخه‌ها:** هر دو کتابخانه با React 19 و Node 20.19 به بالا کار می‌کنند.

## گام ۱: تم با Zustand

**چرا Zustand؟** با `useContext` باید Provider بسازید و هر کامپوننتی که context را می‌خواند، با هر تغییرش render می‌شود. Zustand یک store بیرون از React است؛ Provider ندارد و هر کامپوننت با یک **selector** فقط تکه‌ای را می‌خواند که لازم دارد، و فقط وقتی همان تکه عوض شود render می‌شود.

فایل `src/hooks/useThemeStore.ts`:

```ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark'   // یا در types.ts
type ThemeState = { theme: Theme; toggle: () => void }

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggle: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
    }),
    { name: '<slug>-theme' },   // کلید ذخیره؛ تم بعد از Refresh می‌ماند
  ),
)
```

- **خواندن با selector:** `const theme = useThemeStore((s) => s.theme)` و `const toggle = useThemeStore((s) => s.toggle)`. هیچ‌وقت کل store را بدون selector نخوانید (`useThemeStore()`): آن‌وقت کامپوننت با هر تغییری render می‌شود.
- **دکمه تم:** یک کامپوننت `ThemeToggle` در `Header` که `toggle` را صدا می‌زند و برچسبش با تم عوض می‌شود.
- **اعمال تم:** روی یک `div` دور کل صفحه، نه روی `document`. این `div` در گام ۴ همان `Layout` است: `<div className="app" data-theme={theme}>`. قانون معماری مخزن به لایه `hooks/` اجازه `document` نمی‌دهد، و این راه ساده‌تر هم هست.
- **استایل:** فقط متغیرهای رنگ؛ بقیه CSS از همین متغیرها استفاده کند:

```css
.app { --bg: #ffffff; --text: #1d1d1f; --card: #f2f3f5; background: var(--bg); color: var(--text); }
.app[data-theme='dark'] { --bg: #16181d; --text: #e8eaf0; --card: #252a33; }
```

## گام ۲: سبد خرید مشترک (درس ۲)

سبد از `App` بیرون می‌آید تا همه صفحه‌ها (و `Header`) آن را بخوانند، **بدون اینکه از کامپوننت‌های وسط prop رد شود.** یکی از دو راه را انتخاب کنید و در `DESIGN.md` بنویسید چرا:

**راه الف، Zustand (پیشنهادی):** فایل `src/hooks/useCartStore.ts`. تابع‌های خالص `cart/` هفته چهارم همان‌طور استفاده می‌شوند و ذخیره هنوز فقط از راه `storage/` است:

```ts
import { create } from 'zustand'
import { addToCart, removeFromCart } from '../cart/cart'
import { loadCart, saveCart } from '../storage/cart'
import type { CartLine } from '../types'

type CartState = { lines: CartLine[]; add: (id: number) => void; remove: (id: number) => void }

export const useCartStore = create<CartState>()((set) => ({
  lines: loadCart(),
  add: (id) => set((s) => ({ lines: addToCart(s.lines, id) })),
  remove: (id) => set((s) => ({ lines: removeFromCart(s.lines, id) })),
}))

useCartStore.subscribe((s) => saveCart(s.lines))   // بعد از هر تغییر ذخیره کن
```

**راه ب، `useContext` + `useReducer`:** همان شکل درس ۲: `cartReducer` با Union اکشن‌ها در `cart/`، و دو فایل `src/hooks/useCart.ts` (context و هوک) و `src/hooks/CartProvider.tsx` (فقط کامپوننت). ذخیره در یک Effect داخل `CartProvider`.

در هر دو راه:

- **تعداد و جمع** حساب می‌شوند، State نیستند: `const count = useCartStore((s) => cartCount(s.lines))`.
- **کامپوننت‌ها** فقط چیزی را که لازم دارند می‌خوانند: `ProductCard` فقط `add`، `Header` فقط تعداد.
- **هیچ prop سبدی** از `App` یا کامپوننت‌های وسط رد نمی‌شود.

## گام ۳: هوک داده (درس ۴)

بارگذاری داده‌ها (همان Effect هفته پنجم با `LoadState` و پرچم `ignore`) از `App` به یک هوک سفارشی می‌رود: `src/hooks/useCatalog.ts` که `LoadState<Catalog>` برمی‌گرداند (`Catalog` شامل محصولات، تخفیف‌ها و کاروسل‌های `home.json`، یا هر چه صفحه‌های شما لازم دارند). هر صفحه آن را صدا می‌زند: `const state = useCatalog()`.

- **فایل `App.tsx`** دیگر هیچ `useState` و `useEffect` ندارد؛ در گام ۴ فقط مسیرها را تعریف می‌کند.
- **محاسبه محصولات هر کاروسل** یک تابع خالص در `catalog/` است، نه کد داخل کامپوننت: مثلا `carouselProducts(catalog, carouselId)` که برای کاروسل `offers` محصولات تخفیف‌دار و برای کاروسل دسته‌ای محصولات همان `categoryId` را برمی‌گرداند، و برای id ناشناخته `null`.

## گام ۴: مسیرها با TanStack Router (درس ۵)

**دو صفحه لازم است:**

- **صفحه اصلی** `/`: همان کاروسل‌های `home.json` (هر کاروسل حداکثر چند محصول)، و کنار عنوان هر کاروسل یک لینک «مشاهده همه (۱۰)».
- **صفحه PLP** `/plp/$carouselId`: عنوان کاروسل، تعداد، همه محصولاتش با همان `ProductCard`، و یک لینک بازگشت به خانه. برای id ناشناخته (`#/plp/nothing`) پیغام «این فهرست پیدا نشد»، نه صفحه سفید.
- **صفحه ناپیدا:** برای هر آدرس دیگر (`#/nowhere`) یک `NotFound`.

اگر صفحه اصلی شما به‌جای کاروسل، فهرست دسته‌ها دارد، PLP را برای دسته بسازید: `/plp/$slug` با `slug` از `categories.json`.

**تعریف مسیرها در `App.tsx`:** قانون معماری مخزن فقط به `App.tsx` و `main.tsx` اجازه می‌دهد صفحه‌ها را import کنند، پس مسیرها همین‌جاست (و فایل جدا مثل `router.tsx` رد می‌شود):

```tsx
import { createHashHistory, createRootRoute, createRoute, createRouter, RouterProvider } from '@tanstack/react-router'
import Layout from './components/Layout'
import HomePage from './components/pages/HomePage'
import NotFound from './components/pages/NotFound'
import PlpPage from './components/pages/PlpPage'

const rootRoute = createRootRoute({ component: Layout, notFoundComponent: NotFound })
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: HomePage })
const plpRoute = createRoute({ getParentRoute: () => rootRoute, path: '/plp/$carouselId', component: PlpPage })

const routeTree = rootRoute.addChildren([homeRoute, plpRoute])
const router = createRouter({ routeTree, history: createHashHistory() })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router   // به همه فایل‌ها می‌گوید چه مسیرهایی هست: لینک‌ها نوع می‌گیرند
  }
}

export default function App() {
  return <RouterProvider router={router} />
}
```

- **چرا `createHashHistory`؟** فروشگاه‌ها فایل‌های ثابت روی سرورند (درس ۵): آدرس‌ها شکل `#/plp/dairy` دارند و Refresh روی هر صفحه کار می‌کند.
- **صفحه `Layout`:** `div` تم (گام ۱)، `Header` و `<Outlet />` (از `@tanstack/react-router`). صفحه هر مسیر جای `Outlet` می‌نشیند.
- **لینک‌ها** با `Link` همین کتابخانه، و پارامتر جدا داده می‌شود:

```tsx
<Link to="/plp/$carouselId" params={{ carouselId: carousel.id }}>مشاهده همه</Link>
```

- **خواندن پارامتر در PLP**، بدون import کردن `App.tsx` (وگرنه import دوری می‌شود):

```tsx
const { carouselId } = useParams({ from: '/plp/$carouselId' })
```

- **آزمایش کنید:** یک بار عمدا بنویسید `to="/plp/$carouselID"` و `npm run check` را ببینید (`TS2820 … Did you mean '/plp/$carouselId'?`). این همان «مسیرهای نوع‌دار» TanStack است. بعد درستش کنید.
- **هر صفحه** در `src/components/pages/`، و هیچ فایلی بیشتر از ۷۰ خط.

## گام ۵: React DevTools و تمیزکاری (درس ۶)

- **در تب ⚛️ Components** صفحه PLP را باز کنید و `PlpPage` را انتخاب کنید: پارامتر مسیر و `LoadState` را در hooks ببینید. یکی از `ProductCard`ها را انتخاب کنید: props آن را ببینید.
- **در تب ⚛️ Profiler** (با تنظیم «Record why each component rendered») ضبط کنید، یک محصول به سبد اضافه کنید، و ضبط را متوقف کنید. تصویر commit را در Pull Request بگذارید و بنویسید کدام کامپوننت‌ها render شدند و چرا.
- **همه بررسی‌ها:**

```sh
npm run check      # نوع‌ها: بدون خطا
npm run lint       # بدون هشدار
npm run build      # dist/ ساخته شود
npm run preview    # روی #/plp/<id> صفحه را Refresh کنید: همان صفحه، با همان تم و همان سبد

# از ریشه مخزن:
node scripts/check-shop.mjs <slug>
```

## گام ۶: DESIGN.md به‌روز

سه بخش جدید:

1. **مسیرها:** یک جدول با ستون‌های «آدرس»، «صفحه» و «داده از کجا» (مثلا `/plp/$carouselId` → `PlpPage` → `useCatalog` + `carouselProducts`).
2. **جدول Storeها:** برای تم و سبد: کجا تعریف شده، چه چیزی در آن است، چه کسی عوضش می‌کند، کجا ذخیره می‌شود. برای سبد بنویسید کدام راه (Zustand یا context + reducer) و چرا.
3. **درخت کامپوننت‌ها برای هر صفحه:** `Layout` → `Header` / `Outlet` → صفحه → …

## امتیاز اضافه

هر بخش مستقل است و امتیاز جدا دارد (حداکثر ۴۵):

1. **صفحه محصول (۱۰ امتیاز):** مسیر `/product/$productId`. عنوان هر `ProductCard` یک `Link` به آن است؛ صفحه نام، واحد، قیمت و دکمه «افزودن به سبد» دارد. پارامتر رشته است: `Number(productId)` و پیدا کردن محصول؛ id ناشناخته پیغام «محصول پیدا نشد» می‌دهد.

2. **مرتب‌سازی با search params (۱۰ امتیاز):** PLP دو لینک «پیش‌فرض» و «ارزان‌ترین» دارد و ترتیب در آدرس است (`#/plp/dairy?sort=price`)؛ Refresh و Back ترتیب را نگه می‌دارند. TanStack پارامترهای جستجو را هم مثل داده لبه بررسی می‌کند:

```tsx
validateSearch: (search: Record<string, unknown>): { sort: 'default' | 'price' } => ({
  sort: search.sort === 'price' ? 'price' : 'default',
}),
```

این را به `createRoute` مسیر PLP اضافه کنید، در صفحه با `useSearch({ from: '/plp/$carouselId' })` بخوانید و لینک‌ها را با `search={{ sort: 'price' }}` بسازید. مرتب‌سازی یک تابع خالص در `catalog/` است. (آزمایش: `search={{ sort: 'cheap' }}` خطای TypeScript می‌دهد.)

3. **کمترین render (۱۰ امتیاز، درس‌های ۳ و ۶):** `ProductCard` با `memo`، و همه خواندن‌ها از store با selector. در Profiler، افزودن یک محصول به سبد فقط `Header` (و فرزندانش) را render کند؛ هیچ `ProductCard` و هیچ صفحه‌ای. تصویر commit را در Pull Request بگذارید. اگر راه ب (context) را انتخاب کرده‌اید، توضیح دهید چرا با context همه کارت‌ها render می‌شوند و چطور حلش کردید.

4. **فرم تسویه (۱۵ امتیاز، درس ۱):** مسیر `/checkout` با لینک از `Header`. فرم controlled با نام، موبایل و نشانی؛ خطاها هنگام render از State حساب می‌شوند و فقط بعد از اولین submit نمایش داده می‌شوند؛ با `useRef` روی اولین فیلد غلط focus می‌شود. سفارش درست: سبد خالی می‌شود و با `useNavigate()` به خانه برمی‌گردد: `navigate({ to: '/', replace: true })`. هر input یک `<label htmlFor>` دارد.

## قوانین و تحویل

**قوانین**

- فقط فایل‌های پوشه `shops/<slug>/` خودتان تغییر کنند. پوشه `api/`، `scripts/` و فایل‌های ریشه مخزن را تغییر ندهید.
- پوشه‌های `node_modules/` و `dist/` و فایل‌های `.env.*.local` Commit نشوند.
- **ممنوع:** `any`، `as` (به جز `as const`)، `!` و `@ts-ignore`؛ کامنت‌های خاموش‌کننده lint هم.
- هیچ خطا یا هشداری در Console، `npm run check` و `npm run lint` دیده نشود.
- هر گام یک Commit جدا داشته باشد.

**تحویل**

یک Branch با نام `feat/<slug>-w6-routes` بسازید و یک Pull Request به مخزن Gang of Forty ارسال کنید. توضیح Pull Request شامل این موارد باشد:

1. **سطح و امتیاز اضافه:** چک‌لیست Definition of Done را کپی کنید و موارد انجام‌شده را علامت بزنید.
2. **خروجی کامل** `node scripts/check-shop.mjs <slug>`.
3. برای سبد کدام راه را انتخاب کردید، Zustand یا context + reducer؟ چرا؟
4. فرق `useThemeStore()` و `useThemeStore((s) => s.theme)` چیست؟
5. چرا مسیرها در `App.tsx` تعریف شدند و صفحه‌ها پارامتر را با `useParams({ from })` می‌خوانند؟
6. تصویر Profiler از گام ۵، و آدرس یک صفحه PLP که بعد از Refresh سالم می‌ماند.

## معیار انجام (Definition of Done)

**سطح قبولی (۱۰۰ امتیاز)**

- ☐ فایل `shop.json` با `"week": 6`؛ `@tanstack/react-router` و `zustand` نصب؛ اسکریپت `"lint": "oxlint src --deny-warnings"`
- ☐ تم با Zustand در `src/hooks/useThemeStore.ts` با `persist`؛ دکمه تم در `Header`؛ تم روی `div` دور صفحه با `data-theme` و متغیرهای CSS؛ تم بعد از Refresh می‌ماند
- ☐ سبد خرید در یک store (Zustand) یا context + reducer؛ با تابع‌های خالص `cart/`؛ ذخیره فقط از راه `storage/` (یا `persist`)؛ هیچ prop سبدی از کامپوننت‌های وسط رد نمی‌شود؛ تعداد و جمع حساب می‌شوند
- ☐ بارگذاری داده در هوک `useCatalog` (یا هم‌ارزش) در `src/hooks/`؛ `App.tsx` هیچ `useState` و `useEffect` ندارد
- ☐ مسیریابی با TanStack Router، `createHashHistory` و `Register`؛ مسیرهای `/`، `/plp/$carouselId` (یا `/plp/$slug`) و صفحه NotFound؛ `Layout` با `Outlet`
- ☐ لینک «مشاهده همه» برای هر کاروسل؛ PLP با `useParams({ from })`، همه محصولات با همان `ProductCard`؛ id ناشناخته پیغام می‌دهد
- ☐ صفحه‌ها در `src/components/pages/`؛ هیچ فایلی بیشتر از ۷۰ خط
- ☐ با Refresh روی `#/plp/<id>` در `npm run preview` همان صفحه را با همان تم و سبد نشان می‌دهد؛ Back و Forward کار می‌کنند
- ☐ بررسی‌ها: `npm run check` و `npm run lint` بدون خطا و هشدار؛ `npm run build` موفق؛ Console تمیز
- ☐ خروجی `node scripts/check-shop.mjs <slug>` همه ✅
- ☐ فایل `DESIGN.md` با جدول مسیرها، Storeها و درخت کامپوننت‌های هر صفحه؛ تصویر Profiler در Pull Request

**امتیاز اضافه (تا ۴۵ امتیاز)**

- ☐ صفحه محصول `/product/$productId` با لینک از هر کارت و پیغام برای id ناشناخته (۱۰)
- ☐ مرتب‌سازی PLP با `validateSearch` و `?sort=price`؛ Refresh و Back ترتیب را نگه می‌دارند (۱۰)
- ☐ کمترین render: `memo` و selector؛ افزودن به سبد فقط `Header` را render می‌کند، با تصویر Profiler (۱۰)
- ☐ فرم تسویه `/checkout`: controlled، خطاهای حساب‌شده، focus با `useRef`، خالی شدن سبد و `navigate` به خانه (۱۵)
