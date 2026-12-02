## تمرین هفته هفتم: انتشار با دستیار کدنویسی

در هفته ششم سوپرمارکت شما چندصفحه‌ای شد و State مشترک از `App` بیرون آمد. ولی هنوز فقط روی لپ‌تاپ شما (و سایت Gang of Forty) زنده است، و هر بررسی را خودتان با دست اجرا می‌کنید.

**این هفته فروشگاه منتشر می‌شود: نسخه `1.0.0`، با Docker، با Pipeline خودش و با یک آدرس زنده روی Vercel.** و این بار کار را با دستیار کدنویسی‌تان (Claude Code، Cursor، VS Code با Copilot یا Cline، Gemini CLI …) انجام می‌دهید، همان‌طور که در درس ۱ دیدید:

- فایل **`AGENTS.md`** که دستیار در هر جلسه اول می‌خواند و می‌فهمد پروژه شما چطور بررسی می‌شود.
- یک **Skill** به نام `release` که روال انتشار را به دستیار یاد می‌دهد و فقط وقت انتشار خوانده می‌شود.
- یک **سرور MCP** (Playwright) که به دستیار مرورگر می‌دهد تا سایت زنده شما را باز کند، Console را بخواند و از صفحه موبایل عکس بگیرد.

این تمرین درس‌های هفته هفتم را کنار هم می‌گذارد: دستیار، Skill و MCP (درس ۱)، Docker (درس ۲)، CI/CD و Vercel (درس ۳) و دمو (درس ۴). اگر تمرین کلاسی «Red, green, live» را در کلاس تمام کرده‌اید، گام ۳ تقریبا انجام شده است.

**تمرکز این تمرین روی انتشار است، نه ویژگی تازه.** هیچ صفحه یا طراحی جدیدی لازم نیست؛ همان فروشگاه هفته ششم منتشر می‌شود.

**قانون طلایی کار با دستیار:** هر تغییری که دستیار می‌دهد را قبل از Commit با `git diff` بخوانید، مثل Pull Request یک هم‌تیمی. وقتی Push می‌کنید، نویسنده شما هستید. هیچ Token، رمز یا فایل `.env` را در چت دستیار نگذارید.

**این تمرین دو سطح دارد:**

- **سطح قبولی (۱۰۰ امتیاز):** گام‌های ۰ تا ۷.
- **امتیاز اضافه (تا ۴۵ امتیاز):** چهار بخش مستقل در انتهای این فایل؛ هر کدام را جدا انجام دهید و امتیازش را بگیرید.

**امتیاز سطح قبولی** همان جدول منتورها در سرفصل هفته است (هر ۱ نمره = ۱۰ امتیاز): CI سبز (۲۰)، Pipeline خودتان و Vercel (۲۰)، Docker (۲۰)، کار با دستیار: `AGENTS.md`، Skill، MCP و بخش AI usage (۲۰)، مستندات انتشار (۱۰)، حس فروشگاه روی آدرس زنده (۱۰). قبولی از ۷۰.

**گام‌ها به ترتیب انجام شوند.** بعد از هر گام `npm run ci` بدون خطا باشد؛ هر گام یک Commit جدا.

### قبل از شروع

- همه دستورها داخل پوشه سوپرمارکت خودتان اجرا می‌شوند (`cd shops/<slug>`)، مگر جایی که گفته شده از ریشه مخزن.
- دستیار را هم **داخل همین پوشه** باز کنید (مثلا `cd shops/<slug>` و بعد `claude`). این‌طوری `AGENTS.md` و Skill شما همان جایی هستند که دستیار دنبالشان می‌گردد، و بعد از `subtree split` در مخزن `<slug>-shop` هم در ریشه‌اند.
- آخرین نسخه مخزن را بگیرید و مطمئن شوید پروژه هفته ششم سالم است: `npm install`، `npm run check` و `npm run build`.
- همه فایل‌های آماده (Dockerfile، `nginx.conf`، `vercel.json`، `deploy.yml`) و دستورها با دکمه Copy در سایت سرفصل هستند: صفحه Learn هفته ۷ → درس ۳ → Red, green, deploy → Class exercise. نام کاربری GitHub و slug خود را یک بار بنویسید تا همه چیز پر شود.

**ساختار پوشه شما در پایان تمرین:**

```text
shops/<slug>/
  shop.json  package.json                   ← گام ۰
  AGENTS.md  CLAUDE.md                      ← گام ۱
  Dockerfile  .dockerignore  nginx.conf     ← گام ۲
  vercel.json  .github/workflows/deploy.yml ← گام ۳
  docs/mobile.png                           ← گام ۴
  .claude/skills/release/SKILL.md           ← گام ۵
  README.md  CHANGELOG.md                   ← گام ۶
  src/ …                                    ← هفته ششم، بدون تغییر
```

## گام ۰: آماده‌سازی

- **شاخه:** همان `week7-deploy` تمرین کلاسی. اگر در کلاس نساختید، از `main` بسازید: `git switch -c week7-deploy`. این شاخه Pull Request شماره ۷ شماست.
- **فایل `shop.json`:** `{ "week": 7, "liveUrl": "" }`. آدرس زنده در گام ۳ پر می‌شود.
- **اسکریپت `ci`** در `package.json`: همه بررسی‌ها پشت سر هم، همان ترتیب Pipeline. اسکریپتی که ندارید (مثلا `test`) رد می‌شود:

```json
"ci": "npm run lint --if-present && npm run check && npm run test --if-present -- --run && npm run build"
```

- **اسکریپت `test` ساختگی:** اگر `test` در `package.json` هنوز متن پیش‌فرض `npm init` هفته سوم است (`no test specified`)، آن خط را پاک کنید؛ وگرنه `npm run ci` و job `check` همیشه قرمزند.
- **دقت کنید:** `npm ci` (نصب دقیق از روی `package-lock.json`) با `npm run ci` (اسکریپت بالا) فرق دارد. اولی نصب می‌کند، دومی بررسی.

**فروشگاه شما هنوز `package.json` ندارد؟** (فقط HTML و CSS و JS ساده) قبل از شروع با منتور هماهنگ کنید. Dockerfile شما یک مرحله‌ای است، چون چیزی برای build نیست:

```dockerfile
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY . /usr/share/nginx/html
EXPOSE 80
```

و در `deploy.yml` به‌جای گام‌های npm فقط `npx --yes html-validate@9 *.html` بیاید.

## گام ۱: فایل AGENTS.md (درس ۱)

`AGENTS.md` را **خودتان** بنویسید، نه دستیار: این فایل خلاصه چیزی است که شما از پروژه‌تان می‌دانید، و دستیار در هر جلسه آن را اول می‌خواند. کوتاه و درست؛ هر خط آن در هر جلسه Token مصرف می‌کند. حداقل ۱۰ خط، با این بخش‌ها:

```md
# <نام فروشگاه>

Persian RTL grocery shop, React + TypeScript + Vite (Gang of Forty, shops/<slug>).

## Commands
- npm run dev      → http://localhost:5173
- npm run ci       → lint, check, test, build: must pass before every commit

## Folders and import rules
- src/types.ts     → only types
- src/api/         → the only place that calls fetch
- …                → (your own folders from DESIGN.md, and who may import whom)

## Never
- any, as (except as const), !, @ts-ignore
- edit files outside this folder; commit node_modules, dist, .env*, .vercel
```

- **بخش پوشه‌ها** را از `DESIGN.md` هفته‌های ۴ تا ۶ خودتان بنویسید: قانون‌های import پروژه شما، نه یک متن عمومی.
- **کاربران Claude Code:** Claude Code به‌جای `AGENTS.md` فایل `CLAUDE.md` را می‌خواند. یک `CLAUDE.md` یک‌خطی بسازید که فقط `@AGENTS.md` در آن است؛ این خط محتوای `AGENTS.md` را وارد می‌کند و یک منبع حقیقت می‌ماند.
- **آزمایش کنید:** یک جلسه تازه باز کنید و بپرسید: «قبل از Commit چه دستوری باید سبز باشد، و fetch کجا مجاز است؟» اگر جواب غلط بود، `AGENTS.md` را درست کنید، نه جواب را.

## گام ۲: Docker با دستیار (درس ۲)

این بار فایل‌ها را **دستیار** می‌سازد و شما بررسی می‌کنید. این جمله را به دستیار بدهید (یک کار کوچک، با خط پایان روشن):

```text
Add a two-stage Dockerfile (build with node:22-alpine, serve dist/ with nginx:1.27-alpine),
a .dockerignore (node_modules, dist, .git, .vercel, .env*) and an nginx.conf with
try_files $uri $uri/ /index.html and a location /api/ that proxies to https://gof.zzb.cx/api/.
Do not change any other file. Done = npm run ci passes. Show me the diff before you commit.
```

- **مقایسه کنید:** خروجی دستیار را با فایل‌های آماده سایت سرفصل (درس ۳ → Class exercise) مقایسه کنید. هر جا فرق داشت، بفهمید چرا؛ اگر دستیار اشتباه کرده (مثلا `npm install` به‌جای `npm ci`، یا `COPY . .` قبل از `package.json`)، آن را برای بخش AI usage یادداشت کنید.
- **ترتیب لایه‌ها:** `package.json` و `npm ci` قبل از `COPY . .` باشند، تا تغییر یک کامپوننت `npm ci` را دوباره اجرا نکند (درس ۲.۴).
- **اگر Docker روی لپ‌تاپ دارید:**

```sh
docker build -t <slug>-shop .
docker run -d -p 8080:80 --name shop <slug>-shop
# http://localhost:8080 را باز کنید: محصولات از /api/ بیایند
docker stop shop && docker rm shop
```

- **اگر Docker ندارید:** کار job `docker` در Pipeline گام ۳ است؛ همان‌جا باید سبز شود. لازم نیست Docker نصب کنید.
- **در `README.md`** یک بخش «اجرا با Docker» با همان دو دستور `docker build` و `docker run` بگذارید.

## گام ۳: Pipeline و Vercel (درس ۳)

همان تمرین کلاسی «Red, green, live»، کامل. همه دستورها با دکمه Copy در سایت سرفصل (درس ۳ → Class exercise) هستند:

1. مخزن عمومی و خالی `<slug>-shop` در GitHub خودتان (بدون README).
2. در Vercel با GitHub وارد شوید؛ در پوشه فروشگاه `npx vercel@latest login` و `npx vercel@latest link`، و یک Token به نام `gh-actions` با تاریخ انقضا.
3. سه Secret در `<slug>-shop`: `VERCEL_TOKEN`، `VERCEL_ORG_ID` و `VERCEL_PROJECT_ID`.
4. فایل‌های `vercel.json` و `.github/workflows/deploy.yml` را از سایت کپی کنید (Dockerfile از گام ۲ است).
5. فرستادن فقط پوشه خودتان به مخزن خودتان (از ریشه مخزن Gang of Forty):

```sh
git remote add shop https://github.com/<user>/<slug>-shop.git   # فقط بار اول
git subtree split --prefix=shops/<slug> -b <slug>-shop
git push shop <slug>-shop:main
```

6. در تب Actions سه job سبز: `check`، `docker` و `deploy`. آدرس production در خلاصه اجرا (Summary) است: باز کنید، محصولات بیایند.
7. **پیش‌نمایش:** یک تغییر کوچک، دوباره `subtree split`، Push به یک شاخه و یک Pull Request در `<slug>-shop`: یک آدرس preview، و production دست‌نخورده. بعد همان Commitها را به `main` Push کنید (`git push shop <slug>-shop:main`)، نه دکمه Merge، تا Push بعدی fast-forward بماند.
8. **محافظت از `main`:** در `<slug>-shop` → Settings → Branches یک قانون برای `main`: Pull Request و job `check` لازم باشد.
9. آدرس production را در `shop.json` به‌عنوان `liveUrl` بنویسید.

**یادتان باشد:** هیچ‌وقت `.vercel/`، Token یا `.env` را Commit نکنید (`.vercel` در `.dockerignore` و `.gitignore` باشد). Vercel شما را نپذیرفت؟ از منتور `pages.yml` بگیرید (GitHub Pages)؛ job `check` در هر حال نمره دارد.

## گام ۴: سرور MCP مرورگر (درس ۱)

سرور MCP رسمی Playwright به دستیار شما ابزارهای مرورگر می‌دهد: باز کردن صفحه، تغییر اندازه، خواندن Console و درخواست‌های شبکه، و عکس گرفتن. Token لازم ندارد و روی لپ‌تاپ خودتان اجرا می‌شود.

**نصب** (یکی، بسته به ابزارتان):

```sh
# Claude Code
claude mcp add playwright npx @playwright/mcp@latest

# VS Code
code --add-mcp '{"name":"playwright","command":"npx","args":["@playwright/mcp@latest"]}'
```

برای Cursor، Cline و Gemini CLI همین تنظیم را در فایل MCP ابزارتان بگذارید:

```json
{
  "mcpServers": {
    "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] }
  }
}
```

**بعد این جمله را به دستیار بدهید** (`<liveUrl>` آدرس production شماست):

```text
Use the playwright MCP tools. Open <liveUrl>, resize to 390x844 (a phone),
wait until the products are visible, then:
1. list every Console message of type error or warning,
2. list every network request that did not return 2xx,
3. take a full-page screenshot.
Do not change any file. Report the two lists as a table.
```

- **ابزارهایی که باید در گزارش دستیار ببینید:** `browser_navigate`، `browser_resize`، `browser_console_messages`، `browser_network_requests` و `browser_take_screenshot`. اگر دستیار بدون صدا زدن این ابزارها جواب داد، جوابش ساختگی است؛ دوباره بخواهید.
- **عکس** را در `docs/mobile.png` بگذارید (در گام ۶ در README می‌آید).
- **هر خطای Console یا درخواست ناموفقی** که پیدا شد را درست کنید (این‌جا دستیار می‌تواند کمک کند، با همان قانون: diff را بخوانید)، Push کنید و دوباره بررسی کنید تا هر دو فهرست خالی شوند. جدول آخر را در Pull Request بگذارید.
- **ابزارتان MCP ندارد؟** همان Inspector درس ۱، این بار برای یک سرور محلی: `npx @modelcontextprotocol/inspector npx @playwright/mcp@latest`، و ابزارها را با دست صدا بزنید.

## گام ۵: Skill انتشار (درس ۱)

یک Skill یعنی یک پوشه با یک `SKILL.md` که یک کار را یاد می‌دهد و فقط وقتی آن کار لازم است خوانده می‌شود. روال انتشار شما همین است: هر بار همان مراحل، به همان ترتیب.

فایل `.claude/skills/release/SKILL.md`:

```md
---
name: release
description: Release a new version of this shop (bump version, CHANGELOG, checks, push to <slug>-shop, check the live site). Use when asked to release or ship.
---

# Release

1. Ask me for the version (x.y.z) and a one-line summary if I did not give them.
2. Run `npm run ci`. If it fails, stop and show the error.
3. Set "version" in package.json to x.y.z.
4. Add a section to the top of CHANGELOG.md: `## [x.y.z] - YYYY-MM-DD` with Added / Changed / Fixed lines from `git log` since the last release.
5. Show me `git diff` and wait for my OK. Then commit: `release: x.y.z`.
6. Tell me the push commands (from the Gang of Forty root), do not run them yourself:
   git subtree split --prefix=shops/<slug> -b <slug>-shop
   git push shop <slug>-shop:main
7. After I say it is pushed: open the live URL from shop.json with the playwright MCP tools, at 390x844,
   and report Console errors and failed requests. Done = both lists empty.
```

- **در ابزارهای دیگر** (Cursor، Copilot، Gemini CLI …) همین فایل را نگه دارید و این خط را به `AGENTS.md` اضافه کنید:

```md
For a release, follow .claude/skills/release/SKILL.md step by step.
```
- **حالا با Skill منتشر کنید:** به دستیار بگویید `release 1.0.0`. نسخه `1.0.0` شما همین است. بررسی کنید دستیار مرحله ۵ (منتظر OK شما) را رعایت کرد؛ اگر نکرد، Skill را دقیق‌تر کنید.
- **چرا Push با شماست؟** Push به `main` یعنی انتشار در production. دستیار پیشنهاد می‌دهد، شما تصمیم می‌گیرید.

## گام ۶: مستندات انتشار (درس ۴)

- **فایل `README.md`:** نام و یک جمله درباره فروشگاه، لینک زنده (`liveUrl`)، تصویر `docs/mobile.png`، بخش «اجرا» (`npm install` و `npm run dev`)، بخش «اجرا با Docker» از گام ۲، و نشان (badge) وضعیت Pipeline:

```md
![CI](https://github.com/<user>/<slug>-shop/actions/workflows/deploy.yml/badge.svg)
```

- **فایل `CHANGELOG.md`:** بخش `## [1.0.0] - …` که Skill در گام ۵ ساخت، با چند خط واقعی از کارهای هفته‌های ۱ تا ۷ (نه «Initial release» تنها).
- **گزارش Lighthouse:** آدرس زنده را در Chrome باز کنید، DevTools → Lighthouse → Mobile → Analyze. تصویر چهار عدد را در Pull Request بگذارید. Accessibility زیر ۹۰ است؟ دو مورد اولی که Lighthouse می‌گوید را درست کنید.

## گام ۷: Pull Request و دمو

- **از ریشه مخزن Gang of Forty:** `git push origin week7-deploy` و یک Pull Request به `main` مخزن Gang of Forty. CI مخزن (فقط پوشه خودتان، HTML معتبر) سبز باشد.
- **دمو یک‌دقیقه‌ای** (درس ۴.۱) را تمرین کنید: آدرس زنده روی گوشی، یک ویژگی که به آن افتخار می‌کنید، اجرای Pipeline که آن را منتشر کرد، و یک اشتباه دستیار که شما گرفتید.

## امتیاز اضافه

هر بخش مستقل است و امتیاز جدا دارد (حداکثر ۴۵):

1. **ارزیابی دستیار با Eval (۱۰ امتیاز، درس ۱.۵):** فایل `evals.md` با ۵ کار کوچک و برای هر کدام یک بررسی قابل اجرا (مثلا «یک صفحه NotFound برای `#/x` اضافه کن» → `npm run ci` سبز و `#/x` پیغام نشان دهد). هر کار را دو بار در یک شاخه آزمایشی به دستیار بدهید: یک بار بعد از تغییر نام موقت `AGENTS.md` و `CLAUDE.md`، و یک بار با آن‌ها. یک جدول با «کار، بدون AGENTS.md، با AGENTS.md» (✅ یا ❌) بگذارید و دو خط نتیجه بنویسید. شاخه آزمایشی Merge نمی‌شود.

2. **انتشار Image روی ghcr.io (۱۰ امتیاز، درس ۲.۳):** در `deploy.yml` یک job به نام `publish` که فقط روی Push به `main` اجرا شود، `needs: check` داشته باشد و Image را با تگ نسخه (`1.0.0`) و `latest` در GitHub Container Registry منتشر کند. این job دسترسی `contents: read` و `packages: write` لازم دارد (هر دو، فقط برای همین job؛ `permissions` یک job جای کل فهرست فایل را می‌گیرد) و از `docker/login-action` (با همان `GITHUB_TOKEN` خود Actions، بدون Secret تازه) و `docker/build-push-action` استفاده می‌کند. نام Image با حروف کوچک: `ghcr.io/<user>/<slug>-shop`. آزمایش: Package را Public کنید؛ دستور `docker run -d -p 8080:80` با نام Image و تگ `1.0.0` روی هر ماشینی که Docker دارد فروشگاه را بالا بیاورد. همین دستور را در README بگذارید.

3. **سرور MCP گیت‌هاب برای یک اجرای قرمز (۱۰ امتیاز، درس‌های ۱.۶ و ۳.۱):** در `<slug>-shop` یک Pull Request عمدا قرمز بسازید (`let x: number = 'a'`) و ببینید `deploy` اجرا نمی‌شود. بعد سرور MCP رسمی GitHub را به دستیار وصل کنید و از دستیار بخواهید از طریق آن لاگ job قرمز را بخواند، علت را بگوید و درستش کند. Token آن یک fine-grained token است: فقط همین مخزن، فقط خواندن (Contents، Actions، Pull requests)، با تاریخ انقضا، و فقط در تنظیمات ابزار یا یک متغیر محیطی، هرگز در چت. تصویر گفت‌وگو (بدون Token) و اجرای سبز بعدی را در Pull Request بگذارید.

4. **تمرین بازگشت (۱۵ امتیاز، درس ۳.۴):** نسخه `1.0.1` را با Skill منتشر کنید که یک باگ واضح دارد (مثلا قیمت‌ها با ارقام انگلیسی). بعد مثل یک حادثه واقعی برگردانید: `git revert` همان Commit، Skill با نسخه `1.0.2`، و production دوباره سالم. در `CHANGELOG.md` هر سه نسخه باشند. در Pull Request بنویسید از کشف باگ تا سالم شدن production چند دقیقه طول کشید، و لینک هر سه اجرای Pipeline را بگذارید.

## قوانین و تحویل

**قوانین**

- فقط فایل‌های پوشه `shops/<slug>/` خودتان تغییر کنند. پوشه `api/`، `scripts/` و فایل‌های ریشه مخزن را تغییر ندهید.
- پوشه‌های `node_modules/`، `dist/` و `.vercel/`، فایل‌های `.env*` و هر Token هیچ‌وقت Commit نشوند؛ هیچ Token یا رمزی در چت دستیار، تصویر یا Pull Request نباشد.
- **ممنوع:** `any`، `as` (به جز `as const`)، `!` و `@ts-ignore`؛ کامنت‌های خاموش‌کننده lint هم. این قانون برای کدی که دستیار می‌نویسد هم هست.
- هیچ خطا یا هشداری در Console سایت زنده، `npm run ci` و Pipeline دیده نشود.
- هر گام یک Commit جدا داشته باشد، و هر تغییر دستیار قبل از Commit با `git diff` خوانده شود.

**تحویل**

Pull Request شاخه `week7-deploy` به مخزن Gang of Forty (همان Pull Request شماره ۷). توضیح Pull Request شامل این بخش‌ها باشد، هیچ‌کدام خالی نباشد:

1. **بخش `## Live URL`:** آدرس production، و آدرس یک preview از گام ۳.
2. **بخش `## Workflow run`:** لینک یک اجرای سبز روی `main` در `<slug>-shop`.
3. **بخش `## AI usage`:** کدام ابزار و کدام مدل؛ برای چه کارهایی (گام‌های ۲، ۴ و ۵ حداقل)؛ و **دست‌کم یک اشتباه دستیار** که گرفتید و چطور فهمیدید.
4. **بخش `## MCP check`:** جدول گام ۴ (Console و درخواست‌های ناموفق) روی آدرس زنده، که در نسخه آخر خالی است.
5. **تصویرها:** گزارش Lighthouse، و `docs/mobile.png`.
6. **چک‌لیست Definition of Done** با موارد انجام‌شده علامت‌خورده، و امتیازهای اضافه‌ای که انجام دادید.
7. **دو سؤال کوتاه:** چرا `AGENTS.md` را خودتان نوشتید و نه دستیار؟ چرا Skill انتشار، Push را به شما می‌سپارد؟

## معیار انجام (Definition of Done)

**سطح قبولی (۱۰۰ امتیاز)**

- ☐ فایل `shop.json` با `"week": 7` و `"liveUrl"`؛ اسکریپت `ci` در `package.json` و `npm run ci` سبز
- ☐ فایل `AGENTS.md` نوشته خودتان، حداقل ۱۰ خط، مخصوص همین فروشگاه: دستورها، پوشه‌ها و قانون‌های import، موارد ممنوع (و `CLAUDE.md` با `@AGENTS.md` برای Claude Code)
- ☐ فایل `Dockerfile` دو مرحله‌ای (آخرین `FROM` همان nginx است)، `package.json` قبل از `COPY . .`؛ `.dockerignore` با `node_modules`، `dist`، `.vercel` و `.env*`؛ `nginx.conf` با `try_files` و `/api/`
- ☐ مخزن عمومی `<slug>-shop` با `deploy.yml`: job های `check`، `docker` و `deploy` (با `needs: check`) سبز روی `main`؛ یک آدرس preview از یک Pull Request؛ `main` محافظت‌شده
- ☐ آدرس production کار می‌کند و محصولات از `/api/` می‌آیند
- ☐ سرور MCP مرورگر وصل؛ جدول Console و درخواست‌های ناموفق روی آدرس زنده خالی؛ `docs/mobile.png`
- ☐ فایل `.claude/skills/release/SKILL.md` با `name` و `description`؛ نسخه `1.0.0` با همین Skill منتشر شده
- ☐ فایل `README.md` با لینک زنده، تصویر موبایل، دستورهای اجرا و Docker و نشان CI؛ `CHANGELOG.md` با `1.0.0`؛ تصویر Lighthouse در Pull Request
- ☐ سایت زنده با RTL، ارقام فارسی، Console تمیز
- ☐ همان Pull Request شماره ۷ با بخش‌های `Live URL`، `Workflow run`، `AI usage` و `MCP check`، و CI مخزن Gang of Forty سبز

**امتیاز اضافه (تا ۴۵ امتیاز)**

- ☐ فایل `evals.md` با ۵ کار و جدول «بدون / با AGENTS.md» (۱۰)
- ☐ یک job به نام `publish` و Image روی `ghcr.io` با تگ `1.0.0` که با `docker run` بالا می‌آید (۱۰)
- ☐ اجرای قرمز در `<slug>-shop` که دستیار از راه MCP گیت‌هاب خواند و درست کرد، با Token محدود (۱۰)
- ☐ تمرین بازگشت: `1.0.1` با باگ، `revert` و `1.0.2`، زمان بازگشت و لینک سه اجرا (۱۵)
