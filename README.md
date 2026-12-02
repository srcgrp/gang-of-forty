# 🧺 دار و دسته چهل‌نفره — Gang of Forty

A Persian online grocery built by 40 bootcamp learners over **7 weeks**.
Each learner owns **one supermarket** under `shops/<slug>/` and grows it every week:
plain HTML/CSS in Week 1 → live API → TypeScript → layered architecture → React → multi-page routes → its own release pipeline in Week 7.

یک سوپرمارکت آنلاین فارسی که ۴۰ شرکت‌کننده بوت‌کمپ در **۷ هفته** می‌سازند.
هر نفر صاحب **یک سوپرمارکت** در پوشه `shops/<slug>/` است و هر هفته آن را کامل‌تر می‌کند.

> ⚠️ **Shops are still live / فروشگاه‌ها هنوز در حال ساخت‌اند.**
> Students are still pushing their weekly tasks. Teachers and maintainers: **do not change anything inside `shops/`**,
> not even to fix a typo or delete a stray `dist/`. Tell the owner in their PR instead.
> منتورها و نگه‌دارنده‌ها: به هیچ فایلی داخل `shops/` دست نزنید؛ اصلاح را در PR به صاحب فروشگاه بگویید.

## Rules / قوانین

1. **Only edit your own folder:** `shops/<your-slug>/`. CI rejects PRs that touch anything else.
   فقط فایل‌های پوشه خودت را تغییر بده.
2. **Never push to `main`.** Always use a branch and a Pull Request.
3. **Your HTML must pass the validator.** CI runs it on the files you change.
4. Keep your slug for all 6 weeks. / اسم (slug) خودت را تا آخر نگه دار.

## Week 1: claim your shop / هفته اول: غرفه‌ات را بگیر

Pick a free shop from the table below (the landing page shows which ones are taken), then:

```bash
git clone git@github.com:srcgrp/gang-of-forty.git
cd gang-of-forty
git checkout -b feat/<slug>-w1
```

Open `shops/<slug>/index.html` and put your name in the author tag:

```html
<meta name="author" content="Your first name">
```

Use a first name or a nickname: everyone who visits the site can see it.

```bash
git add shops/<slug>
git commit -m "Claim <slug> shop"
git push -u origin feat/<slug>-w1
```

Open a Pull Request, write a short description in Markdown, and ask your mentor for a review.
Once it's merged, your name appears on the landing page. 🎉

## Every week after / هفته‌های بعد

```bash
git switch main
git pull
git checkout -b feat/<slug>-w<week>
# work only inside shops/<slug>/
```

## Preview locally / دیدن روی سیستم خودت

- Double-click `index.html` to open the landing page.
- Shops with a `package.json` (week 3+): `cd shops/<slug> && npm install && npm run dev`.
- To use `fetch` (`api/*.json`), serve the folder over http: VS Code **Live Server**,
  or `python3 -m http.server` and open http://localhost:8000

## Learning path timeline / نقشه مسیر یادگیری

`main` today holds 40 shops in very different states, so `HEAD` is **not** a starting point.
Use the commits below as checkpoints. Every hash is on `main`, so anyone with a clone can open it.

`main` امروز نقطه شروع نیست. برای دیدن پروژه خالی یا وضعیت هر هفته از این Checkpointها استفاده کنید.

### Starter checkpoints (before any student code) / نسخه‌های خالی

These commits are maintainer-only: no student PR is merged yet.

| Commit | Date | What it adds | Use it for |
|---|---|---|---|
| `0659b51a` | 2026-09-24 | Landing page + 40 placeholder shops (old cartoon slugs) | history only |
| `5524a1ec` | 2026-09-25 | The 40 shops renamed to engineering principles (`dry`, `kiss`, …) | **Week 1 start** |
| `353c4001` | 2026-10-05 | `api/*.json` mock (products, categories, offers, stock) | **Week 2 start** |
| `69687356` | 2026-10-10 | `api/shops.json`, updated API, landing built from data | Week 2 live coding |
| `7755a0b4` | 2026-10-12 | Landing HTML ready for live coding | Week 2 live coding |
| `edb93b02` | 2026-10-20 | Landing logic in `script.js` and `script.ts` | **Empty project, all API ready: start a full path here** |

### Week by week / هفته به هفته

"End of week on `main`" is the merge that closed that week's review round.
Weeks overlap because late PRs were merged after the next week started, so a shop can be ahead or behind the week its checkpoint shows.

| Week | Topic / موضوع | Task | Branch pattern | End of week on `main` | Reference PRs (merge commit) |
|---|---|---|---|---|---|
| 1 | HTML & CSS shop page / صفحه فروشگاه با HTML و CSS | [week1.md](docs/weeks/week1.md) | `feat/<slug>-w1-shop` | `2a8639e4` (2026-10-20) | `broken-windows` `e5b53ec5`, `idempotency` `2a8639e4` |
| 2 | `fetch` + live API / سوپرمارکت زنده | [week2.md](docs/weeks/week2.md) | `feat/<slug>-w2-api` | `a5439e42` (2026-10-23) | `big-o` `43b1b0c3`, `broken-windows` `433f16f5` |
| 3 | npm, TypeScript, Vite | [week3.md](docs/weeks/week3.md) | `feat/<slug>-w3-ts` | `cd22c08e` (2026-10-29) | `big-o` `cffa6497`, `liskov` `78eeeceb` |
| 4 | Layers, validation, release-ready / امن، مرتب و آماده انتشار | [week4.md](docs/weeks/week4.md) | `feat/<slug>-w4-arch` | `66844c56` (2026-11-16) | `big-o` `1ce01b1d`, `broken-windows` `b4b64d01` |
| 5 | React / سوپرمارکت با React | [week5.md](docs/weeks/week5.md) | `feat/<slug>-w5-react` | `9a123a73` (2026-11-21) | `liskov` `d583def7`, `yagni` `7d396037` |
| 6 | Routes + shared state / چندصفحه‌ای | [week6.md](docs/weeks/week6.md) | `feat/<slug>-w6-routes` | `085ad7ac` (2026-11-28) | `big-o` `7018fb90`, `liskov` `f15e959e` |
| 7 | Release with a coding assistant: Docker, CI/CD, Vercel / انتشار | [week7.md](docs/weeks/week7.md) | `week7-deploy` | in progress | (none yet) |

Week 7 goes past this repo: each shop is split out with `git subtree split` into its own `<slug>-shop` repo with its own pipeline and Vercel URL.

### How to use a checkpoint / استفاده از Checkpointها

```bash
# Look at the empty project without touching your branch
git worktree add ../gof-empty edb93b02

# Start a full 7-week path from the empty project (practice only, never push this to main)
git switch -c practice/<slug> edb93b02

# See the whole repo as it was at the end of week 3
git switch --detach cd22c08e      # come back with: git switch main

# Every merged week of one shop
git log --merges --oneline -i --grep "<slug>-w" main

# One shop at one checkpoint, and what changed between two weeks
git show cd22c08e:shops/big-o/index.html
git diff cffa6497 1ce01b1d -- shops/big-o
```

**Suggested path for a new student or teacher:** start at `edb93b02`, read `docs/weeks/week1.md`, do the task,
then compare your shop with the reference PRs for that week. Repeat for weeks 2–7.

**مسیر پیشنهادی:** از `edb93b02` شروع کنید، تمرین هر هفته را از `docs/weeks/` بخوانید و انجام دهید و بعد با PRهای نمونه همان هفته مقایسه کنید.

### History quirks / نکته‌های تاریخچه

- `eca39ee0` (2026-10-20) merged a local maintainer branch with the remote. Before it, the first-parent history is maintainer-only. After it, early week 1–4 PRs show up together.
- Some branches use a nickname instead of the slug: `saramarket` → `broken-windows`, `vania` → `least-surprise`, `Failfast-T<n>-W<n>` → `fail-fast`, `task2-premature-optimization` → `premature-optimization`, `open-close` → `open-closed`.
- Some week PRs were stacked: a shop's week 2 work can arrive inside its week 3 merge.
- The tag `w6-final` (`4921aa65`) is a backup of the `dry` shop, not a course-wide checkpoint.
- `fail-fast`, `least-surprise` and `spaghetti` committed their `dist/` builds. That's harmless; leave them alone.

## What the landing card shows

Mentors copy these from your page into `api/shops.json` (you never edit it):

| From your `shops/<slug>/index.html` | Shown on the landing card |
|---|---|
| `<title>` | shop name |
| `<meta name="description">` | tagline |
| `<meta name="author">` | owner (empty = free shop) |

## The 40 shops / ۴۰ سوپرمارکت

| # | | Name | slug |
|---|---|---|---|
| 1 | 🔁 | DRY | `dry` |
| 2 | 🪶 | KISS | `kiss` |
| 3 | ✂️ | YAGNI | `yagni` |
| 4 | 🧩 | ترکیب به جای وراثت | `composition` |
| 5 | ✅ | TDD | `tdd` |
| 6 | 🧼 | کد تمیز | `clean-code` |
| 7 | 🛠️ | ریفکتور | `refactor` |
| 8 | 👃 | بوی کد | `code-smell` |
| 9 | ⛺ | قانون پیشاهنگ | `boy-scout` |
| 10 | 📨 | قانون دیمیتر | `demeter` |
| 11 | 🔄 | لیسکوف | `liskov` |
| 12 | 🚪 | باز-بسته | `open-closed` |
| 13 | 💥 | شکست سریع | `fail-fast` |
| 14 | 🦆 | اردک پلاستیکی | `rubber-duck` |
| 15 | 🪟 | پنجره شکسته | `broken-windows` |
| 16 | 🎯 | گلوله رسام | `tracer-bullet` |
| 17 | 📐 | تعامد | `orthogonality` |
| 18 | ⏱️ | بیگ‌او | `big-o` |
| 19 | 🏢 | قانون کانوی | `conway` |
| 20 | 📅 | قانون بروکس | `brooks` |
| 21 | 🗂️ | جداسازی دغدغه‌ها | `separation` |
| 22 | 😮 | کمترین شگفتی | `least-surprise` |
| 23 | 🏎️ | بهینه‌سازی زودرس | `premature-optimization` |
| 24 | 🛤️ | قرارداد به جای پیکربندی | `convention` |
| 25 | 🏷️ | نسخه‌بندی معنایی | `semver` |
| 26 | 🔺 | قضیه CAP | `cap` |
| 27 | 🔂 | خودتوانی | `idempotency` |
| 28 | 🗄️ | کش | `cache` |
| 29 | ⚖️ | متعادل‌کننده بار | `load-balancer` |
| 30 | 🚦 | محدودیت نرخ | `rate-limit` |
| 31 | 🧊 | ماژول عمیق | `deep-module` |
| 32 | 🙈 | پنهان‌سازی اطلاعات | `info-hiding` |
| 33 | 🗺️ | برنامه‌نویسی راهبردی | `strategic` |
| 34 | 🧯 | حذف خطا از ریشه | `define-errors-out` |
| 35 | 🏁 | شرایط رقابتی | `race-condition` |
| 36 | 🔒 | بن‌بست | `deadlock` |
| 37 | 📬 | کارگزار پیام | `message-broker` |
| 38 | 🔌 | قطع‌کننده مدار | `circuit-breaker` |
| 39 | 🧪 | ACID | `acid` |
| 40 | 🍕 | شاردینگ | `sharding` |
