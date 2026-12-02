## تمرین هفته چهارم: سوپرمارکت امن، مرتب و آماده انتشار

در هفته سوم پوشه `shops/<slug>/` شما یک پروژه npm با TypeScript و Vite شد و `script.js` به `script.ts` تبدیل شد. ولی هنوز همه کد در یک فایل است، داده‌های API بدون بررسی وارد صفحه می‌شوند و جایی ننوشته‌اید که فروشگاهتان از چه بخش‌هایی ساخته شده.

**هدف نهایی دوره:** هر نفر یک سوپرمارکت کامل داشته باشد که روی سرور منتشر (Deploy) شود. این هفته یک قدم بزرگ به سمت آن است: در پایان هفته، `npm run build` پوشه `dist/` را می‌سازد و همان پوشه، بدون هیچ تغییری، روی هر سروری قابل انتشار است.

این تمرین فقط درس‌های TypeScript، معماری و طراحی سیستم هفته چهارم را تمرین می‌کند (React در این تمرین نیست):

- `tsconfig.json`: تنظیم درست و حذف گزینه‌های قدیمی (درس ۲)
- `types.ts`، Utility Typeها، `as const` و `satisfies` (درس ۳)
- داده بیرونی به‌صورت `unknown`، Type Guard، `LoadState` و بررسی `never` (درس ۴)
- طراحی در یک صفحه، لایه‌ها و ساختار پوشه‌ها (درس ۵)

**این تمرین دو سطح دارد:**

- **سطح قبولی (حداقل تحویل):** گام‌های ۰ تا ۵. صفحه همان کارهای هفته قبل را انجام می‌دهد، ولی کد امن، لایه‌بندی‌شده و آماده Build است.
- **امتیاز اضافه:** «سخت‌گیرترین فروشگاه» در انتهای این فایل.

**گام‌ها به ترتیب انجام شوند.** بعد از هر گام صفحه باید هنوز کار کند و `npm run check` بدون خطا باشد؛ هر گام را جداگانه Commit کنید تا در Pull Request مسیر کارتان دیده شود.

### قبل از شروع

- همه دستورها داخل پوشه سوپرمارکت خودتان اجرا می‌شوند (`cd shops/<slug>`).
- آخرین نسخه مخزن را بگیرید و مطمئن شوید پروژه هفته سوم سالم است: `npm install`، سپس `npm run check` و `npm run dev`.
- فایل `check-arch.mjs` را از صفحه Learn (هفته ۴ → درس ۵ → «Class exercise: split shop.ts») کپی کنید و کنار `package.json` بگذارید.

**ساختار پوشه شما در پایان تمرین:**

```text
shops/<slug>/
  index.html
  style.css
  DESIGN.md              ← گام ۱
  package.json
  package-lock.json
  tsconfig.json          ← گام ۰
  vite.config.ts         ← گام ۵
  .env.development       ← گام ۵
  .env.production        ← گام ۵
  check-arch.mjs
  src/
    types.ts             ← گام ۲
    api/                 ← گام ۳: fetch و Guardها
    storage/             ← localStorage
    cart/                ← قانون‌های سبد خرید (و پوشه‌های دیگر برای قانون‌ها)
    ui/                  ← ساختن و تغییر DOM
    main.ts              ← State، رویدادها و شروع برنامه
```

## گام ۰: یک tsconfig درست

در هفته سوم برای راحتی `"noImplicitAny": false` را گذاشتیم. این هفته آن را برمی‌داریم و `tsconfig.json` را شبیه قالب خود Vite می‌کنیم:

```json
{
  "compilerOptions": {
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "types": ["vite/client"],
    "allowImportingTsExtensions": true,
    "noEmit": true,
    "skipLibCheck": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "moduleDetection": "force",
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

- `"strict"` لازم نیست: از TypeScript 6 به بعد پیش‌فرض روشن است.
- اگر از آموزش‌های قدیمی `baseUrl`، `"moduleResolution": "node"`، `"target": "es5"` یا `esModuleInterop` را کپی کرده‌اید، **پاکشان کنید**. TypeScript 7 آن‌ها را نمی‌پذیرد، و تا وقتی خود `tsconfig` خطا دارد، tsc اصلاً کد شما را بررسی نمی‌کند.
- `ignoreDeprecations` اضافه نکنید.

حالا `npm run check` را اجرا کنید. احتمالاً چند خطای جدید می‌بینید (پارامترهای بدون نوع، متغیرهای استفاده‌نشده). همه را **با درست کردن کد** رفع کنید، نه با خاموش کردن گزینه‌ها.

## گام ۱: طراحی در یک صفحه (DESIGN.md)

قبل از جابه‌جا کردن کد، فروشگاهتان را در یک صفحه طراحی کنید. قالب آن در صفحه Learn است (درس ۵ → «Design on one page»). فایل `DESIGN.md` باید این بخش‌ها را داشته باشد:

1. **نیازمندی‌ها:** کاربر در صفحه شما چه کارهایی می‌تواند بکند؟ چه چیزی عمداً خارج از این نسخه است؟
2. **بخش‌های صفحه:** هدر، دسته‌ها، جستجو، کارت محصول، سبد خرید، …
3. **داده‌ها و صاحبشان:** هر داده کجا زندگی می‌کند: سرور، State برنامه، `localStorage`، URL یا `.env`؟ (مثلاً: قیمت → سرور، سبد خرید → `localStorage`)
4. **قرارداد API:** کدام فایل‌های `api/` را، کی و با چه شکلی (همان `type`های گام ۲) می‌خوانید.
5. **حالت‌ها:** هر بخش در loading، success، empty و error چه نشان می‌دهد؟
6. **پوشه‌ها:** درخت پوشه‌های `src/` و اینکه هر پوشه مال کدام لایه است.
7. **امنیت:** چه چیزی در مرورگر عمومی است؟ چرا جمع نهایی سبد خرید را در نهایت سرور باید حساب کند؟

## گام ۲: نوع‌ها در یک جا (src/types.ts)

همه نوع‌های فروشگاه را در `src/types.ts` بنویسید و بقیه فایل‌ها آن‌ها را با `import type` بخوانند:

- نوع داده‌های API از روی فایل‌های JSON: `Product`، `Category`، `Offer`، `Stock` و `Shop` (فیلدهای `shop.json` را خودتان ببینید)
- `CartLine` یا `CartItem` برای سبد خرید (با `extends` یا `&`)
- حداقل **دو** Utility Type که واقعاً در کدتان استفاده شوند، مثلاً `Pick<Product, 'id' | 'price'>`، `Readonly<Shop>` یا `Record<string, number>`
- مرتب‌سازی یا فیلترهای صفحه به‌صورت `as const`، و نوعشان از روی آرایه: `type Sort = (typeof SORTS)[number]`
- `enum` ممنوع است (قالب Vite با `erasableSyntaxOnly` جلویش را می‌گیرد).

## گام ۳: لبه امن (داده‌ای که از بیرون می‌آید)

TypeScript فقط تا لحظه Build وجود دارد؛ در مرورگر فقط بررسی‌های خود شما باقی می‌ماند. پس:

- یک تابع `getJSON(path)` بنویسید که خروجی‌اش `Promise<unknown>` است (نه `any`) و اگر `res.ok` نبود خطا پرتاب کند.
- برای هر نوع داده یک Type Guard بنویسید: `isProduct(x: unknown): x is Product`، `isCategory`، `isOffer` و برای `stock.json` تابع `isStock`.
- محصولاتی که از Guard رد نمی‌شوند حذف شوند و تعدادشان در Console نوشته شود. صفحه نباید به خاطر یک محصول خراب از کار بیفتد.
- حالت صفحه یک Union باشد:

```ts
type LoadState =
  | { status: 'loading' }
  | { status: 'success'; products: Product[] }
  | { status: 'empty' }
  | { status: 'error'; message: string }
```

- نمایش هر حالت با یک `switch` روی `status` باشد و در `default` بررسی `never` بیاید، تا اگر روزی حالت جدیدی اضافه شد، tsc جای فراموش‌شده را پیدا کند.
- **آزمایش کنید:** آدرس را موقتاً به `broken.json` و بعد به `missing.json` عوض کنید. صفحه باید پیغام خطای قابل‌فهم نشان دهد، نه صفحه سفید.

**ممنوع:** `any`، `as` برای ساکت کردن خطا، `!` و `@ts-ignore`.

## گام ۴: یک کار در هر فایل (لایه‌ها و پوشه‌ها)

`script.ts` را مثل تمرین کلاس درس ۵ به لایه‌ها تقسیم کنید:

- **types:** `src/types.ts`؛ هیچ چیزی import نمی‌کند.
- **data:** `src/api/` (تنها جایی که `fetch` دارد) و `src/storage/` (تنها جایی که `localStorage` دارد).
- **logic:** قانون‌ها به‌صورت تابع خالص، در پوشه‌هایی که اسمشان کارشان را می‌گوید (`src/cart/`، `src/catalog/`، …). بدون `document`، `fetch` و `localStorage`.
- **ui:** `src/ui/`؛ DOM را می‌سازد و داده را به‌صورت پارامتر می‌گیرد. حساب‌وکتاب نمی‌کند.
- **main:** `src/main.ts`؛ State را نگه می‌دارد، رویدادها را وصل می‌کند و برنامه را شروع می‌کند.

قوانین:

- Importها فقط به پایین اشاره کنند (main → ui / logic / data → types) و هیچ دایره‌ای نباشد.
- هیچ فایلی بیشتر از ۷۰ خط نباشد و هیچ فایلی `utils.ts` یا `helpers.ts` نام نگیرد.
- تابعی که دو کار می‌کند (مثلاً هم سبد را تغییر می‌دهد و هم ذخیره می‌کند) به دو تابع تبدیل شود.
- در `index.html` آدرس اسکریپت را به `/src/main.ts` تغییر دهید.

بعد از هر جابه‌جایی هر دو بررسی را اجرا کنید:

```sh
npm run check                     # نوع‌ها: tsc
node check-arch.mjs src --shop    # معماری: چه کسی چه کسی را import می‌کند
```

یادتان باشد: `npm run check` معماری را نمی‌بیند. یک import اشتباه هنوز کامپایل می‌شود؛ `check-arch.mjs` آن را پیدا می‌کند.

## گام ۵: آماده انتشار

صفحه شما روی سرور در آدرس `/shops/<slug>/` قرار می‌گیرد و API در `/api/`. برای اینکه پوشه `dist/` روی هر سروری کار کند:

- در `vite.config.ts` مقدار `base: './'` را بگذارید تا آدرس فایل‌های ساخته‌شده نسبی باشد.
- آدرس API را در کد ننویسید؛ از `import.meta.env.VITE_API_URL` بخوانید:

```text
# .env.development   (npm run dev: پراکسی هفته سوم /api را به gof.zzb.cx می‌فرستد)
VITE_API_URL=/api

# .env.production    (npm run build: صفحه در /shops/<slug>/ است، API در /api/)
VITE_API_URL=../../api
```

- هیچ رمز یا کلید محرمانه‌ای در `.env` نگذارید: هر متغیر `VITE_` داخل Bundle نوشته می‌شود و برای همه قابل دیدن است.
- این‌ها را امتحان کنید:

```sh
npm run check      # بدون خطا
npm run build      # dist/ ساخته شود
npm run preview    # صفحه از روی dist/ درست کار کند
```

- در `npm run preview` پوشه DevTools → Network را باز کنید: همه فایل‌ها با کد ۲۰۰ بارگذاری شوند و Console خطا نداشته باشد.

## امتیاز اضافه: سخت‌گیرترین فروشگاه

سه بخش دارد؛ هر سه را انجام دهید:

1. **سخت‌گیری بیشتر:** `"noUncheckedIndexedAccess": true` و `"exactOptionalPropertyTypes": true` را به `tsconfig.json` اضافه کنید و همه خطاهای جدید را با کد درست کنید (نه با `!`). در Pull Request بنویسید کدام خطا یک باگ واقعی بود.
2. **URL صاحب فیلتر است:** دسته انتخاب‌شده و متن جستجو در URL بمانند (`?category=dairy&q=شیر`) تا با Refresh یا فرستادن لینک از بین نروند. خواندن و نوشتن URL فقط در یک فایل از لایه data باشد، و `DESIGN.md` را هم به‌روز کنید.
3. **ساختار بر اساس Feature:** همان کد را به `src/features/products/`، `src/features/cart/` و `src/shared/` منتقل کنید؛ دو Feature مستقیماً از هم import نکنند و فقط در `main.ts` به هم برسند. `npm run check` و `check-arch.mjs` هر دو باید همچنان قبول کنند.

## قوانین و تحویل

**قوانین**

- فقط فایل‌های پوشه `shops/<slug>/` خودتان تغییر کنند. پوشه `api/` و فایل‌های ریشه مخزن را تغییر ندهید.
- `node_modules/`، `dist/` و فایل‌های `.env.*.local` Commit نشوند.
- هیچ خطایی در Console، `npm run check` و `check-arch.mjs` دیده نشود.
- هر گام یک Commit جدا داشته باشد.

**تحویل**

یک Branch با نام `feat/<slug>-w4-arch` بسازید و یک Pull Request به مخزن Gang of Forty ارسال کنید. توضیح Pull Request شامل این موارد باشد:

1. **سطح:** فقط قبولی یا امتیاز اضافه؟ چک‌لیست Definition of Done را کپی کنید و موارد انجام‌شده را علامت بزنید.
2. خروجی کامل `node check-arch.mjs src --shop`.
3. یک خطای TypeScript که در گام ۰ یا ۳ دیدید: چه می‌گفت و چطور درستش کردید؟
4. یک تابع که دو کار می‌کرد و آن را چطور تقسیم کردید.
5. چرا `npm run check` یک import اشتباه بین لایه‌ها را پیدا نمی‌کند؟
6. تصویری از صفحه در `npm run preview` همراه با تب Network.

## معیار انجام (Definition of Done)

**سطح قبولی**

- ☐ `tsconfig.json` شبیه قالب Vite است: بدون `"noImplicitAny": false`، بدون گزینه حذف‌شده و بدون `ignoreDeprecations`
- ☐ `DESIGN.md` با هر هفت بخش
- ☐ `src/types.ts` با نوع همه داده‌های API، حداقل دو Utility Type و یک `as const`؛ بدون `enum`
- ☐ `getJSON` خروجی `unknown` دارد؛ برای محصول، دسته، تخفیف و موجودی Type Guard نوشته شده است
- ☐ `LoadState` یک Union است و `switch` آن بررسی `never` دارد؛ `broken.json` و `missing.json` پیغام خطای قابل‌فهم نشان می‌دهند
- ☐ کد در لایه‌های `types`، `api/`، `storage/`، پوشه‌های قانون، `ui/` و `main.ts` است؛ `script.ts` دیگر وجود ندارد
- ☐ `node check-arch.mjs src --shop` و `npm run check` هر دو بدون خطا
- ☐ `base: './'` و آدرس API از `.env.development` و `.env.production`
- ☐ `npm run build` موفق است و صفحه در `npm run preview` بدون خطا کار می‌کند
- ☐ هیچ `any`، `as` برای ساکت کردن خطا، `!` و `@ts-ignore` در کد نیست

**امتیاز اضافه**

- ☐ `noUncheckedIndexedAccess` و `exactOptionalPropertyTypes` روشن و `npm run check` بدون خطا
- ☐ دسته و جستجو در URL می‌مانند و بعد از Refresh برمی‌گردند
- ☐ ساختار `features/` و `shared/`، بدون import مستقیم بین Featureها، و هر دو بررسی بدون خطا
