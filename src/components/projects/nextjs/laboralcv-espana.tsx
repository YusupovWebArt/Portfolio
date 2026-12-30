import { Project } from '../project-types'

const laboralcvEspana: Project = {
  id: 29200,
  isPersonal: true,
  title: 'LaboralCV España',
  description:
    'Zero-Knowledge, local-first AI ATS resume studio & Spanish career SaaS ecosystem across 5 locales (ES, EN, CA, RU, UK, 320 SSG pages). Built with Next.js 16.5, React 19, and TypeScript 6, it combines client-side PII pseudonymization before Google Gemini 2.5 Flash, 6 server-side linear PDF templates (CV, Cover Letter, SEPE Activity Log, Autónomo RETA, Finiquito, Ley Beckham), ETT-ready DOCX/Europass export, 9 free 2026/2027 Spanish labor & tax calculators, TRLGDCU subscription-free passes via Stripe Managed Payments & Upstash Redis Lua, and a published 15 KB Chrome Extension (MV3 v1.0.3) - verified by 85 test suites (397 tests) and 0 production vulnerabilities.',
  descriptionUa:
    'Zero-Knowledge (Local-First) AI ATS-студія резюме та кар\'єрна SaaS-платформа для ринку праці Іспанії на 5 мовах (ES, EN, CA, RU, UK, 320 SSG-сторінок). Побудована на Next.js 16.5, React 19 та TypeScript 6, вона поєднує клієнтську псевдонімізацію PII перед Google Gemini 2.5 Flash, 6 серверних лінійних PDF-шаблонів (CV, лист, звіт SEPE, Autónomo RETA, Finiquito, Ley Beckham), експорт DOCX/Europass для ETT, 9 безкоштовних калькуляторів Іспанії 2026/2027, разові оплати TRLGDCU через Stripe Managed Payments і Upstash Redis Lua та опубліковане 15 KB Chrome-розширення (MV3 v1.0.3) - із 85 тест-сьютами (397 тестів) і 0 продакшн-вразливостями.',
  descriptionEs:
    'Plataforma SaaS HRTech Zero-Knowledge (Local-First) diseñada para el mercado laboral español en 5 idiomas (ES, EN, CA, RU, UK, 320 páginas SSG). Desarrollada con Next.js 16.5, React 19 y TypeScript 6, combina seudonimización local de PII antes de Google Gemini 2.5 Flash, 6 plantillas PDF monocolumna en servidor (CV, carta, registro SEPE, Autónomo RETA, Finiquito, Ley Beckham), exportación Word ATS/Europass para ETT, 9 calculadoras laborales y fiscales 2026/2027, pases únicos sin suscripción vía Stripe Managed Payments y Upstash Redis Lua, y una extensión de Chrome de 15 KB (MV3 v1.0.3) - verificada con 85 suites (397 tests) y 0 vulnerabilidades en producción.',
  descriptionDe:
    'Mehrsprachige Zero-Knowledge- und Local-First-SaaS-Plattform für den spanischen Arbeitsmarkt in 5 Sprachen (ES, EN, CA, RU, UK, 320 SSG-Seiten). Entwickelt mit Next.js 16.5, React 19 und TypeScript 6, vereint sie clientseitige PII-Pseudonymisierung vor Google Gemini 2.5 Flash, 6 serverseitige lineare PDF-Vorlagen (CV, Anschreiben, SEPE-Protokoll, Autónomo RETA, Finiquito, Ley Beckham), ETT-tauglichen DOCX-/Europass-Export, 9 kostenlose Spanien-Rechner 2026/2027, abo-freie TRLGDCU-Einmalpässe über Stripe Managed Payments und Upstash Redis Lua sowie eine veröffentlichte 15-KB-Chrome-Erweiterung (MV3 v1.0.3) - abgesichert durch 85 Test-Suites (397 Tests) und 0 Produktions-Schwachstellen.',
  fullDescription:
    'LaboralCV España is a production zero-knowledge HRTech & LegalTech platform I built solo (end-to-end: product strategy, UX/UI, Spanish labor/tax domain engines, AI pipeline, payments, programmatic SEO/GEO, Chrome Extension, testing & DevOps) to solve two critical pain points in Spain\'s job market: automated rejection of multi-column CVs by Spanish ATS parsers (Factorial HR, Bizneo HR, InfoJobs) and predatory subscription traps in legacy resume builders. Architected on Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 6, and Upstash Redis, the platform keeps all candidate data strictly client-side (CVStorageService.safeSetItem with QuotaExceededError auto-pruning & Safari ITP alerts), pseudonymizes PII (names, emails, phones, education institutions, URLs) before calling Google Gemini 2.5 Flash, embeds EU AI Act Art. 50 compliance in PDF Producer metadata, and streams 6 verified single-column PDF templates plus ETT-ready DOCX. Surrounding the studio are 9 free 2026/2027 Spain calculators, 16 MDX legal/ATS guides (28 localized MDX files), 10 sector CV templates, 12 city salary benchmarks, 320 SSG pages, 15 hardened API routes, Stripe Managed Payments MoR, and a 15 KB Chrome Web Store extension (Web v1.0.4, MV3 v1.0.3, 0 prod vulnerabilities).',
  fullDescriptionUa:
    'LaboralCV España - це продакшн Zero-Knowledge HRTech і LegalTech платформа, яку я створив solo від ідеї до релізу (стратегія, UX/UI, іспанські трудові й податкові рушії, AI-пайплайн, платежі, програмне SEO/GEO, Chrome-розширення, тести та DevOps) для вирішення двох головних проблем ринку праці Іспанії: автоматичного відхилення багатоколонкових резюме іспанськими ATS-парсерами (Factorial HR, Bizneo HR, InfoJobs) і прихованих підписок. Побудована на Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 6 та Upstash Redis, платформа зберігає дані кандидата виключно в браузері (CVStorageService.safeSetItem з автоочищенням при QuotaExceededError і попередженнями Safari ITP), псевдонімізує PII (імена, email, телефони, навчальні заклади, URL) перед Google Gemini 2.5 Flash, вшиває комплаєнс EU AI Act Art. 50 у метадані PDF Producer і стрімить 6 лінійних PDF-шаблонів та DOCX для ETT. Екосистему доповнюють 9 безкоштовних калькуляторів Іспанії 2026/2027, 16 MDX-гайдів (28 локалізованих MDX-файлів), 10 галузевих шаблонів CV, 12 міських бенчмарків зарплат, 320 SSG-сторінок, 15 захищених API-маршрутів, Stripe Managed Payments MoR і 15 KB Chrome-розширення (Web v1.0.4, MV3 v1.0.3, 0 продакшн-вразливостей).',
  fullDescriptionEs:
    'LaboralCV España es una plataforma HRTech y LegalTech Zero-Knowledge en producción que diseñé y construí en solitario de principio a fin (estrategia de producto, UX/UI, motores laborales y fiscales de España, pipeline de IA, pagos, SEO/GEO programático, extensión de Chrome, testing y DevOps) para resolver dos problemas clave en España: el rechazo automático de CV multicolumna en ATS españoles (Factorial HR, Bizneo HR, InfoJobs) y las trampas de suscripción oculta. Desarrollada sobre Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 6 y Upstash Redis, guarda todos los datos estrictamente en cliente (CVStorageService.safeSetItem con autopoda ante QuotaExceededError y alertas Safari ITP), seudonimiza PII (nombres, correos, teléfonos, centros educativos y URLs) antes de invocar Google Gemini 2.5 Flash, incrusta cumplimiento EU AI Act Art. 50 en la cabecera PDF Producer y transmite 6 plantillas PDF monocolumna más Word ATS para ETT. Completa el estudio con 9 calculadoras España 2026/2027, 16 guías legales/ATS en MDX (28 archivos MDX localizados), 10 plantillas sectoriales, 12 comparativas salariales por ciudad, 320 páginas SSG, 15 rutas API reforzadas, Stripe Managed Payments MoR y una extensión Chrome de 15 KB (Web v1.0.4, MV3 v1.0.3, 0 vulnerabilidades en producción).',
  fullDescriptionDe:
    'LaboralCV España ist eine produktive Zero-Knowledge-HRTech- und LegalTech-Plattform, die ich solo End-to-End entwickelt habe (Produktstrategie, UX/UI, spanische Arbeits-/Steuer-Engines, KI-Pipeline, Zahlungen, programmatisches SEO/GEO, Chrome-Erweiterung, Tests & DevOps), um zwei Kernprobleme des spanischen Arbeitsmarktes zu lösen: automatische Ablehnung mehrspaltiger Lebensläufe in spanischen ATS-Parsern (Factorial HR, Bizneo HR, InfoJobs) sowie Abo-Fallen klassischer CV-Builder. Auf Basis von Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 6 und Upstash Redis verbleiben alle Bewerbungsdaten strikt clientseitig (CVStorageService.safeSetItem mit Auto-Pruning bei QuotaExceededError und Safari-ITP-Warnungen), ein Client-Pseudonymisierer maskiert PII (Namen, E-Mails, Telefonnummern, Bildungseinrichtungen, URLs) vor Google Gemini 2.5 Flash, EU AI Act Art. 50 wird maschinenlesbar im PDF-Producer-Header eingebettet und 6 lineare PDF-Vorlagen plus ETT-DOCX werden zustandslos gestreamt. Ergänzt durch 9 kostenlose Spanien-Rechner 2026/2027, 16 MDX-Ratgeber (28 lokalisierte MDX-Dateien), 10 Branchenvorlagen, 12 Stadt-Gehaltsbenchmarks, 320 SSG-Seiten, 15 gehärtete API-Routen, Stripe Managed Payments MoR und eine 15-KB-Chrome-Erweiterung (Web v1.0.4, MV3 v1.0.3, 0 Produktions-Schwachstellen).',
  detailHeroLine: 'LABORALCV ESPAÑA · ZERO-KNOWLEDGE HRTECH / LEGALTECH · AI ATS & SPAIN LABOR SUITE',
  detailMetrics: [
    { value: '320', label: 'SSG Pages (5 Locales)', accent: 'green' },
    { value: '397/397', label: 'Tests (85 Suites · 0 Vulns)', accent: 'green' },
    { value: '9', label: 'Free Spain 2026 Tools', accent: 'darkGreen' },
    { value: '0', label: 'PII Stored on Server', accent: 'neutral' },
  ],
  architecture: {
    rows: [
      {
        rowLabel: 'STUDIO & DATA',
        steps: [
          { label: 'CVStorageService.safeSetItem' },
          { label: 'Zod v4 CV Schema' },
          { label: 'HTML5 Canvas 35x45 Photo' },
          { label: '6 Linear React-PDF / DOCX', highlight: true },
          { label: 'Safari ITP .json Backup' },
        ],
      },
      {
        rowLabel: 'AI & PRIVACY',
        steps: [
          { label: 'Job Offer / MV3 v1.0.3 Handoff' },
          { label: 'Client PII Pseudonymizer', highlight: true },
          { label: 'Stateless /api/cv/adapt' },
          { label: 'Google Gemini 2.5 Flash' },
          { label: 'EU AI Act Art. 50 & Robot X-Ray' },
        ],
      },
      {
        rowLabel: 'SPAIN ENGINES',
        steps: [
          { label: 'Statutory 2026/2027 Rules' },
          { label: '9 Tax & Labor Calculators', highlight: true },
          { label: 'MECES / RD 1074 Engine' },
          { label: 'SSR Benchmark Tables' },
          { label: 'Server PDF Report Streaming' },
        ],
      },
      {
        rowLabel: 'PAYMENTS',
        steps: [
          { label: 'TRLGDCU Art. 103.m Consent' },
          { label: 'Stripe Managed Payments (MoR)', highlight: true },
          { label: '24h Redis NX Deduplication' },
          { label: 'Upstash Redis Lua + Fail-Closed' },
          { label: 'Resend Pass Recovery' },
        ],
      },
      {
        rowLabel: 'QUALITY & SEO',
        steps: [
          { label: '320 SSG Pages (5 Locales)' },
          { label: '28 MDX Guides & LLMs.txt' },
          { label: 'Vitest 5 (397 Tests · 0 Vulns)', highlight: true },
          { label: 'Git Pre-Push Gate' },
          { label: 'Vercel + Cloudflare Edge' },
        ],
      },
    ],
    description:
      'LaboralCV España follows a 100% Zero-Knowledge, Local-First architecture engineered for strict RGPD/LOPDGDD 3/2018 compliance and zero server PII liability. Candidate profiles, drafts, versions, and SEPE activity trackers stay strictly in browser localStorage via CVStorageService.safeSetItem (auto-pruning on QuotaExceededError plus Safari 7-day ITP backup alerts and .json export). Before calling Google Gemini 2.5 Flash on stateless Next.js 16.5 API routes, a client-side Pseudonymizer strips names, emails, phones, education institutions, and URLs and restores them locally on return. Paid PDFs embed EU AI Act Art. 50 compliance in the machine-readable Producer header while @react-pdf/renderer streams 6 verified linear PDF templates. One-time TRLGDCU passes flow via Stripe Managed Payments (MoR) into Upstash Redis with 24h NX webhook deduplication, atomic Lua credit decrements, and fail-closed production revocation checks - all guarded by 85 Vitest suites (397 tests) including pdf-parse binary reading-order verification.',
    descriptionUa:
      'LaboralCV España побудована за 100% Zero-Knowledge, Local-First архітектурою для суворої відповідності RGPD/LOPDGDD 3/2018 та нульового зберігання PII на сервері. Профілі кандидатів, чернетки, версії й трекер SEPE залишаються в браузерному localStorage через CVStorageService.safeSetItem (автоочищення при QuotaExceededError, попередження Safari ITP та експорт .json). Перед викликом Google Gemini 2.5 Flash через stateless API-маршрути Next.js 16.5 клієнтський псевдонімізатор прибирає імена, email, телефони, навчальні заклади та URL і відновлює їх локально після відповіді. Платні PDF записують комплаєнс EU AI Act Art. 50 у машиночитаний заголовок Producer, а @react-pdf/renderer стрімить 6 лінійних PDF-шаблонів. Разові оплати TRLGDCU проходять через Stripe Managed Payments (MoR) в Upstash Redis із 24-годинною NX-дедуплікацією вебхуків, атомарними Lua-кредитами та fail-closed перевірками - під захистом 85 сьютів Vitest (397 тестів) із бінарною перевіркою потоку pdf-parse.',
    descriptionEs:
      'LaboralCV España sigue una arquitectura 100% Zero-Knowledge y Local-First diseñada para el cumplimiento estricto de RGPD/LOPDGDD 3/2018 y cero almacenamiento de PII en servidor. Perfiles, borradores, versiones y registro SEPE permanecen en localStorage mediante CVStorageService.safeSetItem (autopoda ante QuotaExceededError, alertas de borrado ITP en Safari y respaldo .json). Antes de invocar Google Gemini 2.5 Flash en rutas API stateless de Next.js 16.5, un seudonimizador en cliente retira nombres, correos, teléfonos, centros educativos y URLs y los restaura localmente al volver. Los PDF de pago incrustan cumplimiento EU AI Act Art. 50 en la cabecera Producer mientras @react-pdf/renderer transmite 6 plantillas PDF lineales verificadas. Los pases únicos TRLGDCU operan con Stripe Managed Payments (MoR) sobre Upstash Redis con deduplicación NX de webhooks 24h, créditos atómicos en Lua y comprobaciones fail-closed en producción - respaldados por 85 suites Vitest (397 tests) con validación binaria pdf-parse.',
    descriptionDe:
      'LaboralCV España folgt einer 100% Zero-Knowledge-, Local-First-Architektur für strikte DSGVO-/LOPDGDD-3/2018-Konformität ohne serverseitige PII-Speicherung. Lebenslaufentwürfe, Versionen und SEPE-Aktivitätsprotokolle verbleiben im Browser-localStorage über CVStorageService.safeSetItem (Auto-Pruning bei QuotaExceededError, Safari-ITP-Backup-Warnungen und .json-Export). Vor dem Aufruf von Google Gemini 2.5 Flash über zustandslose Next.js 16.5 API-Routen entfernt ein clientseitiger Pseudonymisierer Namen, E-Mails, Telefonnummern, Bildungseinrichtungen und URLs und stellt sie lokal wieder her. Bezahlte PDFs betten EU AI Act Art. 50 im PDF-Producer-Header ein, während @react-pdf/renderer 6 geprüfte lineare PDF-Vorlagen streamt. TRLGDCU-Einmalpässe laufen über Stripe Managed Payments (MoR) in Upstash Redis mit 24h-NX-Webhook-Deduplizierung, atomaren Lua-Credits und Fail-Closed-Prüfungen - abgesichert durch 85 Vitest-Suites (397 Tests) samt binärer pdf-parse-Lesereihenfolgeprüfung.',
  },
  image:
    '/Portfolio/images/portfolio/thumbs/nextjs/laboralcv-espana/laboralcv-espana-thumb.webp',
  fullScreenshot:
    '/Portfolio/images/portfolio/projects/nextjs/laboralcv-espana/screenshot-laboralcv-espana.webp',
  images: [
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/laboralcv-espana/slide-1-hero.webp',
      caption: 'LaboralCV España Hero - Zero-Knowledge AI ATS Studio, Certified Single-Column CV & Chrome Extension',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/laboralcv-espana/slide-2-editor.webp',
      caption: 'Split-Screen 4-Step ATS Editor Studio with Live A4 Preview, ATS Score 100% & RGPD Check',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/laboralcv-espana/slide-3-ats-scanner.webp',
      caption: 'Free Public ATS CV Scanner - Keyword Gap Audit, 10-Point Spain HR Pre-Flight Checklist & Robot X-Ray',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/laboralcv-espana/slide-4-calculators.webp',
      caption: 'Spain Autónomo Calculator 2026 - 15 RETA Brackets, Tarifa Plana EUR 88.56, Cuota Cero & IRPF Net Pay',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/laboralcv-espana/slide-5-ley-beckham.webp',
      caption: 'Spain Beckham Law 24% (Modelo 149) vs Regional IRPF Calculator - EUR 75,000 Catalonia 6-Year Savings',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/laboralcv-espana/slide-6-chrome-extension.webp',
      caption: 'Published Chrome Extension (MV3 v1.0.3, 15 KB) - 1-Click Job Import from InfoJobs, LinkedIn & Indeed Spain',
    },
  ],
  technologies: {
    frontend: [
      {
        short: 'Next.js 16.5',
        full: 'Next.js 16.5 (App Router, Turbopack, SSG for 320 localized routes, proxy.ts i18n routing)',
      },
      {
        short: 'React 19',
        full: 'React 19 - concurrent Server Components and responsive split-screen live A4 CV studio',
      },
      {
        short: 'TypeScript 6',
        full: 'TypeScript 6 - strict mode across Spanish statutory engines, Zod 4 schemas, and UI',
      },
      {
        short: 'Tailwind CSS v4',
        full: 'Tailwind CSS v4 (@tailwindcss/postcss) with responsive split-screen A4 CV live preview',
      },
      {
        short: 'next-intl (5 Locales)',
        full: 'next-intl powering 5 full locales (es default, en, ca, ru, uk) with namespace-scoped client bundles',
      },
      {
        short: 'PWA & CVStorageService',
        full: 'Zero-Knowledge browser persistence (CVStorageService.safeSetItem with auto-pruning on QuotaExceededError, Safari ITP backup alerts, .json backup), Service Worker, Web App Manifest, and HTML5 Canvas 35x45 mm photo cropper',
      },
      {
        short: 'Web Speech API',
        full: 'Web Speech API powering the interactive STAR oral interview trainer with live speech-pace metrics',
      },
      {
        short: 'Chrome Extension (MV3 v1.0.3)',
        full: 'Published 15 KB zero-tracking Chrome Extension (Manifest V3 v1.0.3) with Shadow DOM floating job-import button in 5 languages (ES/EN/CA/RU/UK) for InfoJobs, LinkedIn Jobs, and Indeed España',
      },
    ],
    backend: [
      {
        short: '15 Hardened Next.js API Routes',
        full: '15 stateless Next.js App Router API routes for PDF rendering, Gemini 2.5 Flash adaptation, SSRF-safe URL fetching, Stripe MoR payments, and telemetry',
      },
      {
        short: 'React PDF Renderer (6 Templates)',
        full: '@react-pdf/renderer server-side generation of 6 strictly linear PDF templates: CV, Cover Letter, SEPE Activity Log, Autónomo RETA, Finiquito, and Ley Beckham',
      },
      {
        short: 'ATS DOCX & Europass JSON',
        full: 'Custom ATS-safe Word .docx generator for Spanish staffing agencies (ETTs) and Europass JSON v3 exporter',
      },
      {
        short: 'pdf-parse & Zod 4',
        full: 'pdf-parse for server-side PDF resume extraction and automated binary PDF text-layer linearity verification with Zod 4 schemas',
      },
    ],
    api: [
      {
        short: 'POST /api/cv/adapt',
        full: 'Google Gemini 2.5 Flash lexical adaptation with client-side PII pseudonymization and atomic Redis Lua credit consumption',
      },
      {
        short: 'Ephemeral PDF Streaming APIs',
        full: 'POST /api/cv/generate-pdf, /generate-carta-pdf, /crm/generate-sepe-pdf, and /calculators/export-pdf for zero-persistence binary streaming',
      },
      {
        short: 'POST /api/job/fetch-url',
        full: 'Job posting extraction endpoint hardened with DNS-rebinding SSRF protection',
      },
      {
        short: 'Stripe Managed Payments & Checkout API',
        full: 'POST /api/checkout/* (initiate, verify, recover, stripe-webhook) with 24h Redis NX webhook deduplication, fail-closed revocation checks, and Redis Lua pass validation',
      },
      {
        short: 'Dynamic OpenGraph API',
        full: 'GET /api/og and /opengraph-image generating dynamic social preview images per localized route',
      },
    ],
    contentManagement: [
      {
        short: 'MDX (16 Guides / 28 Files)',
        full: 'Git-based MDX pipeline (next-mdx-remote, gray-matter, remark-gfm) with strict Zod 4 frontmatter validation across 16 Spanish legal/ATS guides (28 localized MDX files)',
      },
      {
        short: '10 Sector Templates & 12 City Hubs',
        full: 'Programmatic catalog of 10 sector CV templates and 12 Spanish city salary benchmark hubs calibrated to 2026/2027 figures',
      },
    ],
    devopsSecurity: [
      {
        short: 'Upstash Redis Lua & Fail-Closed',
        full: 'Upstash Redis + @upstash/ratelimit sliding-window throttling (salted SHA-256 IP hashes), atomic Lua credits (CONSUME_CREDIT_LUA), 24h NX webhook deduplication, dynamic RGPD TTLs, and fail-closed production revocation checks',
      },
      {
        short: 'RGPD / LOPDGDD 3/2018 Privacy by Design',
        full: '100% zero-knowledge local-first CV storage, dynamic Redis TTLs matching the privacy policy, and zero central user database',
      },
      {
        short: 'URI Sanitizer & 0 Prod Vulnerabilities',
        full: 'Centralized sanitizeSafeHref blocking javascript:/data:/vbscript:, enforced rel="nofollow noopener noreferrer" on external links, and 0 production vulnerabilities (pnpm audit --prod)',
      },
      {
        short: 'Vitest 5 (397 Tests) & Pre-Push Gate',
        full: 'Automated Git pre-push hook running tsc --noEmit && eslint && vitest run (85 suites, 397 tests) + Playwright E2E + Vercel Edge/Serverless + Cloudflare Edge & Email Routing',
      },
    ],
    analytics: [
      {
        short: 'AEPD Synchronous Consent Mode v2',
        full: 'Google Tag Manager / GA4 and Plausible Analytics gated behind an AEPD-compliant synchronous Google Consent Mode v2 banner',
      },
      {
        short: 'Anonymous Demand Telemetry',
        full: 'Privacy-preserving anonymous sector and city demand telemetry aggregated in Upstash Redis',
      },
    ],
    aiTools: [
      {
        short: 'Google Gemini 2.5 Flash',
        full: 'Google Gemini 2.5 Flash powering job-targeted ATS CV adaptation, STAR bullet enhancement, and 3-tone cover letter drafting',
      },
      {
        short: 'Client PII Pseudonymizer',
        full: 'Client-side Pseudonymizer stripping full names, emails, phones, education institutions, and URLs before LLM transit and restoring them locally (RGPD / LOPDGDD 3/2018, CJEU C-413/23 P)',
      },
      {
        short: 'AEPD / RGPD Privacy Leak Detector',
        full: 'Automated 10-point Spain HR pre-flight detector flagging DNI/NIE, exact street addresses, age, and marital status in candidate resumes',
      },
      {
        short: 'EU AI Act Art. 50 Compliance',
        full: 'Machine-readable PDF Producer metadata tagging, in-editor disclosures, and /transparencia-ia while keeping recruiter-facing PDFs spotless',
      },
    ],
    seo: [
      {
        short: 'Vercel SSG (320 Pages / 5 Locales)',
        full: 'Programmatic multi-locale SSG architecture generating 320 indexable pages with canonical www URLs and full hreflang + x-default alternates',
      },
      {
        short: 'JSON-LD / Schema.org & EU Omnibus',
        full: 'Structured SoftwareApplication, WebApplication, Article, FAQPage, HowTo, and BreadcrumbList schemas enriched with BOE/SEPE/AEAT/AEPD citations and zero fake ratings (AggregateRating-free, EU Omnibus compliant)',
      },
      {
        short: 'LLMs.txt (GEO) & SSR Benchmarks',
        full: '/llms.txt and /llms-full.txt AI discovery manifests with 2026 Spanish statutory benchmarks, Direct Answer callouts, and SSR HTML tables on every calculator',
      },
      {
        short: 'Automated SEO & i18n Parity Suites',
        full: 'Vitest suites verifying <title> length, sitemap coverage, 5-locale i18n parity, and internal dofollow vs external nofollow link hygiene',
      },
    ],
    technicalOptimization: [
      {
        short: 'Scoped i18n Client Hydration',
        full: 'Namespace-scoped NextIntlClientProvider payloads keeping client hydration bundles lean across 5 languages',
      },
      {
        short: 'Stateless Binary Streaming',
        full: 'Ephemeral PDF/DOCX streaming across 6 server templates with immediate memory release and zero disk persistence',
      },
      {
        short: 'Automated PDF Linearity Verification',
        full: 'Vitest 5 integration tests parsing actual rendered PDF binary text layers via pdf-parse to guarantee strict linear reading order',
      },
      {
        short: '15 KB Extension with DOM Fallback',
        full: 'Lightweight 15 KB Chrome Extension (MV3 v1.0.3) with Shadow DOM injection, user-selection fallback, and ephemeral sessionStorage handoff',
      },
    ],
    digitalMarketing: [
      {
        short: '9 Free Spain HR/Tax Lead Magnets',
        full: 'High-intent funnel of 9 free Spanish 2026/2027 labor & tax calculators with PDF report exports bridging directly into the ATS CV editor and scanner',
      },
      {
        short: 'Chrome Web Store Distribution',
        full: 'Organic Chrome Web Store acquisition (MV3 v1.0.3, ID lfdokdddnmbadhifcakabkelenfgeobc) with contextual install bridges across Hero, Header, Scanner, and Editor',
      },
      {
        short: 'Stripe MoR One-Time Passes & TRLGDCU',
        full: 'Transparent one-time passes (4.99 EUR / 6.99 EUR / 9.99 EUR) via Stripe Managed Payments (MoR) with Resend recovery, dual TRLGDCU Art. 103.m consent checkboxes, and zero hidden subscriptions',
      },
    ],
  },
  features: [
    {
      title: '4-Step Zero-Knowledge ATS CV Studio (/editor)',
      titleUa: '4-крокова Zero-Knowledge ATS-студія резюме (/editor)',
      titleEs: 'Estudio de CV ATS Zero-Knowledge en 4 pasos (/editor)',
      titleDe: '4-Schritte Zero-Knowledge ATS-Lebenslauf-Studio (/editor)',
      description:
        'Split-screen A4 editor combining job offer parsing, MECES/CEFR education & language normalization, local 35x45 mm passport photo cropping, ATS Robot X-Ray simulation, and instant PDF/DOCX/Europass export with zero server-side CV storage.',
      descriptionUa:
        'Двоекранний A4-редактор із розбором вакансії, нормалізацією освіти MECES та рівнів мов CEFR, локальним кропером фото 35x45 мм, симуляцією ATS Robot X-Ray та миттєвим експортом PDF/DOCX/Europass без збереження CV на сервері.',
      descriptionEs:
        'Editor A4 a pantalla dividida que combina análisis de ofertas, normalización MECES/MCER de estudios e idiomas, recorte local de foto carnet 35x45 mm, simulación ATS Robot X-Ray y exportación instantánea PDF/DOCX/Europass sin almacenamiento en servidor.',
      descriptionDe:
        'Split-Screen-A4-Editor mit Stellenanzeigen-Parsing, MECES-/GER-Normalisierung für Bildung und Sprachen, lokalem 35x45-mm-Passfoto-Cropper, ATS-Robot-X-Ray-Simulation und sofortigem PDF-/DOCX-/Europass-Export ohne Server-Speicherung.',
    },
    {
      title: 'Free Public ATS Scanner & RGPD Leak Auditor (/analizador-ats)',
      titleUa: 'Безкоштовний публічний ATS-сканер та аудитор витоків RGPD (/analizador-ats)',
      titleEs: 'Escáner ATS público gratuito y auditor de fugas RGPD (/analizador-ats)',
      titleDe: 'Kostenloser öffentlicher ATS-Scanner & DSGVO-Leck-Auditor (/analizador-ats)',
      description:
        'Instant PDF or text resume audit comparing candidate keywords against Spanish job descriptions while flagging AEPD/RGPD privacy risks (DNI/NIE, exact address, birth date) and two-column parsing defects.',
      descriptionUa:
        'Миттєвий аудит PDF або текстового резюме зі співставленням ключових слів вакансії в Іспанії, виявленням ризиків приватності AEPD/RGPD (DNI/NIE, точна адреса, дата народження) та дефектів двоколонкового парсингу.',
      descriptionEs:
        'Auditoría instantánea de CV en PDF o texto que compara palabras clave frente a ofertas en España, detectando riesgos de privacidad AEPD/RGPD (DNI/NIE, dirección exacta, fecha de nacimiento) y fallos de lectura en dos columnas.',
      descriptionDe:
        'Sofortiges PDF- oder Text-Lebenslauf-Audit zum Abgleich von Keywords mit spanischen Stellenanzeigen samt Warnung vor AEPD-/DSGVO-Datenschutzrisiken (DNI/NIE, exakte Adresse, Geburtsdatum) und Zweispaltigkeits-Parsingfehlern.',
    },
    {
      title: 'Chrome Extension - 1-Click Job Importer (v1.0.3 · 15 KB · /extension)',
      titleUa: 'Chrome-розширення - імпорт вакансій в 1 клік (v1.0.3 · 15 KB · /extension)',
      titleEs: 'Extensión de Chrome - Importador de ofertas en 1 clic (v1.0.3 · 15 KB · /extension)',
      titleDe: 'Chrome-Erweiterung - 1-Klick-Stellenimport (v1.0.3 · 15 KB · /extension)',
      description:
        'Published 15 KB zero-tracking Manifest V3 extension in 5 languages (ES/EN/CA/RU/UK) injecting a Shadow DOM button on InfoJobs, LinkedIn Jobs, and Indeed España to transfer job descriptions into LaboralCV via ephemeral sessionStorage with selection-text fallback.',
      descriptionUa:
        'Опубліковане 15 KB розширення Manifest V3 без трекінгу на 5 мовах (ES/EN/CA/RU/UK), яке ін\'єктує Shadow DOM кнопку на InfoJobs, LinkedIn Jobs та Indeed España для передачі тексту вакансії в LaboralCV через тимчасовий sessionStorage із фолбеком за виділеним текстом.',
      descriptionEs:
        'Extensión publicada de 15 KB sin rastreo en Manifest V3 en 5 idiomas (ES/EN/CA/RU/UK) que inyecta un botón en Shadow DOM sobre InfoJobs, LinkedIn Jobs e Indeed España para transferir ofertas a LaboralCV vía sessionStorage efímero con respaldo por texto seleccionado.',
      descriptionDe:
        'Veröffentlichte 15-KB-Manifest-V3-Erweiterung ohne Tracking in 5 Sprachen (ES/EN/CA/RU/UK) mit Shadow-DOM-Button auf InfoJobs, LinkedIn Jobs und Indeed España zur Übertragung von Stellenbeschreibungen über flüchtigen sessionStorage samt Textauswahl-Fallback.',
    },
    {
      title: 'InfoJobs Structured Field Copy & SEPE Activity Log (/editor)',
      titleUa: 'Копіювання полів InfoJobs та журнал активності SEPE (/editor)',
      titleEs: 'Copia estructurada para InfoJobs y registro de actividad SEPE (/editor)',
      titleDe: 'Strukturierte InfoJobs-Feldkopie & SEPE-Aktivitätsprotokoll (/editor)',
      description:
        'One-click copy cards for InfoJobs profile fields (Titular, Resumen, Experiencia, Habilidades) alongside a built-in application tracker exporting official PDF/CSV Acuerdo de Actividad reports for SEPE, Lanbide, SOC, and LABORA.',
      descriptionUa:
        'Картки копіювання в 1 клік для полів профілю InfoJobs (Titular, Resumen, Experiencia, Habilidades) разом із вбудованим трекером відгуків та експортом офіційних звітів PDF/CSV Acuerdo de Actividad для SEPE, Lanbide, SOC і LABORA.',
      descriptionEs:
        'Tarjetas de copia en un clic para los campos de InfoJobs (Titular, Resumen, Experiencia, Habilidades) junto a un gestor de candidaturas que exporta informes oficiales PDF/CSV del Acuerdo de Actividad para SEPE, Lanbide, SOC y LABORA.',
      descriptionDe:
        '1-Klick-Kopierkarten für InfoJobs-Profilfelder (Titular, Resumen, Experiencia, Habilidades) sowie integrierter Bewerbungs-Tracker mit offiziellem PDF-/CSV-Export für Acuerdo-de-Actividad-Nachweise (SEPE, Lanbide, SOC, LABORA).',
    },
    {
      title: 'Spain Gross-to-Net Salary Calculator 2026 (/salarios)',
      titleUa: 'Калькулятор зарплати брутто-нетто в Іспанії 2026 (/salarios)',
      titleEs: 'Calculadora de salario bruto a neto España 2026 (/salarios)',
      titleDe: 'Spanien Brutto-Netto-Gehaltsrechner 2026 (/salarios)',
      description:
        'Interactive IRPF and Social Security calculator across 17 Autonomous Communities, 12 vs 14 paychecks (pagas), 2026 SS (6.50%/6.55% incl. MEI), and Cuota de Solidaridad above EUR 61,214.40.',
      descriptionUa:
        'Інтерактивний калькулятор IRPF та соціальних внесків по 17 автономних спільнотах, 12 проти 14 виплат (pagas), внески SS 2026 (6.50%/6.55% включно з MEI) та Cuota de Solidaridad понад 61 214,40 EUR.',
      descriptionEs:
        'Calculadora interactiva de IRPF y Seguridad Social para las 17 Comunidades Autónomas, 12 frente a 14 pagas, cotización SS 2026 (6,50%/6,55% incl. MEI) y Cuota de Solidaridad por encima de 61.214,40 EUR.',
      descriptionDe:
        'Interaktiver IRPF- und Sozialversicherungsrechner für alle 17 Autonomen Gemeinschaften, 12 vs. 14 Gehälter (pagas), SS 2026 (6,50%/6,55% inkl. MEI) und Cuota de Solidaridad ab 61.214,40 EUR.',
    },
    {
      title: 'Autónomos RETA 2026 & RDL 43/2026 Simulator (/autonomos)',
      titleUa: 'Симулятор Autónomos RETA 2026 та RDL 43/2026 (/autonomos)',
      titleEs: 'Simulador de Autónomos RETA 2026 y RDL 43/2026 (/autonomos)',
      titleDe: 'Autónomos RETA 2026 & RDL 43/2026 Simulator (/autonomos)',
      description:
        'Models all 15 official RETA brackets at 31.50% (Orden PJC/297/2026 incl. 0.90% MEI), real Tarifa Plana (EUR 88.56), Cuota Cero / societario modes, RDL 43/2026 10% (EUR 3,000 cap) deduction, quarterly Modelo 303/130, and PDF report export.',
      descriptionUa:
        'Моделює всі 15 офіційних діапазонів RETA за ставкою 31.50% (Orden PJC/297/2026 із 0.90% MEI), реальну Tarifa Plana (88,56 EUR), режими Cuota Cero / societario, вирахування 10% (ліміт 3 000 EUR) за RDL 43/2026, квартальні Modelo 303/130 та експорт PDF-звіту.',
      descriptionEs:
        'Modela los 15 tramos oficiales RETA al 31,50% (Orden PJC/297/2026 incl. 0,90% MEI), Tarifa Plana real (88,56 EUR), modos Cuota Cero y societario, deducción del 10% (tope 3.000 EUR) del RDL 43/2026, trimestrales Modelo 303/130 y exportación PDF.',
      descriptionDe:
        'Modelliert alle 15 offiziellen RETA-Beitragsstufen bei 31,50% (Orden PJC/297/2026 inkl. 0,90% MEI), reale Tarifa Plana (88,56 EUR), Cuota-Cero-/Societario-Modi, 10%-Abzug (3.000 EUR Deckel) nach RDL 43/2026, Quartals-Modelo 303/130 und PDF-Export.',
    },
    {
      title: 'Finiquito & Unfair Dismissal Calculator (/finiquito)',
      titleUa: 'Калькулятор розрахунку при звільненні Finiquito (/finiquito)',
      titleEs: 'Calculadora de finiquito e indemnización por despido (/finiquito)',
      titleDe: 'Finiquito- & Abfindungsrechner für Spanien (/finiquito)',
      description:
        'Computes Spanish severance (33/45/20/12 days per year), unused vacation, prorated extra pays, and Art. 7.e LIRPF EUR 180,000 tax exemption rules (with SMAC conciliation & STS 736/2025 caveats) plus downloadable PDF summary.',
      descriptionUa:
        'Розраховує вихідну допомогу в Іспанії (33/45/20/12 днів за рік), невикористану відпустку, пропорційні pagas extras та податкове звільнення до 180 000 EUR за ст. 7.e LIRPF (із застереженнями SMAC та STS 736/2025) плюс PDF-виписку.',
      descriptionEs:
        'Calcula indemnizaciones por despido (33/45/20/12 días por año), vacaciones no disfrutadas, pagas extras prorrateadas y exención fiscal de 180.000 EUR según art. 7.e LIRPF (con avisos de SMAC y STS 736/2025) más resumen en PDF.',
      descriptionDe:
        'Berechnet spanische Abfindungen (33/45/20/12 Tage pro Jahr), Resturlaub, anteilige Sonderzahlungen und die 180.000-EUR-Steuerbefreiung nach Art. 7.e LIRPF (samt SMAC- und STS-736/2025-Hinweisen) inklusive PDF-Übersicht.',
    },
    {
      title: 'SEPE Unemployment (Paro) & Ley Beckham 24% Calculators (/paro, /ley-beckham)',
      titleUa: 'Калькулятори допомоги SEPE (Paro) та Ley Beckham 24% (/paro, /ley-beckham)',
      titleEs: 'Calculadoras de Paro SEPE y Ley Beckham 24% (/paro, /ley-beckham)',
      titleDe: 'SEPE-Arbeitslosengeld- (Paro) & Ley-Beckham-24%-Rechner (/paro, /ley-beckham)',
      description:
        'Calculates 70%/60% SEPE benefits with IPREM child caps and 4.85% SS+MEI deduction, plus Art. 93 LIRPF Beckham Law 24% flat-tax break-even vs regional IRPF over 6 years (excluding foral regimes & autónomos).',
      descriptionUa:
        'Обчислює виплати SEPE 70%/60% із лімітами IPREM за кількістю дітей і утриманням 4.85% SS+MEI, а також точку беззбитковості спецрежиму Ley Beckham 24% (ст. 93 LIRPF) проти регіонального IRPF за 6 років.',
      descriptionEs:
        'Calcula la prestación del SEPE al 70%/60% con topes IPREM por hijos y deducción del 4,85% SS+MEI, además del punto de equilibrio de la Ley Beckham al 24% (art. 93 LIRPF) frente al IRPF autonómico durante 6 años.',
      descriptionDe:
        'Berechnet 70%/60%-SEPE-Leistungen mit IPREM-Obergrenzen nach Kindern und 4,85% SS+MEI-Abzug sowie den 6-Jahres-Break-even der Ley Beckham (24% nach Art. 93 LIRPF) gegenüber regionalem IRPF.',
    },
    {
      title: 'MECES / EQF Degree Homologación Wizard (/homologacion)',
      titleUa: 'Навігатор омологації дипломів MECES / EQF (/homologacion)',
      titleEs: 'Asistente de homologación de títulos MECES / EQF (/homologacion)',
      titleDe: 'MECES-/EQR-Studienanerkennungs-Assistent (/homologacion)',
      description:
        'Interactive navigator aligned with Spain\'s new RD 1074/2026 (repealing RD 889/2022 in Jan 2027), Tasa 107 (EUR 166.50) and Tasa 790-079 (EUR 49.76) fees, generating copy-ready ATS education lines for foreign graduates.',
      descriptionUa:
        'Інтерактивний гід відповідно до нового іспанського указу RD 1074/2026 (що замінює RD 889/2022 у січні 2027), мит Tasa 107 (166,50 EUR) і Tasa 790-079 (49,76 EUR) із генерацією готових ATS-рядків освіти для іноземних випускників.',
      descriptionEs:
        'Guía interactiva alineada con el nuevo RD 1074/2026 (que deroga el RD 889/2022 en enero de 2027), tasas 107 (166,50 EUR) y 790-079 (49,76 EUR), generando líneas de formación listas para copiar en un CV ATS.',
      descriptionDe:
        'Interaktiver Navigator nach neuem spanischem RD 1074/2026 (löst RD 889/2022 im Jan. 2027 ab) inkl. Gebühren Tasa 107 (166,50 EUR) und Tasa 790-079 (49,76 EUR) mit kopierfertigen ATS-Bildungszeilen für internationale Absolventen.',
    },
    {
      title: 'STAR Oral Interview Simulator & Cover Letter Studio (/simulador-entrevista, /carta-de-presentacion)',
      titleUa: 'Усний STAR-симулятор співбесід і студія листів (/simulador-entrevista, /carta-de-presentacion)',
      titleEs: 'Simulador oral STAR de entrevistas y estudio de cartas (/simulador-entrevista, /carta-de-presentacion)',
      titleDe: 'Mündlicher STAR-Interview-Simulator & Anschreiben-Studio (/simulador-entrevista, /carta-de-presentacion)',
      description:
        'Web Speech API oral interview trainer with live speech-pace metrics, 60-second pitch & salary negotiation scripts, plus a 3-tone cover letter generator in Spanish, Catalan, and English with clean PDF/DOCX export.',
      descriptionUa:
        'Усний тренажер співбесід на Web Speech API із метриками темпу мовлення, 60-секундним пітчем і сценаріями переговорів про зарплату плюс генератор супровідних листів у 3 тональностях (іспанською, каталанською та англійською) з експортом PDF/DOCX.',
      descriptionEs:
        'Entrenador oral de entrevistas con Web Speech API, métricas de ritmo al hablar, pitch de 60 segundos y guiones de negociación salarial, más generador de cartas de presentación en 3 tonos (español, catalán e inglés) con exportación PDF/DOCX.',
      descriptionDe:
        'Mündlicher Interview-Trainer auf Basis der Web Speech API mit Sprechtempo-Metriken, 60-Sekunden-Pitch und Gehaltsverhandlungs-Skripten sowie ein 3-Ton-Anschreiben-Generator auf Spanisch, Katalanisch und Englisch mit PDF-/DOCX-Export.',
    },
  ],
  challenges: [
    'ATS Column Intertwining & Hidden PII Risks: Standard two-column graphic resume templates scramble dates and job titles inside Spanish ATS tools (Factorial HR, Bizneo HR, InfoJobs), while Spanish candidates routinely expose sensitive DNI/NIE and street addresses in uploaded PDFs.',
    'Zero-Knowledge Privacy vs. Multi-Session Usability: Eliminating user accounts and server databases maximizes GDPR/AEPD trust, but introduces practical risks - such as Safari/iOS WebKit ITP purging localStorage after 7 days of inactivity and pass recovery across devices.',
    'Rapidly Evolving 2026/2027 Spanish Legislation: Spanish statutory figures shifted significantly across late 2026 (Orden PJC/297/2026 raising RETA to 31.50% with 0.90% MEI and adding Cuota de Solidaridad; RDL 43/2026 lifting autónomo expense deductions to 10%/EUR 3,000; RD 1074/2026 overhauling degree homologación).',
    'EU Legal, Consumer & AI Compliance: Operating paid digital passes and AI tooling in Spain required simultaneous compliance with TRLGDCU Art. 103.m (dual digital-withdrawal consent), Stripe MoR descriptor transparency (LINK.COM*), EU AI Act Art. 50 without hurting candidates with visible recruiter-facing PDF watermarks, and strict outbound SEO link security.',
  ],
  challengesUa: [
    'Переплутування колонок в ATS і приховані ризики PII: Стандартні двоколонкові графічні шаблони CV змішують дати та посади в іспанських ATS-парсерах (Factorial HR, Bizneo HR, InfoJobs), а кандидати часто залишають у PDF чутливий DNI/NIE та домашню адресу.',
    'Zero-Knowledge приватність проти зручності між сесіями: Відмова від акаунтів і серверних БД максимізує довіру за GDPR/AEPD, але створює ризики - зокрема очищення localStorage у Safari/iOS WebKit ITP через 7 днів неактивності та відновлення оплаченого доступу на іншому пристрої.',
    'Швидка зміна законодавства Іспанії 2026/2027: Наприкінці 2026 року суттєво змінилися офіційні ставки (Orden PJC/297/2026 підняв RETA до 31.50% із 0.90% MEI та запровадив Cuota de Solidaridad; RDL 43/2026 підвищив вирахування витрат для autónomos до 10%/3 000 EUR; RD 1074/2026 оновив правила омологації дипломів).',
    'Комплаєнс ЄС із прав споживачів і ШІ: Запуск платних цифрових доступів та AI-інструментів в Іспанії вимагав одночасної відповідності TRLGDCU Art. 103.m (подвійна згода на відмову від повернення цифрового контенту), прозорості дескриптора Stripe MoR (LINK.COM*), EU AI Act ст. 50 без шкоди кандидатам видимими водяними знаками на PDF та строгої безпеки зовнішніх посилань.',
  ],
  challengesEs: [
    'Entrelazado de columnas en ATS y fugas de PII: Las plantillas gráficas de dos columnas desordenan fechas y puestos en los ATS usados en España (Factorial HR, Bizneo HR, InfoJobs), mientras muchos candidatos exponen DNI/NIE y dirección exacta en sus PDF.',
    'Privacidad Zero-Knowledge frente a usabilidad multisesión: Prescindir de cuentas y bases de datos de usuarios maximiza la confianza RGPD/AEPD, pero exige mitigar el borrado de localStorage por Safari/iOS WebKit ITP a los 7 días y permitir la recuperación de pases entre dispositivos.',
    'Legislación española 2026/2027 en rápida evolución: A finales de 2026 cambiaron cifras clave (Orden PJC/297/2026 elevando el RETA al 31,50% con 0,90% MEI y añadiendo Cuota de Solidaridad; RDL 43/2026 subiendo gastos de difícil justificación al 10%/3.000 EUR; RD 1074/2026 reformando la homologación).',
    'Cumplimiento legal, de consumo e IA en la UE: Operar pases digitales de pago e IA en España exigió cumplir simultáneamente TRLGDCU Art. 103.m (doble consentimiento de desistimiento digital), transparencia del descriptor Stripe MoR (LINK.COM*), EU AI Act Art. 50 sin perjudicar al candidato con marcas de agua visibles en el PDF y estricta higiene de enlaces salientes.',
  ],
  challengesDe: [
    'ATS-Spaltenvermischung & verborgene PII-Risiken: Zweispaltige Grafik-Lebensläufe vermischen Daten und Positionen in spanischen ATS-Systemen (Factorial HR, Bizneo HR, InfoJobs), während Bewerber häufig sensible DNI/NIE-Nummern und Wohnadressen im PDF preisgeben.',
    'Zero-Knowledge-Datenschutz vs. Multi-Session-Usability: Der Verzicht auf Benutzerkonten und Server-Datenbanken maximiert das DSGVO-/AEPD-Vertrauen, birgt aber Risiken wie die 7-Tage-ITP-Löschung von localStorage in Safari/iOS WebKit und die Pass-Wiederherstellung auf Zweitgeräten.',
    'Schnell wechselnde spanische Gesetzgebung 2026/2027: Ende 2026 änderten sich zentrale gesetzliche Kennzahlen (Orden PJC/297/2026 erhöhte RETA auf 31,50% inkl. 0,90% MEI samt Cuota de Solidaridad; RDL 43/2026 hob Pauschalen auf 10%/3.000 EUR an; RD 1074/2026 reformierte die Studienanerkennung).',
    'EU-Rechts-, Verbraucher- & KI-Konformität: Bezahlte Digitalpässe und KI-Tools in Spanien erforderten gleichzeitige Konformität mit TRLGDCU Art. 103.m (doppelte Widerrufs-Checkbox), Stripe-MoR-Transparenz (LINK.COM*), EU AI Act Art. 50 ohne störende Wasserzeichen für Recruiter sowie strikte Outbound-Link-Sicherheit.',
  ],
  solutions: [
    'Linear PDF Engine with Automated Text-Stream Tests: Built 6 server-side single-column @react-pdf/renderer templates (CV, Cover Letter, SEPE Activity Log, Autónomo RETA, Finiquito, Ley Beckham) plus ETT-ready .docx export and added Vitest PDF-parsing integration tests (pdf-parse) that programmatically assert strict top-to-bottom section reading order and zero DNI/address leakage.',
    'Hardened Stateless Pass Architecture & Safari ITP Mitigation: Kept all CV content 100% client-side via CVStorageService.safeSetItem (auto-pruning on QuotaExceededError, Safari ITP backup alerts, .json backup) while using Upstash Redis (24h NX webhook deduplication, atomic Lua credit decrements, dynamic RGPD TTLs, fail-closed production revocation checks) solely for anonymous payment tokens and Resend recovery.',
    'Audited 2026/2027 Statutory Engines & EU Omnibus GEO: Audited every calculator formula against BOE, SEPE, AEAT, and TGSS norms, exposed 5-language SSR HTML benchmark tables with Schema.org JSON-LD (SoftwareApplication, FAQPage, HowTo, BreadcrumbList) and zero fake ratings (AggregateRating-free, EU Omnibus compliant), plus synchronous AEPD Google Consent Mode v2.',
    'Zero-Tracking 15 KB Chrome Extension (MV3 v1.0.3) & InfoJobs Workflow: Published a 5-language Manifest V3 extension with Shadow DOM injection and selection-text fallback, and added a 1-click InfoJobs structured-field copier directly inside the editor\'s download step.',
  ],
  solutionsUa: [
    'Лінійний PDF-рушій із автотестами текстового потоку: Створив 6 серверних одноколонкових шаблонів @react-pdf/renderer (CV, лист, звіт SEPE, Autónomo RETA, Finiquito, Ley Beckham) плюс експорт .docx для ETT і додав інтеграційні тести Vitest (pdf-parse), що програмно перевіряють суворий порядок читання секцій та відсутність витоків DNI.',
    'Захищена stateless-архітектура доступів і захист від Safari ITP: Залишив увесь вміст CV на 100% у браузері через CVStorageService.safeSetItem (автоочищення при QuotaExceededError, попередження Safari ITP, .json-бекап), а Upstash Redis (24h NX-дедуплікація вебхуків, атомарні Lua-кредити, динамічні RGPD TTL і fail-closed перевірки) використав лише для анонімних токенів оплати та відновлення через Resend.',
    'Верифіковані законодавчі рушії 2026/2027 та EU Omnibus GEO: Звірив кожну формулу калькуляторів із нормами BOE, SEPE, AEAT і TGSS, вивів 5-мовні SSR HTML-таблиці з JSON-LD (SoftwareApplication, FAQPage, HowTo, BreadcrumbList) без фейкових рейтингів (AggregateRating-free, EU Omnibus) та синхронний AEPD Google Consent Mode v2.',
    'Легке 15 KB Chrome-розширення (MV3 v1.0.3) та воркфлоу InfoJobs: Опублікував 5-мовне розширення Manifest V3 без трекінгу із Shadow DOM і фолбеком за виділеним текстом, а на фінальний крок редактора додав копіювання полів InfoJobs в 1 клік.',
  ],
  solutionsEs: [
    'Motor PDF lineal con tests automáticos del flujo de texto: Desarrollé 6 plantillas monocolumna en servidor con @react-pdf/renderer (CV, carta, registro SEPE, Autónomo RETA, Finiquito, Ley Beckham) más exportación .docx para ETT e integré tests Vitest (pdf-parse) que validan programáticamente el orden estricto de lectura y cero fugas de DNI.',
    'Arquitectura stateless reforzada y mitigación Safari ITP: Mantuve el CV 100% en cliente vía CVStorageService.safeSetItem (autopoda ante QuotaExceededError, alertas Safari ITP, respaldo .json), reservando Upstash Redis (deduplicación NX de webhooks 24h, créditos atómicos Lua, TTL dinámicos RGPD y comprobaciones fail-closed en producción) solo para tokens anónimos y recuperación con Resend.',
    'Motores legales 2026/2027 auditados y GEO conforme a EU Omnibus: Audité cada fórmula frente a BOE, SEPE, AEAT y TGSS, publiqué tablas HTML SSR en 5 idiomas con JSON-LD (SoftwareApplication, FAQPage, HowTo, BreadcrumbList) sin valoraciones falsas (libre de AggregateRating, EU Omnibus) y Google Consent Mode v2 síncrono conforme a AEPD.',
    'Extensión Chrome de 15 KB sin rastreo (MV3 v1.0.3) y flujo InfoJobs: Publiqué una extensión Manifest V3 en 5 idiomas con inyección Shadow DOM y respaldo por texto seleccionado, junto a un copiador en 1 clic de campos estructurados de InfoJobs en el paso de descarga.',
  ],
  solutionsDe: [
    'Lineare PDF-Engine mit automatisierten Textstrom-Tests: Entwicklung von 6 serverseitigen einspaltigen @react-pdf/renderer-Vorlagen (CV, Anschreiben, SEPE-Protokoll, Autónomo RETA, Finiquito, Ley Beckham) plus ETT-DOCX-Export sowie Vitest-Integrationstests (pdf-parse) für strikte Lesereihenfolge und null DNI-Lecks.',
    'Gehärtete zustandslose Pass-Architektur & Safari-ITP-Schutz: Alle CV-Inhalte bleiben 100% clientseitig über CVStorageService.safeSetItem (Auto-Pruning bei QuotaExceededError, Safari-ITP-Warnungen, .json-Backup), während Upstash Redis (24h-NX-Webhook-Deduplizierung, atomare Lua-Credits, dynamische DSGVO-TTLs und Fail-Closed-Prüfungen) nur anonyme Zahlungstokens und Resend-Wiederherstellung verwaltet.',
    'Geprüfte 2026/2027-Gesetzes-Engines & EU-Omnibus-GEO: Jede Rechnerformel wurde gegen BOE-, SEPE-, AEAT- und TGSS-Vorgaben geprüft, mit 5-sprachigen SSR-HTML-Tabellen, Schema.org JSON-LD (SoftwareApplication, FAQPage, HowTo, BreadcrumbList) ohne Fake-Bewertungen (AggregateRating-frei, EU Omnibus) sowie synchronem AEPD Google Consent Mode v2.',
    '15-KB-Chrome-Erweiterung ohne Tracking (MV3 v1.0.3) & InfoJobs-Workflow: Veröffentlichung einer 5-sprachigen Manifest-V3-Erweiterung mit Shadow-DOM-Button und Textauswahl-Fallback sowie 1-Klick-Kopierkarten für InfoJobs-Profilfelder direkt im Export-Schritt.',
  ],
  liveUrl: 'https://www.laboralcv.com/',
  githubUrl: '#',
  secondaryUrl: 'https://chromewebstore.google.com/detail/lfdokdddnmbadhifcakabkelenfgeobc',
  secondaryLabel: 'Chrome Web Store',
  category: ['nextjs'],
  deepDiveBlogSlug: 'laboralcv-espana-zero-knowledge-ats-nextjs-16',
}

export default laboralcvEspana
