## تمرین هفته پنجم: سوپرمارکت با React

در هفته چهارم سوپرمارکت شما لایه‌بندی شد: `types.ts`، `api/`، `storage/`، پوشه‌های قانون، `ui/` و `main.ts`. ولی صفحه هنوز با دست ساخته می‌شود: `ui/` عنصرها را می‌سازد، و بعد از هر تغییر، `main.ts` باید یادش باشد کدام قسمت صفحه را دوباره بکشد.

**این هفته `ui/` و `main.ts` جای خود را به React می‌دهند.** بقیه لایه‌ها (`types.ts`، `api/`، `storage/` و قانون‌ها) تقریباً دست نمی‌خورند؛ این همان سودِ لایه‌بندی هفته قبل است.

این تمرین فقط درس‌های هفته پنجم را تمرین می‌کند: JSX و کامپوننت‌ها (درس ۱)، `useState` (درس ۲)، props و `key` (درس ۳)، `useEffect` (درس ۴) و گرفتن داده (درس ۵).

**این تمرین دو سطح دارد:**

- **سطح قبولی (حداقل تحویل):** گام‌های ۰ تا ۶. صفحه همان کارهای هفته قبل را انجام می‌دهد (به جز جستجو، که امتیازی است)، ولی با React.
- **امتیاز اضافه:** «فروشگاه زنده» در انتهای این فایل.

**گام‌ها به ترتیب انجام شوند.** بعد از هر گام صفحه باید در `npm run dev` کار کند و `npm run check` بدون خطا باشد؛ هر گام را جداگانه Commit کنید تا در Pull Request مسیر کارتان دیده شود.

### قبل از شروع

- همه دستورها داخل پوشه سوپرمارکت خودتان اجرا می‌شوند (`cd shops/<slug>`)، مگر جایی که گفته شده از ریشه مخزن.
- آخرین نسخه مخزن را بگیرید و مطمئن شوید پروژه هفته چهارم سالم است: `npm install`، `npm run check` و `npm run dev`.
- بررسی معماری این هفته با نسخه مخزن انجام می‌شود، نه با `check-arch.mjs` صفحه Learn هفته ۴ (آن نسخه React را نمی‌شناسد). از ریشه مخزن: `node scripts/check-arch.mjs shops/<slug>/src`.

**ساختار پوشه شما در پایان تمرین** (`ui/` و `main.ts` در گام ۵ حذف می‌شوند):

```text
shops/<slug>/
  index.html  shop.json  package.json     ← گام ۰
  tsconfig.json  vite.config.ts           ← گام ۰
  .oxlintrc.json                          ← گام ۰
  .env.development  .env.production
  DESIGN.md                               ← گام ۶
  src/
    types.ts  api/  storage/  cart/ …     ← هفته ۴
    components/                           ← گام ۱ و ۲
    App.tsx                               ← گام ۳ تا ۵
    main.tsx                              ← گام ۰
```

## گام ۰: React در همان پروژه

پروژه جدید نسازید؛ React را به همین پروژه اضافه کنید:

```sh
npm i react react-dom
npm i -D @vitejs/plugin-react @types/react @types/react-dom oxlint
```

- **`vite.config.ts`:** `import react from '@vitejs/plugin-react'` و `plugins: [react()]`. مقدار `base: './'` و پراکسی `/api` را نگه دارید.
- **`tsconfig.json`:** خط `"jsx": "react-jsx"` را به `compilerOptions` اضافه کنید. بقیه گزینه‌های هفته چهارم می‌مانند.
- **`package.json`:** اسکریپت `"lint": "oxlint src"` را اضافه کنید (فقط `src`؛ وگرنه فایل‌های ساخته‌شده `dist/` هم بررسی می‌شوند).
- **`.oxlintrc.json`** کنار `package.json`، همان فایل قالب react-ts خود Vite:

```json
{
  "plugins": ["react", "typescript", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

- **`index.html`:** `<head>` (و `lang="fa" dir="rtl"` و متای author) همان بماند. داخل `<body>` فقط این دو خط باشد؛ همه HTML صفحه در گام ۱ به کامپوننت‌ها منتقل می‌شود (فعلاً جایی کپی‌اش کنید):

```html
<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>
```

- **هشدار:** `index.html` قالب Vite را کپی نکنید. آن فایل `<meta charset="UTF-8" />` دارد و بررسی HTML مخزن (`html-validate`) عنصرهای خالی بسته‌شده با `/>` را قبول نمی‌کند. در HTML بنویسید `<meta charset="UTF-8">`؛ در JSX بستن با `/>` لازم است.
- **`shop.json`:** `{ "week": 5 }`
- **`src/main.tsx`:** قالب Vite این‌جا `!` دارد که در این دوره ممنوع است. این نسخه را بنویسید:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import '../style.css'

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
```

(اگر `style.css` شما جای دیگری است یا در `index.html` لینک شده، خط import آن را مطابقش عوض کنید یا بردارید.)

- **`src/App.tsx`** فعلاً فقط: `export default function App() { return <h1>سلام React</h1> }`

`npm run dev` باید همین عنوان را نشان دهد و `npm run check` بدون خطا باشد. `ui/` و `main.ts` قدیمی هنوز هستند ولی دیگر اجرا نمی‌شوند؛ در گام ۵ پاکشان می‌کنید.

## گام ۱: کامپوننت‌ها (درس ۱)

HTML صفحه (همانی که از `index.html` برداشتید و همان چیزی که `ui/` می‌ساخت) را به کامپوننت تبدیل کنید. هر کامپوننت یک فایل در `src/components/` با `export default function Name`:

- حداقل این پنج کامپوننت: `Header`، `CategoryNav`، `ProductGrid`، `ProductCard`، `CartPanel` (و هر چه لازم دارید: `Footer`، `Hero`، `OfferBadge`، `Price`، …)
- `App` آن‌ها را کنار هم می‌گذارد؛ `ProductGrid` از `ProductCard` ساخته می‌شود.
- قانون‌های JSX: `className` به‌جای `class`، هر تگ بسته (`<img />`)، `style` به‌صورت شیء، یک والد یا Fragment.
- عددها با `toLocaleString('fa-IR')` یا تابع قیمت هفته چهارم خودتان.

فعلاً داده واقعی نداریم: در `App.tsx` یک آرایه کوچک ثابت (`const SAMPLE: Product[] = […]`) با سه یا چهار محصول بنویسید. در گام ۳ حذفش می‌کنید.

## گام ۲: props، لیست‌ها و key (درس ۳)

- props هر کامپوننت نوع داشته باشد: `type ProductCardProps = { product: Product; onAdd: (id: number) => void }`. نوع داده‌ها از `types.ts` با `import type` بیاید؛ نوع تکراری ننویسید.
- props را در پارامتر Destructure کنید: `function ProductCard({ product, onAdd }: ProductCardProps)`.
- لیست‌ها با `.map` و `key` پایدار از داده: `key={p.id}`. **ممنوع:** `key={index}` و `Math.random()`.
- هر چیزی که هر کارت لازم دارد (موجودی، تخفیف) را داخل `.map` حساب کنید و به‌صورت prop بدهید. prop اختیاری با `?`.
- کامپوننت‌ها props را تغییر نمی‌دهند؛ اتفاق‌ها (کلیک «افزودن»، انتخاب دسته) با یک callback prop به بالا گزارش می‌شوند.

## گام ۳: State و re-render (درس ۲)

همه State در `App` است و از آن‌جا با props پایین می‌رود:

- دسته انتخاب‌شده: `const [categoryId, setCategoryId] = useState<number | null>(null)`. `CategoryNav` دسته فعال را پررنگ نشان می‌دهد و با `onPick` خبر می‌دهد.
- سبد خرید: `useState<CartLine[]>([])` (نوع سبد هفته چهارم خودتان). افزودن و حذف با همان **تابع‌های خالص** پوشه `cart/`، که آرایه جدید برمی‌گردانند: `setCart(addToCart(cart, id))`. **هیچ‌وقت** `cart.push(…)` و بعد `setCart(cart)` ننویسید: React تغییری نمی‌بیند.
- `CartPanel` ردیف‌ها، دکمه حذف و جمع را نشان می‌دهد؛ `Header` تعداد کالاهای سبد را.
- **مقدارهای حساب‌شدنی State نیستند:** محصولات دسته انتخاب‌شده، تعداد و جمع سبد هنگام render حساب می‌شوند (`const total = cartTotal(…)`)، نه با `useState` جدا.

## گام ۴: داده از API در useEffect (درس‌های ۴ و ۵)

آرایه `SAMPLE` را پاک کنید. داده‌ها با تابع‌های `api/` هفته چهارم (همان که Guard دارند) در یک Effect بارگذاری شوند:

- حالت بارگذاری همان Union هفته قبل است: `useState<LoadState>({ status: 'loading' })`. چون شروعش `loading` است، لازم نیست در خود Effect دوباره `setState` کنید (lint: `set-state-in-effect`).
- یک `useEffect` با deps خالی `[]`: همه فایل‌های لازم را با هم بخواهد (`Promise.all`)، و در `.then` به `success` یا `empty`، در `.catch` به `error` برود.
- پرچم `ignore`: `let ignore = false` در Effect، `return () => { ignore = true }` به‌عنوان cleanup، و `if (ignore) return` قبل از هر `setState`. در حالت dev به خاطر `StrictMode` دو درخواست در Network می‌بینید؛ cleanup جواب اولی را نادیده می‌گیرد.
- نمایش هر حالت با `switch` روی `status`، مثل هفته قبل (مثلاً در یک کامپوننت `Status`). loading، empty و error هر کدام پیغام قابل‌فهم دارند.
- **آزمایش کنید:** آدرس را موقتاً به `broken.json` و بعد به `missing.json` عوض کنید: پیغام خطا، نه صفحه سفید. بعد برگردانید.
- Effect خودش `async` نیست؛ از `.then` استفاده کنید، یا یک تابع async داخل آن.

## گام ۵: Effect برای دنیای بیرون، و تمیزکاری (درس ۴)

- **ذخیره سبد:** سبد از `storage/` شروع شود: `useState(() => loadCart())`، و در یک `useEffect` روی `[cart]` با `saveCart(cart)` ذخیره شود. صفحه را Refresh کنید: سبد می‌ماند.
- **عنوان صفحه:** `document.title` تعداد کالاهای سبد را نشان دهد (`🛒 ۳ · نام فروشگاه`)، در یک Effect روی `[cart]`.
- **`App.tsx` خودش `fetch` و `localStorage` ندارد:** همه از راه `api/` و `storage/`.
- **پوشه `src/ui/` و فایل `src/main.ts` را پاک کنید.**
- **حداکثر ۷۰ خط در هر فایل** (همان قانون هفته ۴، برای `App.tsx` هم): `App` فقط State، Effectها و تابع‌های رویداد را دارد؛ JSX بزرگ به کامپوننت‌ها می‌رود.
- همه بررسی‌ها:

```sh
npm run check      # نوع‌ها: بدون خطا
npm run lint       # بدون هشدار (exhaustive-deps، jsx-key، set-state-in-effect، …)
npm run build      # dist/ ساخته شود
npm run preview    # صفحه از روی dist/ درست کار کند، Console بدون خطا و بدون هشدار key

# از ریشه مخزن:
node scripts/check-shop.mjs <slug>
```

هشدار lint را با درست کردن کد رفع کنید، نه با خاموش کردن قانون یا کامنت `oxlint-disable`.

## گام ۶: DESIGN.md به‌روز

`DESIGN.md` هفته قبل را به‌روز کنید. دو بخش جدید:

1. **درخت کامپوننت‌ها:** به شکل متنی، مثلاً:

```text
App
├─ Header
├─ CategoryNav
├─ ProductGrid
│  └─ ProductCard × n
└─ CartPanel
```

2. **State کجا زندگی می‌کند:** یک جدول با ستون‌های «State»، «کامپوننت صاحب»، «چه کسی عوضش می‌کند» و «کجا ذخیره می‌شود». و یک خط برای هر مقدار حساب‌شده (مثل جمع سبد) که چرا State نیست.

بخش «پوشه‌ها» را هم با `components/`، `App.tsx` و `main.tsx` به‌روز کنید.

## امتیاز اضافه: فروشگاه زنده

سه بخش دارد؛ هر سه را انجام دهید:

1. **جستجو:** متن جستجو یک State در `App` است و یک کامپوننت `SearchBox` آن را نشان می‌دهد و عوض می‌کند. این شکل در کلاس نبود؛ این‌طور نوشته می‌شود:

```tsx
<input value={query} onChange={(e) => onQuery(e.target.value)} placeholder="جستجو…" />
```

محصولات نمایش‌داده‌شده از دسته و متن جستجو **هنگام render** حساب می‌شوند (با تابع‌های `catalog/` هفته چهارم)، نه با State جدا.

2. **دکمه «تلاش دوباره»:** در حالت error یک دکمه Retry. یک State شمارنده (`attempt`) در deps همان Effect بارگذاری بگذارید؛ کلیک دکمه، `loading` را set می‌کند و شمارنده را یکی زیاد می‌کند، و Effect دوباره اجرا می‌شود. با `missing.json` امتحان کنید.

3. **شمارش معکوس حراج:** یک کامپوننت `SaleCountdown` که با `setInterval` در یک Effect با `[]` هر ثانیه کم می‌شود و در cleanup با `clearInterval` متوقف می‌شود (`setLeft((s) => s - 1)`). یک دکمه آن را می‌بندد و باز می‌کند (unmount و mount). در Console نشان دهید که بعد از بستن، Interval دیگر اجرا نمی‌شود.

## قوانین و تحویل

**قوانین**

- فقط فایل‌های پوشه `shops/<slug>/` خودتان تغییر کنند. پوشه `api/`، `scripts/` و فایل‌های ریشه مخزن را تغییر ندهید.
- `node_modules/`، `dist/` و فایل‌های `.env.*.local` Commit نشوند.
- **ممنوع:** `any`، `as` (به جز `as const`)، `!` و `@ts-ignore`؛ کامنت‌های خاموش‌کننده lint هم.
- هیچ خطا یا هشداری در Console (از جمله هشدار `key`)، `npm run check` و `npm run lint` دیده نشود.
- هر گام یک Commit جدا داشته باشد.

**تحویل**

یک Branch با نام `feat/<slug>-w5-react` بسازید و یک Pull Request به مخزن Gang of Forty ارسال کنید. توضیح Pull Request شامل این موارد باشد:

1. **سطح:** فقط قبولی یا امتیاز اضافه؟ چک‌لیست Definition of Done را کپی کنید و موارد انجام‌شده را علامت بزنید.
2. خروجی کامل `node scripts/check-shop.mjs <slug>`.
3. درخت کامپوننت‌ها (همان بخش `DESIGN.md`).
4. یک هشدار `npm run lint` یا خطای TypeScript که دیدید: چه می‌گفت و چطور درستش کردید؟
5. چرا جمع سبد خرید State نیست؟
6. اگر cleanup و پرچم `ignore` را بردارید، چه اتفاقی ممکن است بیفتد؟
7. تصویری از صفحه در `npm run preview`.

## معیار انجام (Definition of Done)

**سطح قبولی**

- ☐ `shop.json` با `"week": 5`؛ `react`، `react-dom` و `@vitejs/plugin-react` نصب و `react()` در `vite.config.ts`
- ☐ `index.html` فقط `<div id="root">` و `/src/main.tsx` را دارد و بدون خطای `html-validate` است؛ `src/main.tsx` بدون `!`
- ☐ حداقل پنج کامپوننت در `src/components/`: `Header`، `CategoryNav`، `ProductGrid`، `ProductCard`، `CartPanel`؛ props همه نوع دارند و نوع داده‌ها از `types.ts` می‌آید
- ☐ لیست‌ها با `.map` و `key` پایدار؛ هیچ `key={index}`
- ☐ دسته انتخاب‌شده و سبد خرید با `useState` در `App`؛ سبد با تابع‌های خالص `cart/` عوض می‌شود؛ جمع و تعداد حساب می‌شوند، State نیستند
- ☐ داده با `api/` در یک `useEffect`، با `LoadState`، `switch` روی `status` و پرچم `ignore`؛ `broken.json` و `missing.json` پیغام خطای قابل‌فهم نشان می‌دهند
- ☐ سبد از `storage/` شروع و در یک Effect روی `[cart]` ذخیره می‌شود؛ `document.title` تعداد سبد را نشان می‌دهد
- ☐ `src/ui/` و `src/main.ts` حذف شده‌اند؛ هیچ فایلی بیشتر از ۷۰ خط نیست
- ☐ `npm run check` و `npm run lint` بدون خطا و هشدار؛ `npm run build` موفق؛ صفحه در `npm run preview` کار می‌کند و Console تمیز است
- ☐ `node scripts/check-shop.mjs <slug>` همه ✅
- ☐ `DESIGN.md` با درخت کامپوننت‌ها و جدول State

**امتیاز اضافه**

- ☐ جستجو با `SearchBox` و فیلتر حساب‌شده هنگام render
- ☐ دکمه Retry با شمارنده `attempt` در deps
- ☐ `SaleCountdown` با `setInterval` و `clearInterval` در cleanup؛ بستن و باز کردن کار می‌کند
