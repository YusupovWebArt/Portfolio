import type { BlogPost } from '../types'

export const migratingNextjs16VercelToCloudflareWorkersPost: BlogPost = {
  slug: 'migrating-nextjs-16-vercel-to-cloudflare-workers-zero-cost-rag',
  title: {
    en: 'Migrating Next.js 16 from Vercel to Cloudflare Workers: $0/Month Unlimited Static Assets, 1.22ms Hybrid RAG & DevSecOps',
    ua: 'Міграція Next.js 16 з Vercel на Cloudflare Workers: $0/міс, безлімітна статика, 1.22ms Hybrid RAG та DevSecOps',
    es: 'Migración de Next.js 16 de Vercel a Cloudflare Workers: $0/mes, activos estáticos ilimitados, Hybrid RAG en 1.22ms y DevSecOps',
    de: 'Migration von Next.js 16 von Vercel zu Cloudflare Workers: $0/Monat, unlimitierte Static Assets, 1,22ms Hybrid RAG & DevSecOps',
  },
  description: {
    en: 'Why I moved a 4-locale Next.js 16 platform (560 static pages / 552 URLs) and autonomous Hybrid RAG API off a shared 10 GB serverless origin cap onto Cloudflare Workers + Static Assets, cutting Edge CPU from 206ms to 1.22ms with dual CI/CD, 7 OWASP security headers, and zero SEO/GEO regressions.',
    ua: 'Чому я переніс 4-мовну платформу Next.js 16 (560 статичних сторінок / 552 URL) і автономний Hybrid RAG API із лімітованого 10 GB serverless-хостингу на Cloudflare Workers + Static Assets, знизивши CPU на Edge із 206ms до 1.22ms із подвійним CI/CD, 7 OWASP-заголовками безпеки і нульовими втратами SEO/GEO.',
    es: 'Por qué migré en solitario una plataforma Next.js 16 en 4 idiomas (560 páginas estáticas / 552 URLs) y su API Hybrid RAG desde un límite compartido de 10 GB a Cloudflare Workers + Static Assets, reduciendo la CPU en Edge de 206ms a 1.22ms con CI/CD dual, 7 cabeceras OWASP y cero regresiones SEO/GEO.',
    de: 'Warum ich eine 4-sprachige Next.js 16 Plattform (560 statische Seiten / 552 URLs) samt autonomer Hybrid-RAG-API von einem 10-GB-Origin-Limit auf Cloudflare Workers + Static Assets migrierte, die Edge-CPU von 206ms auf 1,22ms senkte und Dual-CI/CD, 7 OWASP-Header sowie SEO/GEO-Paritaet sicherstellte.',
  },
  date: '2026-11-28',
  readTime: {
    en: '11 min read',
    ua: '11 хв читання',
    es: '11 min de lectura',
    de: '11 Min. Lesezeit',
  },
  category: 'architecture',
  categoryLabel: {
    en: 'Cloud Architecture & DevSecOps',
    ua: 'Хмарна архітектура та DevSecOps',
    es: 'Arquitectura Cloud y DevSecOps',
    de: 'Cloud-Architektur & DevSecOps',
  },
  tags: [
    'Cloudflare Workers',
    'Next.js 16',
    'CI/CD',
    'DevSecOps',
    'UptimeRobot',
    'Hybrid RAG',
    'BM25',
    'SEO',
    'GEO',
  ],
  author: {
    name: 'Artur Yusupov',
    role: {
      en: 'Fullstack Web Engineer & AI Developer',
      ua: 'Fullstack веб-інженер та AI-розробник',
      es: 'Ingeniero Web Fullstack y Desarrollador IA',
      de: 'Fullstack Web-Engineer & KI-Architekt',
    },
  },
  coverImage: '/Portfolio/images/blog/cover-cloudflare-workers-nextjs-rag.svg',
  isProjectDeepDive: true,
  appliedProjects: [
    {
      projectId: 29500,
      slug: 'yusupovartur-nextjs-portfolio',
      name: 'Next.js 16 & Hybrid RAG Portfolio Platform',
      note: {
        en: 'Runs live in production (560 static pages, 552 sitemap URLs, 3,867+ assets, /api/chat) on Cloudflare Workers + Static Assets at $0/month with 1.22ms median Worker CPU and 0 errors.',
        ua: 'Працює у продакшені (560 статичних сторінок, 552 URL у sitemap, 3 867+ файлів, /api/chat) на Cloudflare Workers + Static Assets за $0/міс із медіанним CPU 1.22ms і 0 помилок.',
        es: 'Opera en producción (560 páginas estáticas, 552 URLs en sitemap, 3.867+ archivos, /api/chat) sobre Cloudflare Workers + Static Assets a $0/mes con 1.22ms de CPU mediana y 0 errores.',
        de: 'Laeuft produktiv (560 statische Seiten, 552 Sitemap-URLs, 3.867+ Assets, /api/chat) auf Cloudflare Workers + Static Assets fuer $0/Monat mit 1,22ms Median-CPU und 0 Fehlern.',
      },
    },
  ],
  tldr: {
    en: [
      'A sibling project on a shared hobby account exceeded the 10 GB Fast Origin Transfer quota (20.84 GB) and paused the entire account for 30 days, taking down my healthy portfolio that used only 8.38 MB.',
      'I migrated solo with a Spec-Driven AI workflow to Cloudflare Workers + Static Assets ($0/month): 99.5%+ of traffic (560 static Next.js 16 pages / 552 localized URLs, 3,867+ files) hits unlimited Static Assets directly with 0 Worker invocations.',
      'Only POST /api/chat runs on the Worker (run_worker_first: ["/api/*"]). Prebuilding the 349-chunk / 17,900+-token inverted BM25 index at build time cut Worker CPU from 206ms down to 1.22ms median (~168x faster).',
      'Dual CI/CD (Cloudflare Workers Builds + 9-gate GitHub Actions pipeline with 285 automated tests), all 7 OWASP HTTP security headers (including HSTS + CSP), Cloudflare WAF custom probe-blocking rules (with Bot Fight Mode & AI Labyrinth off for GEO), 552 GSC URLs, IndexNow, and llms.txt operate with zero regressions.',
    ],
    ua: [
      'Сусідній проєкт у спільному хобі-акаунті перевищив квоту 10 GB Fast Origin Transfer (20.84 GB) і поставив на паузу весь акаунт на 30 днів, вимкнувши моє здорове портфоліо, яке витратило лише 8.38 MB.',
      'Працюючи solo з Spec-Driven AI workflow, я переніс платформу на Cloudflare Workers + Static Assets ($0/міс): 99.5%+ трафіку (560 статичних сторінок Next.js 16 / 552 локалізовані URL, 3 867+ файлів) обслуговується безлімітною статикою з 0 викликів Worker.',
      'Лише POST /api/chat виконується у Worker (run_worker_first: ["/api/*"]). Передзбірка інвертованого BM25-індексу (349 чанків, 17 900+ токенів) на етапі білду знизила CPU з 206ms до 1.22ms (~168x швидше).',
      'Подвійний CI/CD (Cloudflare Workers Builds + 9 гейтів GitHub Actions і 285 автотестів), усі 7 OWASP-заголовків безпеки (HSTS + CSP), кастомні правила Cloudflare WAF проти сканерів (із вимкненими Bot Fight Mode та AI Labyrinth для GEO), 552 URL у GSC, IndexNow та llms.txt працюють без жодної регресії.',
    ],
    es: [
      'Un proyecto vecino en una cuenta hobby compartida superó la cuota de 10 GB de Fast Origin Transfer (20.84 GB) y pausó toda la cuenta durante 30 días, tirando mi portafolio sano que solo consumía 8.38 MB.',
      'Migré en solitario con un flujo Spec-Driven AI a Cloudflare Workers + Static Assets ($0/mes): más del 99.5% del tráfico (560 páginas Next.js 16 / 552 URLs localizadas, 3.867+ archivos) se sirve desde Static Assets ilimitados con 0 invocaciones de Worker.',
      'Solo POST /api/chat ejecuta el Worker (run_worker_first: ["/api/*"]). Precompilar el índice invertido BM25 (349 chunks, 17.900+ tokens) en build redujo la CPU de 206ms a 1.22ms mediana (~168x más rápido).',
      'CI/CD dual (Cloudflare Workers Builds + pipeline de 9 controles en GitHub Actions con 285 tests), las 7 cabeceras OWASP (HSTS + CSP), reglas personalizadas Cloudflare WAF contra escáneres (con Bot Fight Mode y AI Labyrinth desactivados para GEO), 552 URLs en GSC, IndexNow y llms.txt operan sin regresiones.',
    ],
    de: [
      'Ein Nachbarprojekt in einem gemeinsamen Hobby-Account ueberschritt das 10-GB-Fast-Origin-Transfer-Limit (20,84 GB) und pausierte den gesamten Account fuer 30 Tage - inklusive meines Portfolios mit nur 8,38 MB Verbrauch.',
      'Ich migrierte solo im Spec-Driven-AI-Workflow auf Cloudflare Workers + Static Assets ($0/Monat): 99,5 %+ des Traffics (560 Next.js 16 Seiten / 552 lokalisierte URLs, 3.867+ Dateien) laufen direkt ueber unlimitierte Static Assets mit 0 Worker-Aufrufen.',
      'Nur POST /api/chat nutzt den Worker (run_worker_first: ["/api/*"]). Durch Build-Time-Vorberechnung des invertierten BM25-Index (349 Chunks, 17.900+ Tokens) sank die Worker-CPU von 206ms auf 1,22ms Median (~168x schneller).',
      'Dual-CI/CD (Cloudflare Workers Builds + 9-stufige GitHub-Actions-Pipeline mit 285 automatisierten Tests), alle 7 OWASP-Header (inkl. HSTS + CSP), Cloudflare-WAF-Custom-Rules gegen Scanner (Bot Fight Mode & AI Labyrinth fuer GEO bewusst aus), 552 GSC-URLs, IndexNow und llms.txt laufen ohne Regression.',
    ],
  },
  content: {
    en: `
### 1. Why I Dropped My Previous Hosting Model

For over a year, my Next.js 16 portfolio platform (now grown to 560 static pages / 552 localized routes across English, Ukrainian, Spanish, and German, 71 case studies, 56 engineering articles, and an autonomous Hybrid RAG AI assistant) ran on a shared Vercel Hobby team account.

On paper, that setup looked effortless: push to \`master\`, get automatic builds, edge caching, and serverless API routes. In practice, it hid a structural **blast-radius flaw**:

1. **Account-Wide Hard Bandwidth Cutoff:** The Hobby tier enforces a shared **10 GB Fast Origin Transfer** quota across every project in the account.
2. **Noisy Neighbor Failure:** One unrelated sibling project with uncached SSR and broad middleware burned **20.84 GB** (over 28,000 middleware invocations in 12 hours), triggering an immediate **30-day pause of the entire account**.
3. **Collateral Downtime:** My healthy portfolio site had consumed just **8.38 MB and 291 requests** in 12 hours, yet returned HTTP 503/402 across all indexed pages.

The engineering lesson was unambiguous: **never serve static HTML, WebP/PNG media, sitemaps, and RSS feeds behind a metered serverless origin quota**, and never couple a mission-critical personal brand or B2B storefront to a shared blast radius.

---

### 2. Why I Chose Cloudflare Workers + Static Assets ($0/Month)

Rather than paying for metered bandwidth or spinning up duplicate hobby accounts (which violates platform fair-use rules), I redesigned the deployment solo with a Spec-Driven AI workflow around a **Static-First Hybrid Edge** model on **Cloudflare Workers + Static Assets**:

| Dimension | Old Setup (Shared Serverless Hobby) | Current Setup (Cloudflare Workers + Static Assets) |
| :--- | :--- | :--- |
| **Static Bandwidth & Requests** | 10 GB/mo Fast Origin Transfer cap (hard pause) | **Unlimited & Free** (Static Assets bypass Worker) |
| **Static Asset Capacity** | Shared deployment storage limits | **20,000 files limit** (3,867+ emitted in \`./out\`), up to 25 MiB/file |
| **Dynamic API Quota (\`/api/chat\`)** | Metered functions + middleware invocations | **100,000 Worker invocations/day** (resets daily 00:00 UTC) |
| **Worker CPU Time (Measured)** | Cold-start Node runtime | **1.22 ms median** (10 ms Free limit, ~8x margin) |
| **Build Pipeline Quota** | Shared queue | **3,000 build minutes/mo** (~1.5 min/deploy) |
| **Monthly Infrastructure Cost** | $0 (with 30-day outage risk) or $20+/seat | **$0/month** |

#### How Traffic Splits at the Edge

In \`wrangler.jsonc\`, one single setting unlocks unlimited static delivery:

\`\`\`json
{
  "name": "yusupovartur-portfolio",
  "main": "worker/index.ts",
  "compatibility_date": "2026-11-24",
  "compatibility_flags": ["nodejs_compat"],
  "assets": {
    "directory": "./out",
    "binding": "ASSETS",
    "html_handling": "drop-trailing-slash",
    "not_found_handling": "404-page",
    "run_worker_first": ["/api/*"]
  }
}
\`\`\`

Because \`run_worker_first\` matches **only** \`/api/*\`:
- **99.5%+ of requests** (all 560 static HTML pages, JS/CSS chunks, WebP/PNG images, \`sitemap.xml\`, \`feed.xml\`, \`llms.txt\`) are served directly by Cloudflare Static Assets with **0 Worker invocations**.
- **Only \`POST /api/chat\`** wakes the V8 isolate in \`worker/index.ts\`, which rejects non-POST methods with \`405\`, syncs encrypted Worker Secrets into \`process.env\`, and invokes my Next.js route handler.

---

### 3. Dual CI/CD Architecture & Automated Build Pipeline

Every \`git push origin master\` triggers two independent pipelines:

1. **Primary Production (Cloudflare Workers Builds -> \`www.yusupovartur.com\`):**
   - Runs \`pnpm run build:cf\` (\`scripts/build-cf-workers.mjs\`):
     1. Generates the prebuilt inverted BM25 RAG index + synchronized \`SITE_STATS\` (\`node scripts/generate-rag-index.mjs\`).
     2. Temporarily parks \`app/api\` and \`proxy.ts\` (restored in \`finally\` + \`SIGINT\`/\`SIGTERM\` traps) because Next.js \`output: 'export'\` rejects \`force-dynamic\` routes.
     3. Executes \`CF_STATIC_EXPORT=1 next build\` to emit all 560 static pages (552 localized sitemap URLs, 3,867+ assets) into \`./out\`.
     4. Verifies all 15 critical output artifacts (\`en/ua/es/de.html\`, \`en/legal-notice.html\`, \`404.html\`, \`sitemap.xml\`, \`robots.txt\`, \`feed.xml\`, \`llms.txt\`, \`llms-full.txt\`, IndexNow key, \`.well-known/security.txt\`, \`_headers\`, \`_redirects\`).
   - Runs \`npx wrangler deploy\` (~1m 30s total build + deploy time).

2. **Secondary SPA Mirror & DevSecOps Gate (GitHub Actions -> \`gh-pages\`):**
   - Runs a strict **9-stage verification pipeline** on Node.js 24 LTS + \`pnpm --frozen-lockfile\`:
     - **Gitleaks** secret scan (SHA-256 verified binary)
     - **SAST:** \`pnpm exec tsc --noEmit\` (strict zero-\`any\`) and \`pnpm lint\`
     - **TDD:** \`pnpm test\` (49 Vitest suites, 270 unit/component/security specs)
     - **SCA:** \`pnpm audit --prod --audit-level=high\`
     - **Vite Production Build + Contact Leak Scan:** \`pnpm build\` + \`node scripts/check-contact-leak.mjs\` (verifies zero plaintext email/phone strings in built HTML/JS)
     - **A11y & CWV:** 15 Playwright E2E + axe-core dark/light WCAG 2.2 AA / EAA (Ley 11/2023 / EN 301 549) checks + Lighthouse CI
   - Only when all 9 gates pass (285 automated tests total) does GitHub Actions publish \`dist/\` to the \`gh-pages\` fallback mirror.

---

### 4. The Hidden Trap I Hit & Solved: Cutting Edge CPU from 206ms to 1.22ms

The migration worked immediately - until I inspected Cloudflare Analytics and spotted **\`CPU time P90: 206 ms\`**.

Cloudflare Workers Free enforces a **10 ms CPU time limit** per invocation. Although Cloudflare occasionally allows cold-start bursts when host capacity is spare (so errors were still 0), running at 206 ms is a ticking \`Error 1102\` time bomb under real traffic.

Profiling the exact bundled Worker locally revealed **three hidden CPU killers**:

1. **Runtime Index Construction (~380 ms on cold start):** On the first \`/api/chat\` request, \`knowledge.ts\` built hundreds of multilingual chunks on the fly, ran Markdown heading regexes over 4-language articles, and tokenized megabytes of text into BM25 maps.
2. **Dead Markdown Weight (3.4 MB in Worker bundle):** Importing \`allBlogPosts\` pulled full long-form Markdown bodies into the Worker bundle even though \`/api/chat\` only ever uses titles, descriptions, TL;DRs, and slugs.
3. **Regex Compilation Storm (~52 ms on unmatched queries):** \`matchesFaqKeyword()\` compiled 150+ Unicode \`new RegExp(..., 'iu')\` objects with \`\\p{L}\\p{N}\` on the fly during every unmatched query, while \`resolveProjectFromQuery()\` ran up to 25 redundant times per request.

#### The Engineering Fix

- **Build-Time Inverted BM25 Index:** \`scripts/generate-rag-index.mjs\` precomputes all chunks (currently **349 chunks** across 71 projects and 56 articles, **17,900+ indexed tokens**) as flat interleaved \`[docIdx, tf, ...]\` posting arrays, pre-folded titles/technologies, and lightweight \`blogSummaries\` (stripping ~3.4 MB of raw Markdown from the Worker).
- **Zero-Allocation Scoring & Fuzzy Search:** \`retrieveKnowledge()\` scores only matched postings into \`Float64Array\` accumulators; \`damerauLevenshteinDistance()\` reuses 3 module-level \`Int32Array\` scratch buffers; \`PROJECT_BY_SLUG\` uses O(1) \`Map\` lookups with bounded query memoization.
- **Fast-Path FAQ Matching:** \`matchesFaqKeyword()\` short-circuits 99.5% of non-matches with \`lower.indexOf(lowerKw) === -1\` before touching a cached \`RegExp\`.
- **Lazy OpenAI SDK Loading:** \`@ai-sdk/openai\`, \`ai\`, and \`zod\` tools load dynamically only when \`OPENAI_API_KEY\` is configured, and unused LLM prompt assembly is skipped in \`$0/mo\` local RAG mode.

#### Verified Production Metrics on Cloudflare Edge

| Metric | Before Optimization | After Optimization | Improvement |
| :--- | :---: | :---: | :---: |
| **Worker CPU Time (Cloudflare Edge)** | \`206 ms\` peak | **\`1.22 ms\` median** | **~168x faster** |
| **Wall Time (Cloudflare Edge)** | \`215 ms\` | **\`11 ms\`** | **~19.5x faster** |
| **Memory Usage (Isolate)** | \`34 MB\` peak | **\`17.93 MB\` P50 / \`24.63 MB\` P90** | Well inside 128 MB cap |
| **Worker Errors** | \`0\` (burst-dependent) | **\`0\`** (deterministic <10ms) | Production-safe on Free |

---

### 5. DevSecOps, SEO & GEO Parity at the Edge

Moving off Vercel meant I could no longer rely on \`vercel.json\` or Next.js runtime middleware for headers and redirects. I achieved **100% parity** natively in Cloudflare:

- **HTTP Security Headers (\`public/_headers\` + \`worker/index.ts\`):** Every static page and API response emits all 7 OWASP headers: \`Strict-Transport-Security\` (\`max-age=63072000; includeSubDomains\`), \`Content-Security-Policy\`, \`X-Content-Type-Options: nosniff\`, \`X-Frame-Options: DENY\`, \`Referrer-Policy: strict-origin-when-cross-origin\`, \`Permissions-Policy\`, and \`Cross-Origin-Opener-Policy: same-origin\`. API responses additionally enforce \`Cache-Control: no-store, max-age=0\`.
- **Transport, WAF & Crawler-Safe GEO Hardening:** \`SSL/TLS Full\` (TLS 1.3), **Always Use HTTPS** enabled, **Cloudflare Managed Ruleset** plus custom WAF rules blocking vulnerability probes (\`.git\`, \`.env\`, \`wp-login\`), while **Bot Fight Mode** and **AI Labyrinth** remain intentionally disabled so Googlebot and AI search crawlers (ChatGPT-User, ClaudeBot, Perplexity, Applebot) are never challenged. Backed by DNS email auth (\`SPF\`/\`DKIM\`/\`DMARC\` via Cloudflare Email Routing + Brevo), self-hosted GDPR variable fonts (\`@fontsource-variable\`), and HMAC-SHA256 rate limiting (\`15 req/hour\`) keyed on \`cf-connecting-ip\` with \`RATE_LIMIT_SALT\`.
- **24/7 SRE Observability (UptimeRobot + Cloudflare Observability):** External synthetic HTTP/HTTPS monitoring via **UptimeRobot** guarantees instant outage alerts independent of hosting provider dashboards, complemented by **Cloudflare Workers Observability**, **GitHub Dependabot**, and \`pnpm verify:live\` post-deploy header smoke checks.
- **Canonical SEO Redirects:**
  - Zone-level **301 Redirect Rule** (\`https://yusupovartur.com/*\` -> \`https://www.yusupovartur.com/\${1}\`) with **Preserve query string** enabled so UTM tags and \`?chat=estimator\` deep links survive intact.
  - Permanent **301/308 redirects** in \`public/_redirects\` for \`/\` -> \`/en\` and legacy slugs across all 4 locales.
- **Verified Indexing & GEO:**
  - Google Search Console tracks the full domain sitemap (**552 localized URLs** across \`en/ua/es/de\`).
  - IndexNow submits updated URLs automatically via the verified key file (\`HTTP 200\`).
  - \`/feed.xml\`, \`/llms.txt\`, \`/llms-full.txt\`, and 1200x630 PNG blog OG covers remain 100% static and instant, alongside **EU AI Act (Reg. 2026/1744 Art. 50)** disclosure on the chat assistant.

---

### 6. Honest Trade-Offs: When NOT to Use This Architecture

No architecture is universal. You should **not** use Next.js static export + thin Cloudflare Worker if your app requires:
- Per-request dynamic SSR personalized by session cookies across hundreds of routes (use OpenNext on Cloudflare Workers or a containerized Node server instead).
- Heavy server-side CPU workloads (>10 ms) on the Free tier without upgrading to Workers Paid ($5/month for 30,000 ms CPU).

However, for **B2B platforms, engineering blogs, portfolios, documentation portals, and marketing sites** with a handful of targeted API routes, combining **Next.js 16 Static Export + Cloudflare Static Assets + Prebuilt Edge RAG** gives you sub-2ms compute, unlimited bandwidth, strict DevSecOps compliance, and \`$0/month\` predictable operations.
`,
    ua: `
### 1. Чому я відмовився від попередньої моделі хостингу

Понад рік моя платформа портфоліо на Next.js 16 (зараз це вже 560 статичних сторінок / 552 локалізовані URL у EN/UA/ES/DE, 71 кейс, 56 інженерних статей і автономний Hybrid RAG AI-асистент) працювала у спільному акаунті Vercel Hobby.

На папері все виглядало ідеально: пуш у \`master\`, автозбірка та serverless-функції. На практиці ця модель приховувала критичний **ризик спільного радіуса ураження (blast radius)**:

1. **Жорстка квота на весь акаунт:** тариф Hobby обмежує **10 GB Fast Origin Transfer** на місяць сумарно на всі проєкти.
2. **Ефект «шумного сусіда»:** інший проєкт у тому ж акаунті з некешованим SSR і широким middleware витратив **20.84 GB** (понад 28 000 викликів middleware за 12 годин) - і платформа **поставила на паузу весь акаунт на 30 днів**.
3. **Простій здорового сайту:** саме портфоліо спожило лише **8.38 MB і 291 запит** за 12 годин, але стало недоступним по всіх проіндексованих сторінках.

Інженерний висновок простий: **статичний HTML, WebP/PNG-зображення, sitemap і RSS ніколи не повинні залежати від лімітованого serverless origin-трафіку**.

---

### 2. Чому я обрав Cloudflare Workers + Static Assets ($0/міс)

Працюючи solo з Spec-Driven AI workflow, я перевів продакшн на гібридну модель **Static-First Edge** у **Cloudflare Workers + Static Assets**:

| Параметр | Старий підхід (Vercel Hobby) | Актуальний підхід (Cloudflare Workers + Static Assets) |
| :--- | :--- | :--- |
| **Трафік і запити статики** | Ліміт 10 GB/міс (повна пауза акаунта) | **Безлімітно і $0/міс** (Static Assets минають Worker) |
| **Ліміт файлів статики** | Залежить від спільного Deployment Storage | **Ліміт 20 000 файлів** (3 867+ у \`./out\`), до 25 MiB/файл |
| **Динамічний API (\`/api/chat\`)** | Лімітовані функції + middleware | **100 000 викликів Worker на день** (скидання о 00:00 UTC) |
| **CPU-час Worker (у проді)** | Холодний старт Node | **1.22 ms медіана** (ліміт Free - 10 ms, запас ~8x) |
| **Хвилини збірки CI/CD** | Спільна черга | **3 000 хв/міс** (~1.5 хв/деплой) |

Ключовий параметр у \`wrangler.jsonc\` - \`"run_worker_first": ["/api/*"]\`:
- **99.5%+ запитів** (усі 560 статичних HTML-сторінок, JS/CSS, картинки, \`sitemap.xml\`, \`feed.xml\`, \`llms.txt\`) віддаються напряму з Cloudflare Static Assets із **0 викликів Worker**.
- **Лише \`POST /api/chat\`** запускає V8-ізолят \`worker/index.ts\`, який відхиляє не-POST запити кодом \`405\`, прокидає зашифровані Secrets у \`process.env\` і викликає обробник чату.

---

### 3. Подвійний CI/CD і автоматизований білд-пайплайн

Кожен \`git push origin master\` запускає два незалежні конвеєри:

1. **Основний продакшн (Cloudflare Workers Builds -> \`www.yusupovartur.com\`):**
   - Виконує \`pnpm run build:cf\` (\`scripts/build-cf-workers.mjs\`): генерує предзібраний BM25-індекс і синхронізований \`SITE_STATS\`, тимчасово ізолює \`app/api\` і \`proxy.ts\` (з гарантованим відновленням у \`finally\` та обробниках сигналів), запускає \`CF_STATIC_EXPORT=1 next build\` на 560 статичних сторінок у \`./out\` і перевіряє наявність 15 критичних файлів.
   - Виконує \`npx wrangler deploy\` (~1 хв 30 с на повний цикл).

2. **Резервне SPA-дзеркало та DevSecOps-гейт (GitHub Actions -> \`gh-pages\`):**
   - Проганяє **9 обов'язкових гейтів** на Node.js 24 LTS: Gitleaks (пошук секретів), \`tsc --noEmit\` (zero-\`any\`), \`eslint\`, **49 сьютів / 270 тестів Vitest**, \`pnpm audit --prod\`, Vite build + \`check-contact-leak.mjs\` (перевірка відсутності відкритих контактів у зібраному HTML/JS), **15 Playwright E2E + axe-core WCAG 2.2 AA** у темній і світлій темах (разом 285 автотестів) та Lighthouse CI.

---

### 4. Прихована пастка міграції: прискорення CPU із 206ms до 1.22ms

Після першого деплою сайт запрацював одразу, але аналітика Cloudflare показала **\`CPU time P90: 206 ms\`** при безкоштовному ліміті **\`10 ms\`**.

Профілювання реального бандлу Worker виявило 3 головні причини:
1. **Побудова індексу в рантаймі (~380 ms на холодному старті):** формування сотень чанків і токенізація мегабайтів тексту при першому запиті.
2. **3.4 MB зайвого Markdown у бандлі Worker:** імпорт \`allBlogPosts\` тягнув повні тексти всіх статей на 4 мовах, хоча чату потрібні лише заголовки, описи, TL;DR і слаги.
3. **Шторм компіляції регулярок (~52 ms на запит):** \`matchesFaqKeyword()\` на льоту компілював 150+ Unicode-регулярок \`\\p{L}\\p{N}\` на кожен неспівпавший запит.

#### Що я змінив
- **Передзбірка інвертованого BM25-індексу (\`scripts/generate-rag-index.mjs\`):** усі чанки (наразі **349 чанків** по 71 проєкту та 56 статтях, **17 900+ токенів**) у плоских масивах \`[docIdx, tf, ...]\` та легкі \`blogSummaries\` компілюються на етапі білду.
- **Zero-allocation пошук:** \`Float64Array\`-акумулятори в \`retrieveKnowledge()\`, багаторазові \`Int32Array\`-буфери для Damerau-Levenshtein, O(1) \`Map\`-пошук і кешування повторних викликів у межах запиту.
- **Швидке відсікання FAQ:** перевірка \`lower.indexOf(lowerKw) === -1\` миттєво відсіює 99.5% незбігів без виклику \`RegExp\`.
- **Ліниве завантаження OpenAI SDK:** \`@ai-sdk/openai\` та \`ai\` підвантажуються лише за наявності \`OPENAI_API_KEY\`.

Результат на Cloudflare Edge: **Median CPU впав із \`206 ms\` до \`1.22 ms\` (~168x швидше)**, Wall Time \`11 ms\`, пам'ять \`17.93 MB\` P50 (ліміт \`128 MB\`), **\`0\` помилок**.

---

### 5. DevSecOps, SEO та GEO на Edge без втрат

- **Усі 7 OWASP HTTP-заголовків безпеки** (\`HSTS max-age=63072000; includeSubDomains\`, \`CSP\`, \`X-Content-Type-Options\`, \`X-Frame-Options\`, \`Referrer-Policy\`, \`Permissions-Policy\`, \`COOP\`) віддаються через \`public/_headers\` і \`worker/index.ts\`.
- **Захист трафіку та доступність для AI-краулерів (GEO):** \`SSL/TLS Full\` (TLS 1.3), **Always Use HTTPS**, кастомні правила **Cloudflare WAF** (блокування \`.git\`, \`.env\`, \`wp-login\` сканерів) + **Cloudflare Managed Ruleset**; водночас **Bot Fight Mode** та **AI Labyrinth** навмисно вимкнені, щоб пошукові й AI-краулери вільно індексували сайт. Додатково: \`SPF\`/\`DKIM\`/\`DMARC\`, локальні GDPR-шрифти (\`@fontsource-variable\`), маркування чату за **EU AI Act ст. 50** та HMAC-SHA256 rate limiting по \`cf-connecting-ip\` із секретом \`RATE_LIMIT_SALT\`.
- **SRE-моніторинг 24/7 (UptimeRobot + Cloudflare Observability):** незалежний зовнішній HTTP/HTTPS-моніторинг **UptimeRobot** миттєво сповіщає про будь-який простій, а **Cloudflare Workers Observability**, **GitHub Dependabot** та скрипт \`pnpm verify:live\` контролюють CPU/RAM, залежності й усі 7 заголовків безпеки на живому проді.
- **SEO та GEO:** правило \`301\` \`yusupovartur.com/* -> www.yusupovartur.com/\${1}\` зі збереженням UTM і \`?chat=estimator\`, \`301/308\`-редиректи легасі-слагів у \`public/_redirects\`, **552 локалізовані URL** у \`sitemap.xml\` (Google Search Console) та автоматичний IndexNow (\`HTTP 200\`), \`/feed.xml\` і \`llms.txt\`.

---

### 6. Чесні обмеження підходу

Ця архітектура не підійде для сервісів із персоналізованим cookie-SSR на кожній сторінці (для них краще OpenNext або контейнерний Node). Але для B2B-сайтів, інженерних блогів, документації та портфоліо з кількома API-ендпоінтами зв'язка **Next.js 16 Static Export + Cloudflare Static Assets + Prebuilt Edge RAG** дає суб-2ms CPU, безлімітний трафік і передбачувані \`$0/міс\`.
`,
    es: `
### 1. Por qué abandoné el modelo de hosting anterior

Durante más de un año, mi plataforma en Next.js 16 (que hoy alcanza 560 páginas estáticas / 552 URLs localizadas en EN/UA/ES/DE, 71 casos de estudio, 56 artículos técnicos y un asistente Hybrid RAG autónomo) operó en una cuenta compartida de Vercel Hobby.

El problema oculto era el **radio de impacto compartido (blast radius)**:
1. **Cuota global de 10 GB Fast Origin Transfer:** compartida entre todos los proyectos de la cuenta.
2. **Efecto vecino ruidoso:** otro proyecto con SSR sin caché consumió **20.84 GB** en un ciclo y provocó una **pausa automática de 30 días en toda la cuenta**.
3. **Caída colateral:** mi portafolio solo había consumido **8.38 MB y 291 peticiones** en 12 horas, pero quedó fuera de línea en todas sus URLs indexadas.

La lección arquitectónica es clara: **nunca sirvas HTML estático, imágenes WebP/PNG, sitemaps y RSS detrás de una cuota limitada de origen serverless**.

---

### 2. Por qué elegí Cloudflare Workers + Static Assets ($0/mes)

Trabajando en solitario con un flujo Spec-Driven AI, rediseñé el despliegue bajo un modelo **Static-First Hybrid Edge** en **Cloudflare Workers + Static Assets**:

| Dimensión | Enfoque anterior (Vercel Hobby) | Enfoque actual (Cloudflare Workers + Static Assets) |
| :--- | :--- | :--- |
| **Ancho de banda estático** | Límite de 10 GB/mes (pausa total de 30 días) | **Ilimitado y $0/mes** (Static Assets no invocan Worker) |
| **Capacidad de archivos** | Almacenamiento compartido | **Límite 20.000 archivos** (3.867+ en \`./out\`), hasta 25 MiB/archivo |
| **API dinámica (\`/api/chat\`)** | Funciones y middleware limitados | **100.000 invocaciones/día** (reinicio diario 00:00 UTC) |
| **CPU del Worker (medida)** | Arranque en frío Node | **1.22 ms mediana** (límite Free: 10 ms) |
| **Minutos de build CI/CD** | Cola compartida | **3.000 min/mes** (~1.5 min/despliegue) |

Con \`"run_worker_first": ["/api/*"]\` en \`wrangler.jsonc\`, **más del 99.5% del tráfico** (las 560 páginas estáticas, imágenes, \`sitemap.xml\`, \`feed.xml\`, \`llms.txt\`) se entrega desde Static Assets con **0 invocaciones de Worker**, reservando el Worker exclusivamente para \`POST /api/chat\`.

---

### 3. Arquitectura CI/CD Dual

Cada \`git push origin master\` dispara dos flujos independientes:
1. **Producción principal (Cloudflare Workers Builds -> \`www.yusupovartur.com\`):** ejecuta \`pnpm run build:cf\` (generación del índice BM25 y \`SITE_STATS\`, exportación estática de Next.js 16 de 560 páginas a \`./out\`, verificación de 15 archivos críticos) seguido de \`npx wrangler deploy\` (~1m 30s).
2. **Espejo SPA y puerta DevSecOps (GitHub Actions -> \`gh-pages\`):** ejecuta **9 controles automatizados** (Gitleaks, \`tsc --noEmit\`, ESLint, **49 suites / 270 tests Vitest**, \`pnpm audit\`, build Vite + escáner \`check-contact-leak.mjs\`, **15 tests E2E Playwright + axe-core WCAG 2.2 AA** en modo oscuro y claro - 285 tests en total - y Lighthouse CI).

---

### 4. El cuello de botella oculto: reducir la CPU de 206ms a 1.22ms

En el primer despliegue detecté **\`CPU time P90: 206 ms\`** frente al límite gratuito de **\`10 ms\`**. Al perfilar el bundle real encontré tres culpables: construcción de cientos de chunks RAG en arranque en frío, inclusión de **3.4 MB** de cuerpos Markdown en el Worker, y recompilación de 150+ expresiones regulares Unicode \`\\p{L}\\p{N}\` en \`matchesFaqKeyword()\`.

Al precompilar el índice invertido BM25 (**349 chunks / 17.900+ tokens**) en tiempo de build (\`scripts/generate-rag-index.mjs\`), usar acumuladores \`Float64Array\`, buffers reutilizables \`Int32Array\` para Damerau-Levenshtein, atajo \`indexOf\` en FAQ y carga diferida del SDK de OpenAI, logré en producción real:
- **Median CPU:** \`206 ms\` -> **\`1.22 ms\`** (~168x más rápido)
- **Wall Time:** \`11 ms\` | **Memoria P50:** \`17.93 MB\` (límite 128 MB) | **Errores:** \`0\`

---

### 5. Paridad total en DevSecOps, SEO y GEO

- **Seguridad, WAF y GEO-Crawler Friendly:** las 7 cabeceras HTTP OWASP obligatorias (incluyendo \`HSTS max-age=63072000; includeSubDomains\` y \`CSP\`) en \`public/_headers\` y \`worker/index.ts\`, \`SSL/TLS Full\` (TLS 1.3), **Always Use HTTPS**, reglas personalizadas **Cloudflare WAF** bloqueando escáneres (\`.git\`, \`.env\`, \`wp-login\`) + **Cloudflare Managed Ruleset**, manteniendo **Bot Fight Mode** y **AI Labyrinth** desactivados deliberadamente para no bloquear rastreadores de IA ni buscadores. Junto con \`SPF\`/\`DKIM\`/\`DMARC\`, fuentes locales GDPR (\`@fontsource-variable\`), aviso **EU AI Act art. 50** en el chat, rate limiting HMAC-SHA256 sobre \`cf-connecting-ip\` (\`RATE_LIMIT_SALT\`), **GitHub Dependabot** y monitoreo 24/7 con **UptimeRobot** + **Cloudflare Workers Observability** + \`pnpm verify:live\`.
- **SEO y GEO:** regla \`301\` \`yusupovartur.com/* -> www.yusupovartur.com/\${1}\` preservando query strings (UTM y \`?chat=estimator\`), redirecciones \`301/308\` en \`public/_redirects\`, **552 URLs localizadas** en \`sitemap.xml\` (Google Search Console), IndexNow automático (\`HTTP 200\`), \`/feed.xml\` y \`llms.txt\`.

---

### 6. Compromisos honestos

No recomiendo esta arquitectura para aplicaciones con SSR personalizado por cookies en cada ruta (donde conviene OpenNext o Node en contenedor). Para plataformas B2B, blogs técnicos, documentación y portafolios con pocos endpoints API, **Next.js 16 Static Export + Cloudflare Static Assets + Prebuilt Edge RAG** ofrece rendimiento sub-2ms, tráfico ilimitado y \`$0/mes\`.
`,
    de: `
### 1. Warum ich mein bisheriges Hosting-Modell abgeloest habe

Ueber ein Jahr lief meine 4-sprachige Next.js 16 Plattform (inzwischen 560 statische Seiten / 552 lokalisierte URLs in EN/UA/ES/DE, 71 Fallstudien, 56 Fachartikel und ein autonomer Hybrid-RAG-Assistent) in einem gemeinsamen Vercel-Hobby-Konto.

Das strukturelle Problem war der **gemeinsame Blast Radius**:
1. **Accountweites 10-GB-Limit (Fast Origin Transfer):** gilt fuer alle Projekte im Account zusammen.
2. **Noisy-Neighbor-Ausfall:** Ein anderes Projekt mit ungecachetem SSR verbrauchte **20,84 GB** und loeste eine **30-taegige Zwangspause fuer den gesamten Account** aus.
3. **Kollateralschaden:** Mein gesundes Portfolio hatte in 12 Stunden nur **8,38 MB und 291 Requests** verursacht, war aber auf allen indexierten Seiten offline.

Die Lehre ist klar: **Statisches HTML, Bilder, Sitemaps und RSS gehoeren niemals hinter ein kontingentiertes Serverless-Origin-Limit.**

---

### 2. Warum Cloudflare Workers + Static Assets ($0/Monat)

Solo im Spec-Driven-AI-Workflow stellte ich den Betrieb auf ein **Static-First-Hybrid-Edge-Modell** mit **Cloudflare Workers + Static Assets** um:

| Dimension | Bisher (Vercel Hobby) | Aktuell (Cloudflare Workers + Static Assets) |
| :--- | :--- | :--- |
| **Statische Bandbreite** | 10 GB/Monat (30-Tage-Sperre) | **Unlimitiert & $0/Monat** (0 Worker-Aufrufe) |
| **Statische Dateien** | Geteiltes Deployment-Storage | **20.000-Dateien-Limit** (3.867+ in \`./out\`), bis 25 MiB/Datei |
| **Dynamische API (\`/api/chat\`)** | Kontingentierte Functions & Middleware | **100.000 Worker-Aufrufe/Tag** (taeglicher Reset 00:00 UTC) |
| **Worker-CPU (gemessen)** | Node-Kaltstart | **1,22 ms Median** (Free-Limit: 10 ms) |
| **CI/CD Build-Minuten** | Geteilte Queue | **3.000 Min./Monat** (~1,5 Min./Deploy) |

Durch \`"run_worker_first": ["/api/*"]\` in \`wrangler.jsonc\` treffen **99,5 %+ aller Anfragen** (alle 560 statischen Seiten, Assets, \`sitemap.xml\`, \`feed.xml\`, \`llms.txt\`) direkt die unlimitierten Cloudflare Static Assets. Ausschliesslich \`POST /api/chat\` startet das V8-Isolate \`worker/index.ts\`.

---

### 3. Duale CI/CD-Architektur

Jeder \`git push origin master\` startet zwei unabhaengige Pipelines:
1. **Primaere Produktion (Cloudflare Workers Builds -> \`www.yusupovartur.com\`):** \`pnpm run build:cf\` (Vorberechnung des BM25-Index + \`SITE_STATS\`, Next.js 16 Static Export von 560 Seiten nach \`./out\`, Pruefung von 15 Pflichtdateien) + \`npx wrangler deploy\` (~1 Min. 30 Sek.).
2. **Sekundaerer SPA-Mirror & DevSecOps-Gate (GitHub Actions -> \`gh-pages\`):** **9 Sicherheits- und Qualitaets-Gates** (Gitleaks, \`tsc --noEmit\`, ESLint, **49 Suites / 270 Vitest-Specs**, \`pnpm audit\`, Vite-Build + \`check-contact-leak.mjs\`, **15 Playwright- + axe-core-WCAG-2.2-AA-E2E-Tests** im Dark-/Light-Mode - insgesamt 285 Tests - sowie Lighthouse CI).

---

### 4. Die versteckte Falle: Edge-CPU von 206ms auf 1,22ms gesenkt

Direkt nach dem ersten Deploy zeigte Cloudflare Analytics **\`CPU time P90: 206 ms\`** bei einem Free-Limit von **\`10 ms\`**. Das Profiling identifizierte drei Engpaesse: Laufzeit-Indexierung beim Kaltstart, **3,4 MB** ungenutzte Markdown-Artikeltexte im Worker-Bundle sowie ueber 150 dynamische Unicode-RegEx-Kompilierungen pro nicht gematchter FAQ-Anfrage.

Mit Build-Time-Vorberechnung des invertierten BM25-Index (**349 Chunks / 17.900+ Tokens** in \`scripts/generate-rag-index.mjs\`), \`Float64Array\`-Akkumulatoren, Zero-Allocation-\`Int32Array\`-Puffern fuer Damerau-Levenshtein, \`indexOf\`-Vorpruefung in \`matchesFaqKeyword()\` und Lazy-Loading des OpenAI SDK erreichte ich im Live-Betrieb:
- **Median-CPU:** \`206 ms\` -> **\`1,22 ms\`** (~168x schneller)
- **Wall Time:** \`11 ms\` | **RAM P50:** \`17,93 MB\` (128-MB-Limit) | **Fehler:** \`0\`

---

### 5. DevSecOps-, SEO- & GEO-Paritaet am Edge

- **Sicherheit, WAF & GEO-Crawler-Zugang:** Alle 7 Pflicht-OWASP-Header (inkl. \`HSTS max-age=63072000; includeSubDomains\` und \`CSP\`) in \`public/_headers\` und \`worker/index.ts\`, \`SSL/TLS Full\` (TLS 1.3), **Always Use HTTPS**, **Cloudflare Managed Ruleset** plus Custom-WAF-Regeln gegen Scanner (\`.git\`, \`.env\`, \`wp-login\`), waehrend **Bot Fight Mode** und **AI Labyrinth** bewusst deaktiviert bleiben, damit Such- und KI-Crawler frei indexieren koennen. Dazu \`SPF\`/\`DKIM\`/\`DMARC\`, DSGVO-Self-Hosted-Fonts (\`@fontsource-variable\`), EU-AI-Act-Art.-50-Hinweis, HMAC-SHA256-Rate-Limiting ueber \`cf-connecting-ip\` (\`RATE_LIMIT_SALT\`), **GitHub Dependabot** sowie externes 24/7-Monitoring per **UptimeRobot** + **Cloudflare Workers Observability** + \`pnpm verify:live\`.
- **SEO & GEO:** \`301\`-Redirect-Rule \`yusupovartur.com/* -> www.yusupovartur.com/\${1}\` inklusive Query-Strings (UTM & \`?chat=estimator\`), \`301/308\`-Legacy-Redirects in \`public/_redirects\`, **552 lokalisierte URLs** in der Google Search Console (\`sitemap.xml\`), automatisches IndexNow (\`HTTP 200\`) sowie \`/feed.xml\` und \`llms.txt\`.

---

### 6. Ehrliche Abwaegung

Fuer Anwendungen mit cookie-basiertem dynamischem SSR auf jeder Seite ist OpenNext oder ein Node-Container besser geeignet. Fuer B2B-Plattformen, Engineering-Blogs, Dokumentation und Portfolios mit gezielten API-Endpunkten liefert **Next.js 16 Static Export + Cloudflare Static Assets + Prebuilt Edge RAG** jedoch Sub-2ms-Compute, unlimitierte Bandbreite und planbare \`$0/Monat\`.
`,
  },
}
