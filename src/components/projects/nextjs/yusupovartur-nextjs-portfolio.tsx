import { Project } from '../project-types'
import { SITE_STATS } from '../../../lib/ai/generated/site-stats.generated'

const P = SITE_STATS.projectsCount
const B = SITE_STATS.blogPostsCount
const S = SITE_STATS.servicesCount
const C = SITE_STATS.totalChunks
const U = SITE_STATS.localizedUrlsCount
const PAGES = SITE_STATS.staticPagesCount

const yusupovarturNextjsPortfolio: Project = {
  id: 29500,
  isPersonal: true,
  title: 'Next.js 16 & Hybrid RAG Portfolio Platform',
  description: `Enterprise-grade fullstack portfolio and AI engineering platform built solo with Next.js 16 App Router, React 19 Server Components, TypeScript 6, and a build-time precomputed Hybrid RAG AI Assistant (1.22ms median Edge CPU) indexing ${P} case studies and ${B} engineering articles across ${U} localized URLs / ${PAGES} static pages (EN/UA/ES/DE). Deployed on Cloudflare Workers + Static Assets ($0/mo unlimited static bandwidth) with Dual CI/CD (270 Vitest + 15 Playwright E2E tests), 7 OWASP HTTP security headers (HSTS + CSP), Cloudflare WAF (AI crawlers allowed for GEO), EU AI Act Art. 50 disclosure, GA4 Consent Mode v2, and WCAG 2.2 AA / EAA (Ley 11/2023) compliance.`,
  descriptionUa: `Корпоративна fullstack-платформа портфоліо, створена solo на Next.js 16 App Router, React 19 Server Components, TypeScript 6 та передзібраному Hybrid RAG AI-асистенті (1.22ms медіанний Edge CPU) з індексацією ${P} кейсу та ${B} інженерних статей на ${U} локалізованих URL / ${PAGES} статичних сторінках (EN/UA/ES/DE). Розгорнута на Cloudflare Workers + Static Assets ($0/міс, безлімітна статика) із подвійним CI/CD (270 Vitest + 15 Playwright E2E тестів), 7 OWASP-заголовками безпеки (HSTS + CSP), Cloudflare WAF (AI-краулери дозволені для GEO), прозорістю EU AI Act ст. 50, GA4 Consent Mode v2 та відповідністю WCAG 2.2 AA / EAA (Ley 11/2023).`,
  descriptionEs: `Plataforma fullstack de portfolio de nivel empresarial construida en solitario con Next.js 16 App Router, React 19 Server Components, TypeScript 6 y un asistente de IA Hybrid RAG precompilado en build (1.22ms CPU mediana en Edge) que indexa ${P} casos de estudio y ${B} artículos técnicos en ${U} URLs localizadas / ${PAGES} páginas estáticas (EN/UA/ES/DE). Desplegada en Cloudflare Workers + Static Assets ($0/mes, ancho de banda estático ilimitado) con CI/CD dual (270 tests Vitest + 15 Playwright E2E), 7 cabeceras HTTP de seguridad (HSTS + CSP), Cloudflare WAF (rastreadores de IA permitidos para GEO), transparencia EU AI Act art. 50, GA4 Consent Mode v2 y cumplimiento WCAG 2.2 AA / EAA (Ley 11/2023).`,
  descriptionDe: `Enterprise-Fullstack-Portfolio- und KI-Engineering-Plattform, eigenstaendig entwickelt mit Next.js 16 App Router, React 19 Server Components, TypeScript 6 und einem zur Build-Zeit vorberechneten Hybrid-RAG-KI-Assistenten (1,22ms Median-Edge-CPU), der ${P} Fallstudien und ${B} Fachartikel ueber ${U} lokalisierte URLs / ${PAGES} statische Seiten (EN/UA/ES/DE) indexiert. Gehostet auf Cloudflare Workers + Static Assets ($0/Monat, unlimitierte Static Assets) mit Dual-CI/CD (270 Vitest- + 15 Playwright-E2E-Tests), 7 OWASP-HTTP-Security-Headern (HSTS + CSP), Cloudflare WAF (KI-Crawler fuer GEO zugelassen), EU-AI-Act-Art.-50-Hinweis, GA4 Consent Mode v2 und WCAG 2.2 AA / EAA (Ley 11/2023).`,
  fullDescription: `This production fullstack platform (yusupovartur.com) represents the Next.js 16 App Router evolution of Artur Yusupov's engineering portfolio, engineered solo with a Spec-Driven AI workflow for $0/month predictable operations on Cloudflare Workers + Static Assets. Its static export pipeline pre-renders ${PAGES} static pages (${U} localized sitemap URLs, 3,867+ static assets) across four languages (/en, /ua, /es, /de) for ${P} case studies, ${B} technical deep-dives, ${S} B2B service pages, and 3 localized legal compliance routes (Privacy Policy, Cookie Policy, Legal Notice), serving 99.5%+ of traffic directly from unlimited Cloudflare Static Assets with 0 Worker invocations. Exclusively POST /api/chat invokes the thin Cloudflare Worker (run_worker_first: ["/api/*"]), backed by a build-time precomputed inverted BM25 index (${C} chunks, 17,900+ tokens, Float64Array scoring, zero-allocation Damerau-Levenshtein) that runs at 1.22ms median CPU (down from 206ms) and 17.93 MB P50 RAM with HMAC-SHA256 rate limiting via cf-connecting-ip and EU AI Act (Reg. 2026/1744 Art. 50) transparency disclosure. Automated Dual CI/CD combines Cloudflare Workers Builds for primary production with a 9-stage GitHub Actions DevSecOps pipeline (Gitleaks, strict zero-any tsc, ESLint, 49 Vitest suites / 270 tests, pnpm audit, contact-leak scan, 15 Playwright + axe-core WCAG 2.2 AA dark/light theme E2E checks, LHCI) deploying the SPA fallback mirror. All 7 OWASP HTTP security headers (including HSTS max-age=63072000; includeSubDomains and strict CSP), Cloudflare WAF custom probe-blocking rules + Managed Ruleset (with Bot Fight Mode and AI Labyrinth intentionally disabled so search and AI crawlers index freely), Always Use HTTPS, GA4 Consent Mode v2 Basic, GSC domain sitemap (${U} URLs), IndexNow, RSS 2.0 (/feed.xml), and automated /llms.txt + /llms-full.txt operate in production with zero errors.`,
  fullDescriptionUa: `Ця продакшн fullstack-платформа (yusupovartur.com) є еволюцією інженерного портфоліо Артура Юсупова на базі Next.js 16 App Router, спроєктованою solo з Spec-Driven AI workflow для стабільної роботи за $0/міс на Cloudflare Workers + Static Assets. Пайплайн статичного експорту попередньо генерує ${PAGES} статичних сторінок (${U} локалізовані URL у sitemap, 3 867+ статичних файлів) чотирма мовами (/en, /ua, /es, /de) для ${P} кейсу, ${B} інженерних статей, ${S} B2B-послуг і 3 локалізованих юридичних сторінок (Privacy Policy, Cookie Policy, Legal Notice), віддаючи 99.5%+ трафіку напряму з безлімітних Cloudflare Static Assets із 0 викликів Worker. Лише POST /api/chat запускає тонкий Cloudflare Worker (run_worker_first: ["/api/*"]) із передзібраним на етапі білду інвертованим BM25-індексом (${C} чанків, 17 900+ токенів, Float64Array-скоринг, zero-allocation Damerau-Levenshtein), що працює за 1.22ms медіанного CPU (знижено з 206ms) і 17.93 MB P50 RAM з HMAC-SHA256 rate limiting по cf-connecting-ip та повідомленням прозорості EU AI Act (Reg. 2026/1744 Art. 50). Автоматизований подвійний CI/CD поєднує Cloudflare Workers Builds для основного продакшну та 9-етапний DevSecOps-конвеєр GitHub Actions (Gitleaks, zero-any tsc, ESLint, 49 сьютів / 270 тестів Vitest, pnpm audit, сканер витоку контактів, 15 Playwright + axe-core WCAG 2.2 AA E2E-тестів у темній і світлій темах, LHCI) для резервного SPA-дзеркала. Усі 7 OWASP HTTP-заголовків безпеки (включно з HSTS max-age=63072000; includeSubDomains і строгим CSP), кастомні правила Cloudflare WAF проти сканерів + Managed Ruleset (із вимкненими Bot Fight Mode та AI Labyrinth для вільного GEO-індексування AI-краулерами), Always Use HTTPS, GA4 Consent Mode v2 Basic, Google Search Console (${U} URL), IndexNow, RSS 2.0 (/feed.xml) та автоматизовані /llms.txt + /llms-full.txt працюють у проді без жодної помилки.`,
  fullDescriptionEs: `Esta plataforma fullstack en producción (yusupovartur.com) representa la evolución en Next.js 16 App Router del portfolio de ingeniería de Artur Yusupov, diseñada en solitario con un flujo Spec-Driven AI para operar a $0/mes en Cloudflare Workers + Static Assets. Su pipeline de exportación estática pre-renderiza ${PAGES} páginas estáticas (${U} URLs localizadas en sitemap, 3.867+ archivos estáticos) en cuatro idiomas (/en, /ua, /es, /de) para ${P} casos de estudio, ${B} artículos técnicos, ${S} páginas B2B y 3 rutas legales localizadas (Privacy Policy, Cookie Policy, Legal Notice), sirviendo más del 99.5% del tráfico desde Cloudflare Static Assets ilimitados con 0 invocaciones de Worker. Solo POST /api/chat ejecuta el Cloudflare Worker (run_worker_first: ["/api/*"]), respaldado por un índice invertido BM25 precompilado en build (${C} chunks, 17.900+ tokens, puntuación Float64Array, Damerau-Levenshtein sin asignaciones) que opera en 1.22ms de CPU mediana (frente a 206ms) y 17.93 MB P50 RAM con rate limiting HMAC-SHA256 sobre cf-connecting-ip y aviso de transparencia EU AI Act (Reg. 2026/1744 Art. 50). El CI/CD dual combina Cloudflare Workers Builds para producción principal con un pipeline DevSecOps de 9 etapas en GitHub Actions (Gitleaks, tsc zero-any, ESLint, 49 suites / 270 tests Vitest, pnpm audit, escáner de fuga de contactos, 15 tests E2E Playwright + axe-core WCAG 2.2 AA en modo oscuro y claro, LHCI) para el espejo SPA. Las 7 cabeceras HTTP de seguridad OWASP (incluyendo HSTS max-age=63072000; includeSubDomains y CSP estricta), reglas personalizadas Cloudflare WAF contra escáneres + Managed Ruleset (con Bot Fight Mode y AI Labyrinth desactivados deliberadamente para permitir rastreadores de IA y GEO), Always Use HTTPS, GA4 Consent Mode v2 Basic, GSC (${U} URLs), IndexNow, RSS 2.0 (/feed.xml) y /llms.txt + /llms-full.txt automatizados operan en producción con cero errores.`,
  fullDescriptionDe: `Diese produktive Fullstack-Plattform (yusupovartur.com) ist die Next.js 16 App Router-Evolution des Engineering-Portfolios von Artur Yusupov, eigenstaendig im Spec-Driven-AI-Workflow fuer $0/Monat Betrieb auf Cloudflare Workers + Static Assets entwickelt. Die Static-Export-Pipeline rendert ${PAGES} statische Seiten (${U} lokalisierte Sitemap-URLs, 3.867+ statische Dateien) in vier Sprachen (/en, /ua, /es, /de) fuer ${P} Fallstudien, ${B} Fachartikel, ${S} B2B-Leistungen und 3 lokalisierte Rechtsseiten (Datenschutz, Cookies, Impressum) vor und liefert 99,5 %+ des Traffics direkt ueber unlimitierte Cloudflare Static Assets mit 0 Worker-Aufrufen aus. Ausschliesslich POST /api/chat ruft den schlanken Cloudflare Worker (run_worker_first: ["/api/*"]) mit einem zur Build-Zeit vorberechneten invertierten BM25-Index auf (${C} Chunks, 17.900+ Tokens, Float64Array-Scoring, Zero-Allocation-Damerau-Levenshtein) - mit 1,22ms Median-CPU (von 206ms reduziert), 17,93 MB P50 RAM, HMAC-SHA256-Rate-Limiting ueber cf-connecting-ip und Transparenzhinweis nach EU AI Act (Reg. 2026/1744 Art. 50). Das automatisierte Dual-CI/CD verbindet Cloudflare Workers Builds fuer die Hauptproduktion mit einer 9-stufigen GitHub-Actions-DevSecOps-Pipeline (Gitleaks, zero-any tsc, ESLint, 49 Suites / 270 Vitest-Specs, pnpm audit, Contact-Leak-Scan, 15 Playwright- + axe-core-WCAG-2.2-AA-E2E-Checks im Dark- und Light-Theme, LHCI) fuer den SPA-Mirror. Alle 7 OWASP-HTTP-Security-Header (inkl. HSTS max-age=63072000; includeSubDomains und strikter CSP), Cloudflare-WAF-Custom-Rules gegen Scanner + Managed Ruleset (mit bewusst deaktiviertem Bot Fight Mode und AI Labyrinth fuer GEO-KI-Crawler), Always Use HTTPS, GA4 Consent Mode v2 Basic, GSC (${U} URLs), IndexNow, RSS 2.0 (/feed.xml) und automatisiertes /llms.txt + /llms-full.txt laufen fehlerfrei im Produktivbetrieb.`,
  detailHeroLine: `NEXT.JS 16 + CLOUDFLARE WORKERS ($0/MO) · 1.22MS PREBUILT HYBRID RAG · ${PAGES} STATIC PAGES / ${U} URLS (EN/UA/ES/DE) · 285 AUTOMATED TESTS · WCAG 2.2 AA / EAA`,
  detailMetrics: [
    { value: '1.22 ms', label: 'Edge Worker Median CPU (~168x faster)', accent: 'green' },
    { value: '$0 / mo', label: 'Unlimited Static Assets (3,867+ Files)', accent: 'green' },
    { value: `${PAGES} Pages`, label: `${P} Projects · ${B} Blogs · ${S} Services (4 Locales)`, accent: 'darkGreen' },
    { value: '285 Tests', label: '270 Vitest · 15 Playwright E2E · 9 CI Gates', accent: 'neutral' },
  ],
  architecture: {
    rows: [
      {
        rowLabel: `STATIC-FIRST EDGE & DUAL CI/CD (${PAGES} PAGES)`,
        steps: [
          { label: 'Next.js 16 Static Export (./out)' },
          { label: 'Cloudflare Static Assets (99.5% Traffic)', highlight: true },
          { label: 'public/_headers & 301/308 _redirects' },
          { label: 'Dual CI/CD: CF Builds + 9-Gate GH Actions' },
        ],
      },
      {
        rowLabel: 'PREBUILT HYBRID RAG WORKER (1.22MS CPU)',
        steps: [
          { label: `Build-Time BM25 Index (${C} Chunks / 17.9k Tokens)` },
          { label: 'run_worker_first: ["/api/*"] Only', highlight: true },
          { label: 'Float64Array + Zero-Alloc Fuzzy Search' },
          { label: 'HMAC cf-connecting-ip Rate Limiter + EU AI Act' },
        ],
      },
      {
        rowLabel: 'DEVSECOPS, SRE OBSERVABILITY & SEO / GEO',
        steps: [
          { label: '7 Security Headers (HSTS/CSP) + CF WAF Rules', highlight: true },
          { label: 'UptimeRobot 24/7 + CF Observability' },
          { label: `GA4 Consent Mode v2 + GSC ${U} URLs` },
          { label: 'AI Crawlers Allowed + llms.txt + IndexNow + RSS' },
        ],
      },
    ],
    description: `The platform combines Next.js 16 static export on unlimited Cloudflare Static Assets (99.5%+ of traffic, 0 Worker calls) with a thin /api/chat Cloudflare Worker powered by a build-time precomputed inverted BM25 RAG index (${C} chunks, 17,900+ tokens, 1.22ms median CPU, 17.93 MB RAM). Dual CI/CD pairs Cloudflare Workers Builds with a 9-stage GitHub Actions DevSecOps pipeline (270 Vitest + 15 Playwright E2E tests), Cloudflare WAF custom probe-blocking rules with GEO AI crawlers allowed, 24/7 UptimeRobot monitoring + Cloudflare Observability, self-hosted GDPR variable fonts, GA4 Consent Mode v2 Basic, GSC (${U} URLs), IndexNow, RSS 2.0, and automated llms.txt.`,
    descriptionUa: `Платформа поєднує статичний експорт Next.js 16 на безлімітних Cloudflare Static Assets (99.5%+ трафіку, 0 викликів Worker) із тонким Cloudflare Worker для /api/chat на базі передзібраного інвертованого BM25 RAG-індексу (${C} чанків, 17 900+ токенів, 1.22ms медіанний CPU, 17.93 MB RAM). Подвійний CI/CD об'єднує Cloudflare Workers Builds і 9-етапний DevSecOps-пайплайн GitHub Actions (270 Vitest + 15 Playwright E2E тестів), кастомні правила Cloudflare WAF проти сканерів із відкритим GEO-доступом для AI-краулерів, 24/7 моніторинг UptimeRobot + Cloudflare Observability, локальні GDPR-шрифти, GA4 Consent Mode v2 Basic, GSC (${U} URL), IndexNow, RSS 2.0 та автоматизований llms.txt.`,
    descriptionEs: `La plataforma combina la exportación estática de Next.js 16 sobre Cloudflare Static Assets ilimitados (99.5%+ del tráfico, 0 llamadas a Worker) con un Cloudflare Worker ligero para /api/chat impulsado por un índice invertido BM25 precompilado en build (${C} chunks, 17.900+ tokens, 1.22ms CPU mediana, 17.93 MB RAM). El CI/CD dual une Cloudflare Workers Builds con un pipeline DevSecOps de 9 etapas en GitHub Actions (270 tests Vitest + 15 Playwright E2E), reglas personalizadas de Cloudflare WAF contra escáneres permitiendo rastreadores de IA para GEO, monitoreo externo 24/7 con UptimeRobot + Cloudflare Observability, fuentes locales GDPR, GA4 Consent Mode v2 Basic, GSC (${U} URLs), IndexNow, RSS 2.0 y llms.txt automatizado.`,
    descriptionDe: `Die Plattform kombiniert Next.js 16 Static Export auf unlimitierten Cloudflare Static Assets (99,5 %+ Traffic, 0 Worker-Aufrufe) mit einem schlanken /api/chat Cloudflare Worker auf Basis eines zur Build-Zeit vorberechneten invertierten BM25-RAG-Index (${C} Chunks, 17.900+ Tokens, 1,22ms Median-CPU, 17,93 MB RAM). Dual-CI/CD verbindet Cloudflare Workers Builds mit einer 9-stufigen GitHub-Actions-DevSecOps-Pipeline (270 Vitest- + 15 Playwright-E2E-Tests), Cloudflare-WAF-Custom-Rules gegen Scanner bei offenem GEO-Zugang fuer KI-Crawler, externem 24/7-UptimeRobot-Monitoring + Cloudflare Observability, DSGVO-Self-Hosted-Fonts, GA4 Consent Mode v2 Basic, GSC (${U} URLs), IndexNow, RSS 2.0 und automatisiertem llms.txt.`,
  },
  image:
    '/Portfolio/images/portfolio/thumbs/nextjs/yusupovartur-nextjs-portfolio/yusupovartur-nextjs-portfolio-thumb.webp',
  fullScreenshot:
    '/Portfolio/images/portfolio/projects/nextjs/yusupovartur-nextjs-portfolio/screenshot-yusupovartur-nextjs-portfolio.webp',
  images: [
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-1-hero-dark.webp',
      caption: 'Next.js 16 Hero section (Dark Theme) with specialization badges, 4-locale switcher, and RAG AI Assistant CTA',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-2-hero-light.webp',
      caption: 'Synchronized Light Mode Hero verified for WCAG 2.2 AA contrast ratios across Next.js App Router layouts',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-3-ai-workflow.webp',
      caption: 'Interactive Spec-Driven Development (SDD) & TDD AI Workflow pipeline visualizer with live artifact inspection',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-4-projects-catalog.webp',
      caption: `Filterable ${P}-project catalog with real-time search, Personal Project badges, and multi-stack categories`,
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-5-rag-ai-assistant.webp',
      caption: 'Live Hybrid RAG AI Assistant modal with Generative UI Project Estimate Calculator and EU AI Act Art. 50 notice',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-6-blog-catalog.webp',
      caption: `4-locale Engineering Blog catalog (${B} deep-dives) with category navigation, search, and production proof badges`,
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-7-blog-article.webp',
      caption: 'Standalone SSG Engineering Deep-Dive view with structured metadata, breadcrumbs, and contextual AI advisor bar',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-8-services-b2b.webp',
      caption: 'Dedicated B2B Web Engineering & White-Label Services directory tailored for Spain, EU, and global agencies',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/yusupovartur-nextjs-portfolio/slide-9-contact-footer.webp',
      caption: 'Base64-obfuscated 1-click contact section, embedded RAG chat console, and EU legal compliance footer (GDPR / EAA / EU AI Act)',
    },
  ],
  technologies: {
    frontend: [
      { short: 'Next.js 16 (App Router)', full: `React Server Components, generateStaticParams for ${PAGES} static pages / ${U} localized URLs, and conditional static export (./out)` },
      { short: 'React 19', full: 'Concurrent rendering, useSyncExternalStore SSR-safe state hydration, and interactive client islands' },
      { short: 'TypeScript 6.x', full: 'Strict zero-any static type checking across Next.js routes, Cloudflare Worker, RAG engine, and UI components' },
      { short: 'Tailwind CSS v4', full: 'High-contrast utility styling with synchronized WCAG 2.2 AA light and dark mode theme variables' },
      { short: '4-Locale i18n (/en, /ua, /es, /de)', full: `URL-based locale routing with automatic language persistence, ${U} localized URLs, legal routes, and 100% dictionary key parity` },
    ],
    backend: [
      { short: 'Cloudflare Workers (worker/index.ts)', full: 'Thin V8 isolate handling POST /api/chat via run_worker_first: ["/api/*"] with 1.22ms median CPU and 17.93 MB P50 RAM' },
      { short: 'Prebuilt Inverted BM25 RAG', full: `Build-time precomputed index (${C} chunks, 17,900+ tokens, ${B} blog summaries) with Float64Array scoring and zero-allocation Damerau-Levenshtein` },
      { short: 'HMAC-SHA256 IP Rate Limiter', full: '15 requests/hour per hashed cf-connecting-ip using encrypted RATE_LIMIT_SALT Worker Secret with optional Upstash Redis' },
    ],
    contentManagement: [],
    devopsSecurity: [
      { short: 'Cloudflare Workers + Static Assets', full: 'Unlimited $0/mo static bandwidth for 3,867+ files, automated Cloudflare Workers Builds (~1m 30s), and Wrangler 4 deploys' },
      { short: 'UptimeRobot (24/7 Monitoring)', full: 'External synthetic HTTP/HTTPS uptime and SSL monitoring with instant incident alerts independent of hosting provider telemetry' },
      { short: 'Cloudflare Observability & verify:live', full: 'Edge CPU/Wall/Memory metrics, live Worker logs, and automated post-deploy smoke verification of all 7 OWASP security headers' },
      { short: 'Dual CI/CD (GitHub Actions 9 Gates)', full: 'Node.js 24 LTS + pnpm 11, Gitleaks, tsc --noEmit, ESLint, 49 Vitest suites (270 tests), pnpm audit, contact-leak scan, 15 Playwright + axe-core E2E tests, LHCI, and Dependabot' },
      { short: 'Edge Security, HSTS, WAF & DNS Auth', full: 'All 7 OWASP HTTP security headers (HSTS max-age=63072000; includeSubDomains + strict CSP) via public/_headers & worker/index.ts, Cloudflare WAF custom probe-blocking rules + Managed Ruleset (AI crawlers allowed for GEO), Always Use HTTPS, plus SPF/DKIM/DMARC' },
      { short: 'Base64 Contact Obfuscation', full: 'Client-side Base64 decoding on user interaction verified by automated built-output contact-leak scanning across all static HTML files' },
      { short: 'Prompt Injection & EU AI Act Guardrails', full: 'Strict origin/role/payload validation, Zod v4 schemas, input sanitization, deterministic local RAG synthesis, and EU AI Act (Reg. 2026/1744 Art. 50) disclosure' },
    ],
    technicalOptimization: [
      { short: 'Dual Bundler (Turbopack + Vite 8 Rolldown)', full: 'Next.js 16 Turbopack static export for primary production paired with Rust-powered Vite 8 Rolldown for the GitHub Pages SPA mirror' },
      { short: 'Build-Time Index Precomputation', full: 'Reduced Worker CPU from 206ms cold start to 1.22ms median (~168x faster) and stripped 3.4 MB of raw Markdown from Worker bundle' },
      { short: 'Self-Hosted Variable Fonts (@fontsource)', full: 'Local Plus Jakarta Sans & JetBrains Mono variable fonts eliminating third-party Google Fonts requests for 0 CLS and strict GDPR/DSGVO compliance' },
      { short: 'PWA Service Worker & View Transitions', full: 'Stale-While-Revalidate offline caching (public/sw.js) protected by HSTS and native 120 FPS W3C View Transitions API with zero animation library bloat' },
      { short: 'SSR-Safe Consent Mode v2 & WCAG 2.2 AA', full: 'Zero-hydration-mismatch cookie consent on React 19 useSyncExternalStore and transition-settled Playwright + axe-core EAA (Ley 11/2023, EN 301 549) verification across dark & light themes' },
    ],
    aiTools: [
      { short: 'Autonomous Hybrid RAG', full: `Prebuilt inverted Okapi BM25, TF-IDF cosine similarity, zero-alloc Damerau-Levenshtein, and Generative UI cards across ${P} projects and ${B} articles` },
      { short: 'Vercel AI SDK (Lazy-Loaded)', full: 'Optional gpt-4o-mini streaming and tool calling dynamically imported only when OPENAI_API_KEY is configured' },
      { short: 'Google Antigravity & Claude Code', full: 'Spec-driven multi-agent AI-Harness workflow (SDD + TDD) governed by constitution.md plus scheduled automated 4-locale technical blog publishing' },
    ],
    analytics: [
      { short: 'Google Analytics 4', full: 'Privacy-first telemetry gated behind explicit user opt-in via Consent Mode v2 Basic with 14-month data retention' },
      { short: 'GA4 Custom Dimensions', full: 'Event-scoped dimensions (contact_channel, download_source, chat_action) for granular interaction analysis' },
      { short: 'Google Search Console', full: `DNS-verified domain property (sc-domain:yusupovartur.com) with ${U} localized sitemap URLs indexed and direct GA4 link` },
      { short: 'Bing Webmaster & IndexNow', full: 'Automated batch URL indexing via IndexNow protocol with verified public verification key file' },
    ],
    seo: [
      { short: 'Dynamic JSON-LD & PNG OG Covers', full: `Programmatic Schema.org JSON-LD per route plus automated 1200x630 PNG OG images for all ${B} blog articles` },
      { short: 'Multilingual Sitemap, RSS & 301/308 Rules', full: `Static /sitemap.xml (${U} URLs), /feed.xml (RSS 2.0), zone-level 301 root-to-www rule preserving UTM params, and 301/308 legacy slug redirects in public/_redirects` },
      { short: 'GEO & Automated llms.txt', full: `Auto-generated /llms.txt and /llms-full.txt synced with all ${P} projects, ${B} articles, and ${S} services (Bot Fight Mode & AI Labyrinth intentionally disabled so AI crawlers index freely)` },
    ],
  },
  features: [
    {
      title: 'Static-First Cloudflare Workers + Static Assets Architecture ($0/mo)',
      titleUa: 'Архітектура Static-First на Cloudflare Workers + Static Assets ($0/міс)',
      titleEs: 'Arquitectura Static-First en Cloudflare Workers + Static Assets ($0/mes)',
      titleDe: 'Static-First-Architektur auf Cloudflare Workers + Static Assets ($0/Monat)',
      description: `Routes 99.5%+ of traffic (${PAGES} prerendered Next.js 16 pages, ${U} localized URLs, 3,867+ static files) directly through unlimited Cloudflare Static Assets with 0 Worker invocations, eliminating shared serverless bandwidth cutoffs.`,
      descriptionUa: `Спрямовує 99.5%+ трафіку (${PAGES} сторінок Next.js 16, ${U} локалізовані URL, 3 867+ статичних файлів) напряму через безлімітні Cloudflare Static Assets із 0 викликів Worker, усуваючи ризик блокування через ліміти трафіку.`,
      descriptionEs: `Enruta más del 99.5% del tráfico (${PAGES} páginas Next.js 16, ${U} URLs localizadas, 3.867+ archivos estáticos) directamente a través de Cloudflare Static Assets ilimitados con 0 invocaciones de Worker, eliminando cortes por cuota de ancho de banda.`,
      descriptionDe: `Leitet 99,5 %+ des Traffics (${PAGES} vorgerenderte Next.js 16 Seiten, ${U} lokalisierte URLs, 3.867+ statische Dateien) direkt ueber unlimitierte Cloudflare Static Assets mit 0 Worker-Aufrufen aus und eliminiert Bandbreiten-Sperren.`,
    },
    {
      title: `1.22ms Prebuilt Hybrid RAG AI Assistant (${P} Projects & ${B} Articles)`,
      titleUa: `Передзібраний Hybrid RAG AI-асистент за 1.22ms (${P} проєкт і ${B} статей)`,
      titleEs: `Asistente IA Hybrid RAG precompilado en 1.22ms (${P} proyectos y ${B} artículos)`,
      titleDe: `Vorberechneter 1,22ms Hybrid-RAG-KI-Assistent (${P} Projekte & ${B} Artikel)`,
      description: `Precomputes a ${C}-chunk, 17,900+-token inverted BM25 index at build time with Float64Array scoring, zero-allocation Damerau-Levenshtein matching, Generative UI cards, and EU AI Act Art. 50 disclosure, cutting Edge Worker CPU from 206ms to 1.22ms median across EN/UA/ES/DE.`,
      descriptionUa: `Попередньо обчислює інвертований BM25-індекс на ${C} чанків і 17 900+ токенів під час білду з Float64Array-скорингом, zero-allocation Damerau-Levenshtein, Generative UI-картками та маркуванням EU AI Act ст. 50, прискоривши Edge Worker CPU з 206ms до 1.22ms медіанно (EN/UA/ES/DE).`,
      descriptionEs: `Precalcula en build un índice invertido BM25 de ${C} chunks y 17.900+ tokens con puntuación Float64Array, Damerau-Levenshtein sin asignaciones, tarjetas Generative UI y aviso EU AI Act art. 50, reduciendo la CPU del Worker de 206ms a 1.22ms mediana en EN/UA/ES/DE.`,
      descriptionDe: `Berechnet zur Build-Zeit einen invertierten BM25-Index mit ${C} Chunks und 17.900+ Tokens inklusive Float64Array-Scoring, Zero-Allocation-Damerau-Levenshtein, Generative-UI-Karten und EU-AI-Act-Art.-50-Hinweis und senkt die Edge-Worker-CPU von 206ms auf 1,22ms Median (EN/UA/ES/DE).`,
    },
    {
      title: 'Dual CI/CD Pipeline & 9-Stage DevSecOps Verification (285 Tests)',
      titleUa: 'Подвійний CI/CD-пайплайн та 9-етапна DevSecOps-верифікація (285 тестів)',
      titleEs: 'Pipeline CI/CD dual y verificación DevSecOps en 9 etapas (285 tests)',
      titleDe: 'Duale CI/CD-Pipeline & 9-stufige DevSecOps-Verifikation (285 Tests)',
      description:
        'Every push to master triggers Cloudflare Workers Builds (~1m 30s) for primary production and a 9-gate GitHub Actions pipeline (Gitleaks, tsc, ESLint, 49 Vitest suites / 270 tests, pnpm audit, contact-leak scan, 15 Playwright + axe-core dark/light E2E tests, LHCI) for the SPA mirror.',
      descriptionUa:
        'Кожен пуш у master запускає Cloudflare Workers Builds (~1хв 30с) для основного продакшну та 9-гейтовий конвеєр GitHub Actions (Gitleaks, tsc, ESLint, 49 сьютів / 270 тестів Vitest, pnpm audit, перевірка витоку контактів, 15 Playwright + axe-core E2E тестів у темній і світлій темах, LHCI) для SPA-дзеркала.',
      descriptionEs:
        'Cada push a master dispara Cloudflare Workers Builds (~1m 30s) para producción principal y un pipeline de 9 controles en GitHub Actions (Gitleaks, tsc, ESLint, 49 suites / 270 tests Vitest, pnpm audit, escáner de contactos, 15 tests E2E Playwright + axe-core en modo oscuro y claro, LHCI) para el espejo SPA.',
      descriptionDe:
        'Jeder Push auf master startet Cloudflare Workers Builds (~1 Min. 30 Sek.) fuer die Hauptproduktion sowie eine 9-stufige GitHub-Actions-Pipeline (Gitleaks, tsc, ESLint, 49 Suites / 270 Vitest-Specs, pnpm audit, Contact-Leak-Scan, 15 Playwright- + axe-core-E2E-Tests im Dark-/Light-Mode, LHCI) fuer den SPA-Mirror.',
    },
    {
      title: 'Edge DevSecOps: HSTS, 7 Security Headers, WAF & HMAC Rate Limiting',
      titleUa: 'Edge DevSecOps: HSTS, 7 заголовків безпеки, WAF та HMAC Rate Limiting',
      titleEs: 'Edge DevSecOps: HSTS, 7 cabeceras de seguridad, WAF y Rate Limiting HMAC',
      titleDe: 'Edge DevSecOps: HSTS, 7 Security-Header, WAF & HMAC-Rate-Limiting',
      description:
        'Enforces all 7 mandatory OWASP HTTP security headers (HSTS max-age=63072000; includeSubDomains, strict CSP, COOP, Permissions-Policy) via public/_headers and worker/index.ts, Cloudflare WAF custom probe-blocking rules + Managed Ruleset (keeping AI crawlers open for GEO), Always Use HTTPS, origin allowlisting, and HMAC-SHA256 rate limiting (15 req/hour) via cf-connecting-ip.',
      descriptionUa:
        'Забезпечує всі 7 обов\'язкових OWASP HTTP-заголовків безпеки (HSTS max-age=63072000; includeSubDomains, строгий CSP, COOP, Permissions-Policy) через public/_headers і worker/index.ts, кастомні правила Cloudflare WAF проти сканерів + Managed Ruleset (залишаючи AI-краулери відкритими для GEO), Always Use HTTPS, білий список Origin та HMAC-SHA256 rate limiting (15 запитів/год) по cf-connecting-ip.',
      descriptionEs:
        'Aplica las 7 cabeceras HTTP de seguridad OWASP obligatorias (HSTS max-age=63072000; includeSubDomains, CSP estricta, COOP, Permissions-Policy) mediante public/_headers y worker/index.ts, reglas personalizadas Cloudflare WAF contra escáneres + Managed Ruleset (manteniendo rastreadores de IA abiertos para GEO), Always Use HTTPS, lista blanca de Origin y rate limiting HMAC-SHA256 (15 req/hora) sobre cf-connecting-ip.',
      descriptionDe:
        'Erzwingt alle 7 Pflicht-OWASP-Security-Header (HSTS max-age=63072000; includeSubDomains, strikte CSP, COOP, Permissions-Policy) ueber public/_headers und worker/index.ts, Cloudflare-WAF-Custom-Rules gegen Scanner + Managed Ruleset (mit offenem GEO-Zugang fuer KI-Crawler), Always Use HTTPS, Origin-Allowlisting sowie HMAC-SHA256-Rate-Limiting (15 Req./Std.) via cf-connecting-ip.',
    },
    {
      title: 'Programmatic SEO, GEO Automation, RSS 2.0 & IndexNow',
      titleUa: 'Програмне SEO, автоматизація GEO, RSS 2.0 та IndexNow',
      titleEs: 'SEO programático, automatización GEO, RSS 2.0 e IndexNow',
      titleDe: 'Programmatisches SEO, GEO-Automatisierung, RSS 2.0 & IndexNow',
      description: `Combines DNS-verified Google Search Console (${U} localized URLs), automated IndexNow submissions, 1200x630 PNG blog OG covers, RSS 2.0 (/feed.xml), automated /llms.txt + /llms-full.txt, and 301/308 canonical redirects preserving UTM and ?chat=estimator params.`,
      descriptionUa: `Поєднує DNS-верифікований Google Search Console (${U} локалізовані URL), автоматичний IndexNow, 1200x630 PNG OG-обкладинки блогу, RSS 2.0 (/feed.xml), автоматизований /llms.txt + /llms-full.txt та 301/308 редиректи зі збереженням UTM і ?chat=estimator.`,
      descriptionEs: `Combina Google Search Console verificado por DNS (${U} URLs localizadas), envíos automatizados IndexNow, portadas PNG OG 1200x630, RSS 2.0 (/feed.xml), /llms.txt + /llms-full.txt automatizados y redirecciones 301/308 preservando UTM y ?chat=estimator.`,
      descriptionDe: `Vereint DNS-verifizierte Google Search Console (${U} lokalisierte URLs), automatisierte IndexNow-Uebermittlung, 1200x630 PNG-Blog-OG-Bilder, RSS 2.0 (/feed.xml), automatisiertes /llms.txt + /llms-full.txt sowie 301/308-Redirects unter Erhalt von UTM- und ?chat=estimator-Parametern.`,
    },
    {
      title: 'EU Regulatory Readiness: GDPR, EAA (Ley 11/2023) & Consent Mode v2',
      titleUa: 'Готовність до регуляторики ЄС: GDPR, EAA (Ley 11/2023) та Consent Mode v2',
      titleEs: 'Cumplimiento normativo UE: RGPD, EAA (Ley 11/2023) y Consent Mode v2',
      titleDe: 'EU-Regulatorik: DSGVO, EAA (Ley 11/2023) & Consent Mode v2',
      description:
        'Delivers Consent Mode v2 Basic (zero GA4 pings prior to explicit opt-in), localized Privacy Policy, Cookie Policy, and Legal Notice pages across all 4 locales, EU AI Act Art. 50 chat disclosure, and interactive "Explore with RAG AI" triggers on every case study and blog page.',
      descriptionUa:
        'Забезпечує Consent Mode v2 Basic (нуль запитів GA4 до явної згоди), локалізовані сторінки Privacy Policy, Cookie Policy та Legal Notice усіма 4 мовами, маркування чату за EU AI Act ст. 50 та інтерактивні тригери "Explore with RAG AI" на кожному кейсі й статті.',
      descriptionEs:
        'Ofrece Consent Mode v2 Basic (cero peticiones GA4 antes del opt-in explícito), páginas localizadas de Política de Privacidad, Cookies y Aviso Legal en los 4 idiomas, aviso EU AI Act art. 50 en el chat y disparadores "Explore with RAG AI" en cada proyecto y artículo.',
      descriptionDe:
        'Bietet Consent Mode v2 Basic (keine GA4-Pings vor expliziter Einwilligung), lokalisierte Datenschutz-, Cookie- und Impressumsseiten in allen 4 Sprachen, EU-AI-Act-Art.-50-Chat-Hinweis sowie interaktive "Explore with RAG AI"-Trigger auf jeder Fallstudien- und Blogseite.',
    },
  ],
  challenges: [
    `Eliminating shared serverless bandwidth blast radius (10 GB Fast Origin Transfer caps) while migrating ${PAGES} static Next.js 16 pages and a live /api/chat endpoint to $0/month infrastructure with zero SEO/GEO regressions.`,
    `Fitting a multilingual ${P}-project and ${B}-article Hybrid RAG engine strictly inside the Cloudflare Workers Free 10ms CPU limit after initial profiling exposed a 206ms cold-start spike and 3.4 MB of bundled blog Markdown.`,
    'Maintaining 100% parity for all 7 OWASP HTTP security headers (HSTS + CSP), 301/308 canonical redirects, HMAC IP rate limiting, Base64 anti-scrape protection, GEO crawler access, and dark/light WCAG 2.2 AA compliance without Next.js runtime middleware.',
  ],
  challengesUa: [
    `Усунення спільного радіуса ураження serverless-лімітів трафіку (10 GB Fast Origin Transfer) під час міграції ${PAGES} статичних сторінок Next.js 16 та живого /api/chat на інфраструктуру за $0/міс без втрат SEO/GEO.`,
    `Вміщення 4-мовного Hybrid RAG рушія (${P} проєкт і ${B} статей) у суворий безкоштовний ліміт Cloudflare Workers 10ms CPU після того, як профілювання виявило пік холодного старту 206ms і 3.4 MB зайвого Markdown у бандлі.`,
    'Збереження 100% паритету для всіх 7 OWASP HTTP-заголовків безпеки (HSTS + CSP), 301/308 канонічних редиректів, HMAC IP rate limiting, Base64-обфускації контактів, доступу GEO-краулерів і контрасту WCAG 2.2 AA в обох темах без рантайм-middleware Next.js.',
  ],
  challengesEs: [
    `Eliminar el radio de impacto de cuotas compartidas de origen serverless (10 GB Fast Origin Transfer) al migrar ${PAGES} páginas estáticas de Next.js 16 y el endpoint /api/chat a infraestructura de $0/mes sin regresiones SEO/GEO.`,
    `Ajustar un motor Hybrid RAG multilingüe (${P} proyectos y ${B} artículos) dentro del límite gratuito de 10ms de CPU en Cloudflare Workers tras detectar un pico inicial de 206ms y 3.4 MB de Markdown innecesario en el bundle.`,
    'Mantener paridad total en las 7 cabeceras HTTP de seguridad OWASP (HSTS + CSP), redirecciones canónicas 301/308, rate limiting HMAC por IP, ofuscación Base64 de contactos, acceso para rastreadores GEO y cumplimiento WCAG 2.2 AA en modo oscuro y claro sin middleware runtime de Next.js.',
  ],
  challengesDe: [
    `Beseitigung gemeinsamer Serverless-Bandbreitenlimits (10 GB Fast Origin Transfer) bei der Migration von ${PAGES} statischen Next.js 16 Seiten und /api/chat auf $0/Monat-Infrastruktur ohne SEO-/GEO-Regressionen.`,
    `Einpassung einer 4-sprachigen Hybrid-RAG-Engine (${P} Projekte, ${B} Artikel) in das strenge 10ms-CPU-Limit von Cloudflare Workers Free nach einem initialen 206ms-Kaltstart-Peak und 3,4 MB gebuendeltem Blog-Markdown.`,
    'Erhalt voller Paritaet bei allen 7 OWASP-HTTP-Security-Headern (HSTS + CSP), 301/308-Canonical-Redirects, HMAC-IP-Rate-Limiting, Base64-Kontaktschutz, GEO-Crawler-Zugang und Dark-/Light-WCAG-2.2-AA-Konformitaet ohne Next.js-Runtime-Middleware.',
  ],
  solutions: [
    `Engineered scripts/build-cf-workers.mjs to export ${PAGES} static pages (${U} localized sitemap URLs, 3,867+ files) to unlimited Cloudflare Static Assets and configured wrangler.jsonc with run_worker_first: ["/api/*"] so 99.5%+ of traffic bypasses the Worker completely.`,
    `Built scripts/generate-rag-index.mjs to precompute the ${C}-chunk / 17,900+-token inverted BM25 index and lightweight ${B}-article blogSummaries at build time, combined with Float64Array scoring, zero-allocation Damerau-Levenshtein buffers, indexOf FAQ short-circuiting, and lazy OpenAI SDK loading - reducing Edge CPU from 206ms to 1.22ms median.`,
    'Implemented all 7 OWASP security headers (including HSTS max-age=63072000; includeSubDomains) and 301/308 redirects in public/_headers, public/_redirects, and worker/index.ts, paired with Cloudflare Always Use HTTPS, custom WAF scanner-blocking rules + Managed Ruleset (leaving Bot Fight Mode & AI Labyrinth off for GEO), a 301 root-to-www rule preserving UTM queries, encrypted RATE_LIMIT_SALT, external 24/7 UptimeRobot + Cloudflare Observability monitoring, self-hosted GDPR variable fonts, and a 9-gate GitHub Actions DevSecOps pipeline (270 Vitest + 15 Playwright E2E tests) with Dependabot.',
  ],
  solutionsUa: [
    `Створено scripts/build-cf-workers.mjs для експорту ${PAGES} статичних сторінок (${U} локалізовані URL, 3 867+ файлів) на безлімітні Cloudflare Static Assets та налаштовано wrangler.jsonc із run_worker_first: ["/api/*"], завдяки чому 99.5%+ трафіку обходить Worker.`,
    `Реалізовано scripts/generate-rag-index.mjs для передзбірки інвертованого BM25-індексу (${C} чанків, 17 900+ токенів) і легких ${B} blogSummaries під час білду разом із Float64Array-скорингом, zero-allocation буферами Damerau-Levenshtein, indexOf-відсіканням FAQ та лінивим OpenAI SDK - Edge CPU знижено з 206ms до 1.22ms медіанно.`,
    'Перенесено всі 7 OWASP-заголовків безпеки (включно з HSTS max-age=63072000; includeSubDomains) і 301/308-редиректи у public/_headers, public/_redirects та worker/index.ts, підключено Cloudflare Always Use HTTPS, кастомні правила WAF проти сканерів + Managed Ruleset (із вимкненими Bot Fight Mode та AI Labyrinth для GEO), 301-правило root -> www зі збереженням UTM, зашифрований RATE_LIMIT_SALT, зовнішній 24/7 моніторинг UptimeRobot + Cloudflare Observability, локальні GDPR-шрифти та 9-гейтовий DevSecOps-конвеєр GitHub Actions (270 Vitest + 15 Playwright E2E тестів) із Dependabot.',
  ],
  solutionsEs: [
    `Diseñé scripts/build-cf-workers.mjs para exportar ${PAGES} páginas estáticas (${U} URLs localizadas, 3.867+ archivos) a Cloudflare Static Assets ilimitados y configuré wrangler.jsonc con run_worker_first: ["/api/*"] para que más del 99.5% del tráfico omita el Worker.`,
    `Creé scripts/generate-rag-index.mjs para precompilar el índice invertido BM25 (${C} chunks, 17.900+ tokens) y ${B} blogSummaries ligeros en build, sumando puntuación Float64Array, buffers Damerau-Levenshtein sin asignaciones, atajo indexOf en FAQ y carga diferida de OpenAI SDK, reduciendo la CPU de 206ms a 1.22ms mediana.`,
    'Trasladé las 7 cabeceras de seguridad OWASP (incluyendo HSTS max-age=63072000; includeSubDomains) y redirecciones 301/308 a public/_headers, public/_redirects y worker/index.ts, junto con Cloudflare Always Use HTTPS, reglas personalizadas WAF contra escáneres + Managed Ruleset (con Bot Fight Mode y AI Labyrinth desactivados para GEO), regla 301 root -> www con preservación de UTM, secreto RATE_LIMIT_SALT, monitoreo externo 24/7 con UptimeRobot + Cloudflare Observability, fuentes locales GDPR y pipeline DevSecOps de 9 etapas en GitHub Actions (270 tests Vitest + 15 Playwright E2E) con Dependabot.',
  ],
  solutionsDe: [
    `Entwicklung von scripts/build-cf-workers.mjs fuer den Export von ${PAGES} statischen Seiten (${U} lokalisierte URLs, 3.867+ Dateien) auf unlimitierte Cloudflare Static Assets sowie wrangler.jsonc mit run_worker_first: ["/api/*"], sodass 99,5 %+ des Traffics den Worker umgehen.`,
    `Aufbau von scripts/generate-rag-index.mjs zur Build-Time-Vorberechnung des invertierten BM25-Index (${C} Chunks, 17.900+ Tokens) und schlanker ${B} blogSummaries samt Float64Array-Scoring, Zero-Allocation-Damerau-Levenshtein-Puffern, indexOf-FAQ-Check und Lazy-Loading des OpenAI SDK - Senkung der Edge-CPU von 206ms auf 1,22ms Median.`,
    'Umsetzung aller 7 OWASP-Security-Header (inkl. HSTS max-age=63072000; includeSubDomains) und 301/308-Redirects in public/_headers, public/_redirects und worker/index.ts, kombiniert mit Cloudflare Always Use HTTPS, Custom-WAF-Scanner-Regeln + Managed Ruleset (Bot Fight Mode & AI Labyrinth fuer GEO bewusst aus), 301-Rule root -> www mit UTM-Erhalt, verschluesseltem RATE_LIMIT_SALT, externem 24/7-UptimeRobot-Monitoring + Cloudflare Observability, DSGVO-Self-Hosted-Fonts und 9-stufiger GitHub-Actions-DevSecOps-Pipeline (270 Vitest- + 15 Playwright-E2E-Tests) samt Dependabot.',
  ],
  liveUrl: 'https://www.yusupovartur.com/',
  githubUrl: 'https://github.com/YusupovWebArt/Portfolio',
  category: ['nextjs'],
  deepDiveBlogSlug: 'migrating-nextjs-16-vercel-to-cloudflare-workers-zero-cost-rag',
}

export default yusupovarturNextjsPortfolio
