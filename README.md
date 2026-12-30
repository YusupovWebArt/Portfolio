# Artur Yusupov - Portfolio, Hybrid RAG & Engineering Blog Platform

[![CI/CD & Deploy to GitHub Pages](https://github.com/YusupovWebArt/Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/YusupovWebArt/Portfolio/actions/workflows/deploy.yml)
[![TDD Vitest](https://img.shields.io/badge/Vitest%20TDD-270%20Tests%20(49%20Suites)-brightgreen.svg)](https://vitest.dev/)
[![E2E Playwright](https://img.shields.io/badge/Playwright%20E2E-15%20Tests%20(4%20Specs)-blue.svg)](https://playwright.dev/)
[![A11y WCAG 2.2 AA](https://img.shields.io/badge/A11y-WCAG%202.2%20AA%20%7C%20EAA%20Ley%2011%2F2023-blue.svg)](https://www.w3.org/TR/WCAG22/)
[![Lighthouse CI](https://img.shields.io/badge/Lighthouse%20CI-CWV%20Budgets-orange.svg)](https://github.com/GoogleChrome/lighthouse-ci)
[![TypeScript 6](https://img.shields.io/badge/TypeScript%206-Strict%20Zero--Any-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A production fullstack portfolio, technical blog, B2B consulting directory, and autonomous **Hybrid RAG AI platform** built with **Next.js 16 LTS**, **React 19**, **TypeScript 6.0**, and **Tailwind CSS v4**, engineered using a solo **Spec-Driven Development (SDD) + Test-Driven Development (TDD) AI Harness** workflow.

Pre-renders **572 static pages** (**564 localized URLs** across **4 languages**: English `en`, Ukrainian `ua`, Spanish `es`, German `de`) indexing **72 project case studies**, **5 B2B service pages**, and **58 architectural deep-dive blog posts**, served via **Cloudflare Workers + Static Assets** (`yusupovartur.com`) alongside a Vite 8 SPA mirror for GitHub Pages CI verification.

- **Primary Production Website:** [https://www.yusupovartur.com/en](https://www.yusupovartur.com/en)
- **Engineering Blog (58 Articles):** [https://www.yusupovartur.com/en/blog](https://www.yusupovartur.com/en/blog)
- **LLM Context Index:** [llms.txt](https://www.yusupovartur.com/llms.txt) | [llms-full.txt](https://www.yusupovartur.com/llms-full.txt) | [feed.xml](https://www.yusupovartur.com/feed.xml)
- **ATS Resume PDF:** [Artur_Yusupov_Resume.pdf](https://www.yusupovartur.com/resume/Artur_Yusupov_Resume.pdf)

---

## Technology Stack

- **Primary App & SSG:** Next.js `16.4.6` LTS (App Router, Static Export `output: 'export'`, React `19.3.1` Server Components, Turbopack)
- **SPA Mirror & Bundler:** Vite `8.3.5` (Rolldown bundler, CSS/JS code splitting) for GitHub Pages preview & Lighthouse/Playwright E2E
- **Edge Compute & Hosting:** Cloudflare Workers + Static Assets (`wrangler` `4.168.0`, `wrangler.jsonc`, `worker/index.ts`, `run_worker_first: ["/api/*"]`, `POST /api/chat`)
- **Runtime, Language & UI:** Node.js 24 LTS, TypeScript `6.0.3` (Strict `tsconfig`, zero-`any` policy), Tailwind CSS `4.3.3`, self-hosted `@fontsource-variable` fonts (Plus Jakarta Sans & JetBrains Mono), W3C View Transitions API, PWA Service Worker (`public/sw.js`)
- **Autonomous Hybrid RAG & AI SDK:** Precomputed build-time inverted index (`src/lib/ai/generated/rag-index.generated.ts`: `355` chunks, `18,000+` tokens, `58` blog summaries + `site-stats.generated.ts`) combining Okapi BM25 + Damerau-Levenshtein + Cosine Similarity (`1.22ms` median Edge CPU), Zod `4.6.7`, and lazy-loaded Vercel AI SDK `7.0.148` with deterministic FAQ fallback
- **Security, WAF & Observability:** All 7 OWASP HTTP security headers (`HSTS max-age=63072000; includeSubDomains`, strict CSP, COOP, Permissions-Policy) via `public/_headers` & `worker/index.ts`, Cloudflare WAF custom probe-blocking rules + Managed Ruleset (AI crawlers allowed for GEO), HMAC-SHA256 rate limiting (`cf-connecting-ip`), Base64 contact obfuscation, `pnpm verify:live`, and 24/7 UptimeRobot monitoring
- **Unit & Integration Testing (TDD):** Vitest `5.0.5` & React Testing Library `16.3.3` (`49` test suites, `270` tests in `src/test/` and domain specs)
- **Browser E2E & Accessibility:** Playwright `1.64.1` & `@axe-core/playwright` (`15` tests across `4` specs under `e2e/`)
- **GEO & Structured Data:** Dynamic XML Sitemap (`564` URLs), RSS Feed (`app/feed.xml/route.ts`), Schema.org JSON-LD entity graphs, auto-generated blog OG PNGs (`scripts/generate-blog-og-images.mjs`), `llms.txt` / `llms-full.txt`, IndexNow, GA4 Consent Mode v2 Basic
- **Package Manager:** `pnpm` `11.24.0`

---

## Architecture & Quality Pillars

```mermaid
flowchart TD
    subgraph L1["Layer 1: SDD Specs & AI Harness"]
        Const[".specify/memory/constitution.md\nImmutable Engineering Contract"]
        Rules[".agents/rules/\nproject-context.md | code-style.md"]
        Skills[".agents/skills/\nsdd-workflow | tdd-react | a11y-wcag22 | perf-cwv | i18n-locales | seo-pseo"]
    end

    subgraph L2["Layer 2: TDD & Security Verification"]
        Vitest["Vitest 5 + RTL 16\n49 Suites / 270 Tests\ni18n Parity, RAG, SEO, Links/Cursor & Secret Checks"]
    end

    subgraph L3["Layer 3: A11y & E2E Browser Audits"]
        Playwright["Playwright 1.64 + axe-core\n15 Browser Tests (4 Specs)\nWCAG 2.2 AA, Ley 11/2023, Consent Mode v2 & CSP"]
    end

    subgraph L4["Layer 4: Dual Edge Build & CI/CD"]
        CF["Cloudflare Workers + Static Assets\npnpm build:cf (572 Static Pages + Edge RAG API)"]
        GH["GitHub Actions DevSecOps Gate\nGitleaks + TypeScript + ESLint + Vitest + E2E + LHCI"]
    end

    L1 --> L2 --> L3 --> L4
```

### 1. Solo Spec-Driven AI Engineering Harness
- **Constitution & Guardrails:** Governed by [`.specify/memory/constitution.md`](.specify/memory/constitution.md) and [`.agents/AGENTS.md`](.agents/AGENTS.md) enforcing zero-`any` TypeScript, zero em dashes, strict `cursor: pointer` + `rel="nofollow noopener noreferrer"` external link policies, Base64 contact obfuscation, and WCAG 2.2 AA standards.
- **On-Demand Skills:** Domain procedures stored under [`.agents/skills/`](.agents/skills/) (`sdd-workflow`, `tdd-react`, `a11y-wcag22`, `perf-cwv`, `i18n-locales`, `seo-pseo`).
- **Feature Specs:** Roadmap specifications managed in [`specs/`](specs/) (`blog-content-plan`, `cloudflare-workers-deployment`, `external-links-cursor-policy`, `nextjs-ai-migration`, `phase1-audit-remediation`, `harness-compliance`, and more).

### 2. Hybrid RAG & Edge API (`worker/` & `src/lib/ai/`)
- Precomputed build-time inverted index generated via `scripts/generate-rag-index.mjs` (or automatically during `pnpm build:cf`), eliminating cold-start indexing overhead on Cloudflare Workers.
- Transparent, context-grounded responses referencing verified projects, services, and engineering articles (`58` blog summaries) with deterministic static fallback if LLM inference is unavailable.

### 3. EU Regulatory Compliance (Spain / EU)
- **Accessibility:** Audited against **WCAG 2.2 Level AA** and the **European Accessibility Act (Spanish Ley 11/2023 / EN 301 549)** using automated `@axe-core/playwright` scans, focus indicator checks (`SC 2.4.7`), and semantic landmarks.
- **AI Transparency:** Compliant with **Regulation (EU) 2026/1744 (Digital Omnibus on AI / EU AI Act Art. 50)** across legal notices, chatbot disclaimers, and documentation.
- **Privacy & Consent:** Google Analytics 4 operates strictly under **Consent Mode v2 Basic** (`src/lib/analytics.ts`, `src/contexts/ConsentContext.tsx`) aligned with **GDPR / LOPDGDD / LSSI-CE**, with `0` tracking requests until explicit user opt-in.
- **Anti-Scraping DevSecOps:** Raw personal emails/phones are excluded from static HTML and source components, enforced via Base64 client-side decoding and automated verification (`scripts/check-contact-leak.mjs` + `src/test/security-hardening.test.ts`).

### 4. 4-Locale Internationalization (`en`, `ua`, `es`, `de`)
- Complete localization parity across English, Ukrainian, Spanish, and German (DACH) in [`src/locales/`](src/locales/), verified by automated dictionary key-parity tests (`src/locales/i18n.test.ts`, `src/locales/i18n-scanner.test.ts`).

---

## Repository Structure

```text
Portfolio/
├── .agents/                    # AI harness rules, skills, hooks (quality-gate.mjs), and AGENTS.md
├── .github/workflows/deploy.yml# Automated CI/CD verification & GitHub Pages deploy pipeline
├── .specify/                   # Project constitution and SDD templates
├── app/                        # Next.js 16 App Router ([locale]/, blog/, projects/, services/, legal, feed.xml)
├── e2e/                        # Playwright + axe-core E2E & A11y specs (4 specs, 15 tests)
├── public/                     # Static assets, llms.txt, llms-full.txt, OG PNGs, resume PDF
├── scripts/                    # Cloudflare Workers builder, RAG indexer, llms generator, leak scanner, LHCI budgets
├── specs/                      # SDD feature specifications & blog content automation plans
├── src/
│   ├── components/             # React 19 UI components, blog catalog/detail, interactive AI & 72 project case studies
│   ├── contexts/               # Theme, Language, Consent Mode v2 providers
│   ├── data/                   # 58 4-locale blog posts, B2B services, legal notices, FAQ fallback
│   ├── lib/ai/                 # Hybrid RAG engine, BM25/cosine retrieval, generated RAG index
│   ├── locales/                # EN, UA, ES, DE dictionaries + parity tests
│   └── test/                   # Vitest unit, security, SEO/GEO, and component specs
├── worker/                     # Cloudflare Worker entrypoint (worker/index.ts)
├── next.config.ts              # Next.js 16 LTS config (headers, 301 redirects, static export mode)
├── vite.config.ts              # Vite 8 SPA config (Rolldown chunking & CSP hash injection)
├── wrangler.jsonc              # Cloudflare Workers + Static Assets binding configuration
├── ARCHITECTURE.md             # System architecture documentation
├── DESIGN_SYSTEM.md            # Visual & UX token specification
├── SECURITY.md                 # Security policy & obfuscation contract
└── PROFILE_README.md           # Copy for GitHub Profile README (YusupovWebArt/YusupovWebArt)
```

---

## Local Development & Verification Commands

```bash
# Install dependencies
pnpm install

# Start Next.js 16 dev server (or Vite dev server with pnpm dev)
pnpm dev:next

# Static typecheck & lint
pnpm exec tsc --noEmit
pnpm lint

# Run Vitest unit & component suite (49 suites, 270 tests)
pnpm test

# Build Cloudflare Workers Static Assets export (572 pages) + RAG index
pnpm build:cf

# Verify zero leaked contact credentials across built HTML
node scripts/check-contact-leak.mjs

# Build Vite production SPA & run Playwright E2E / WCAG 2.2 AA suite
pnpm build
pnpm test:e2e

# Regenerate llms.txt, llms-full.txt, and blog OG PNG covers
pnpm generate:llms
pnpm generate:blog-og
```

---

## CI/CD Pipelines

1. **Cloudflare Workers Production Deploy (`Workers Builds: yusupovartur-portfolio`):** Builds `out/` (`pnpm build:cf`) + edge worker API (`worker/index.ts`) directly from `master`.
2. **GitHub Actions Quality Gate ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):** Runs Gitleaks secret scan, `tsc --noEmit`, `eslint .`, `vitest run`, `pnpm audit --prod --audit-level=high`, `vite build`, `scripts/check-contact-leak.mjs`, Playwright E2E + `@axe-core/playwright`, Lighthouse CI, and GitHub Pages artifact deployment.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
