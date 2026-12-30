# Artur Yusupov

**Senior Fullstack Web Engineer | React 19, Next.js 16 & Enterprise / Headless WordPress | AI & Hybrid RAG**

Spain (CET) · **EU Work Permit / NIE (No Visa Sponsorship Required)** · Open to Senior Roles (Remote Spain/EU) & Technical Consulting

[![Portfolio](https://img.shields.io/badge/Portfolio-yusupovartur.com-0f172a?style=flat-square)](https://www.yusupovartur.com/en)
[![Resume PDF](https://img.shields.io/badge/Resume-ATS%20PDF-1d4ed8?style=flat-square)](https://www.yusupovartur.com/resume/Artur_Yusupov_Resume.pdf)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-artur--iusupov-0a66c2?style=flat-square)](https://www.linkedin.com/in/artur-iusupov/)
[![Engineering Blog](https://img.shields.io/badge/Blog-58%20Deep--Dives-15803d?style=flat-square)](https://www.yusupovartur.com/en/blog)

---

## About Me

Senior Fullstack Engineer with **5+ years of commercial experience** architecting, scaling, and optimizing production web platforms across US and European markets.

My engineering focus bridges two complementary tracks:
- **Modern Fullstack React / Next.js:** React 19 (Server Components), Next.js 16 LTS (App Router, SSG/SSR/ISR, Turbopack), TypeScript 6.0 (strict zero-`any`), Tailwind CSS v4, Zustand v5, Supabase (PostgreSQL + RLS), and Cloudflare Workers + Static Assets.
- **Enterprise & Headless WordPress:** Bespoke OOP PHP 8.x themes and plugins built from scratch without bloated page builders, ACF Pro, WooCommerce HPOS + Redis, WP REST / WPGraphQL decoupling, and sub-second Core Web Vitals.

I work as a solo product engineer backed by a disciplined **Spec-Driven Development (SDD)** and **Test-Driven Development (TDD)** AI workflow, combining automated regression suites (`Vitest`, `Playwright + @axe-core`) with strict EU regulatory compliance (**WCAG 2.2 AA / EAA Ley 11/2023**, **GDPR/LOPDGDD**, and **EU AI Act Reg. 2026/1744 Art. 50**).

---

## Independent Production Systems

| Product | Architecture & Highlights | Live |
| :--- | :--- | :--- |
| **Portfolio & Hybrid RAG Platform** | **Next.js 16.4 LTS + Cloudflare Workers** platform pre-rendering **572 static pages** (**564 localized URLs** across EN/UA/ES/DE) for **72 projects** and **58 technical deep-dives**, featuring a build-time precomputed **Hybrid RAG assistant** (`Okapi BM25 + Damerau-Levenshtein + Cosine`, `1.22ms` median Edge CPU), 7 OWASP/HSTS headers, HMAC-SHA256 rate limiting, and a 9-gate GitHub Actions DevSecOps pipeline (**285 automated tests**). | [yusupovartur.com](https://www.yusupovartur.com/en) |
| **Unitrition** | Full-stack food composition calculator, meal builder, and **EU 1169/2011 & US FDA 21 CFR 101.9** nutrition label studio built with **Headless WordPress, Next.js 16 App Router, React 19 RSC, Supabase, local-first IndexedDB**, and an Express API normalizing USDA FoodData Central, ANSES CIQUAL, and Open Food Facts across 11 dietary frameworks. | [unitrition.info](https://unitrition.info) |
| **LaboralCV España** | Zero-Knowledge, local-first HRTech/LegalTech & ATS CV studio for Spain on **Next.js 16.5, React 19 & TypeScript 6** (**320 SSG pages** across 5 locales, **85 suites / 397 tests**, **0 prod vulns**) with client-side PII pseudonymization before **Google Gemini 2.5 Flash**, 6 server-side linear React-PDF templates + DOCX/Europass, **fail-closed Upstash Redis Lua + Stripe Managed Payments MoR**, 9 Spain 2026/2027 labor/tax calculators, and a **15 KB Chrome Extension MV3 v1.0.3**. | [laboralcv.com](https://www.laboralcv.com) |
| **Fullstack AI Lab** | Interactive EdTech platform on **Next.js 16, React 19 & Supabase** (PostgreSQL RLS + dual-tier PRO entitlements) with an in-browser **WASM WordPress / PHP 8.4 Playground (SQLite VFS)**, rubric-driven AI Technical Interview Simulator, NotebookLM audio prompt engine, and native **Rust MDX-RS** builds across **1,135+ lessons**. | [fullstackailab.com](https://www.fullstackailab.com) |

---

## Core Engineering Stack

- **Frontend & Fullstack:** React 19, Next.js 16 LTS, TypeScript 6.0 (strict zero-`any`), JavaScript (ES6+), Zustand v5, Tailwind CSS v4, Vite 8 / Rolldown, Semantic HTML5, Vitest, React Testing Library, Playwright + `@axe-core`
- **WordPress & Backend:** OOP PHP 8.x (PSR-12, WPCS), WordPress Core Internals, Custom Gutenberg Blocks, ACF Pro, WooCommerce HPOS, Headless WP (`WP REST` / `WPGraphQL`), Supabase (PostgreSQL, RLS, Auth, PostgREST), Node.js, Express, MySQL, Redis
- **AI Engineering & Hybrid RAG:** Okapi BM25 + Semantic Retrieval, Context-Grounded Generation, Zod Structured Outputs, OpenAI & Gemini APIs, Spec-Driven Development (SDD), TDD AI Harness, MCP, Claude Code, Cursor, Antigravity
- **GEO, Accessibility & DevSecOps:** `llms.txt`, Schema.org JSON-LD, WCAG 2.2 AA / EAA (`Ley 11/2023`, `EN 301 549`), EU AI Act (`Reg. (EU) 2026/1744 Art. 50`), GDPR Consent Mode v2, Cloudflare Workers & WAF, GitHub Actions CI/CD (Gitleaks, SAST/SCA, LHCI)

---

## Recent Engineering Writing (58 Articles)

- [LaboralCV España Architecture: Zero-Knowledge ATS Studio, PII Pseudonymization & 320 SSG Pages in Next.js 16](https://www.yusupovartur.com/en/blog/laboralcv-espana-zero-knowledge-ats-nextjs-16)

- [Upgrading Next.js 15 to 16 LTS & Preparing for TypeScript 6 / 7 (tsgo): Production Migration Checklist](https://www.yusupovartur.com/en/blog/migrating-nextjs-15-to-16-lts-typescript-6-7-guide)
- [Migrating Next.js 16 from Vercel to Cloudflare Workers: $0/Month Unlimited Static Assets & 1.22ms Hybrid RAG](https://www.yusupovartur.com/en/blog/migrating-nextjs-16-vercel-to-cloudflare-workers-zero-cost-rag)
- [Fullstack AI Lab Architecture: Compiling 1,135+ MDX Lessons in 90s with Next.js 16 & Rust MDX-RS](https://www.yusupovartur.com/en/blog/fullstack-ai-lab-interactive-edtech-architecture)
- [Unitrition Architecture: Food Composition Calculator & Label Studio with Next.js 16 & Headless WordPress](https://www.yusupovartur.com/en/blog/unitrition-headless-food-composition-architecture)
- [Autonomous Hybrid RAG Architecture: In-Browser Retrieval, Generative UI & Next.js 16 SSG](https://www.yusupovartur.com/en/blog/autonomous-hybrid-rag-architecture-browser)

Browse all 58 articles or inspect [llms.txt](https://www.yusupovartur.com/llms.txt) and [RSS Feed](https://www.yusupovartur.com/feed.xml).

---

## Connect

- **Website & Case Studies (72 Projects):** [yusupovartur.com/en](https://www.yusupovartur.com/en)
- **ATS Resume (PDF):** [Artur_Yusupov_Resume.pdf](https://www.yusupovartur.com/resume/Artur_Yusupov_Resume.pdf)
- **LinkedIn:** [linkedin.com/in/artur-iusupov](https://www.linkedin.com/in/artur-iusupov/)
- **X / Twitter:** [@yusupovwebart](https://x.com/yusupovwebart)
- **Direct Contact:** [yusupovartur.com/en#contact](https://www.yusupovartur.com/en#contact)

---

*Note: To display this as your GitHub Profile README on `github.com/YusupovWebArt`, create a public repository named `YusupovWebArt/YusupovWebArt` and place this content in its `README.md`.*
