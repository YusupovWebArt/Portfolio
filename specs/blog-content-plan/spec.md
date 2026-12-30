# Feature Specification: Automated Personal Projects Tech-Stack Blog Pipeline

**Feature Slug:** `blog-content-plan`
**Status:** Active
**Schedule:** Twice weekly (Tuesday & Thursday at 21:00 `Europe/Madrid`) via Antigravity Scheduled Automations
**Owner:** Artur Yusupov
**Date:** 2026-12-06

---

## 1. Objective

Systematically document every major technology cluster used across the 5 flagship Personal Projects (`Next.js 16 & Hybrid RAG Portfolio Platform`, `Unitrition`, `LaboralCV España`, `Fullstack AI Lab`, `My React Portfolio Website`) in 4-locale (`en`, `ua`, `es`, `de`) architectural deep-dive articles explaining **why** each technology stack was chosen over alternatives and **how** it was implemented in production.

---

## 2. Production Safety & Quality Gates (Mandatory Stop-Gates)

Every automated run MUST enforce the following invariants before committing or pushing to `master`:

1. **Clean Git Pre-Flight:**
   - Run `git branch --show-current` and `git status --porcelain`.
   - If the branch is not `master` OR there are uncommitted/untracked files, **abort immediately** without modifying, committing, or pushing anything.
2. **Ground-Truth Fact Checking:**
   - Read the referenced `projectSourceFile` in `src/components/projects/...` before authoring.
   - Use only verified metrics, versions, and architectural flows present in the codebase.
3. **SEO, GEO, Accessibility & Translation Compliance:**
   - Include a Markdown Decision Matrix comparison table (`| ... |`) in every locale (`en`, `ua`, `es`, `de`), ideally within the first 150-200 words.
   - Use `## ` for top-level Markdown sections and `### ` for subsections (never `# ` inside article body, and never skip `<h2>`).
   - Never display numeric article counts or count badges on `/[locale]/blog` (metadata descriptions or category sidebar).
   - Every `<img>` element in blog views or components must include both `alt` and `title` attributes.
   - Provide complete, genuine translations across all 4 locales (`en`, `ua`, `es`, `de`): never leave `ua`/`es`/`de` identical to `en`, and never use Russian characters (`ы`, `э`, `ъ`, `ё`) inside `ua`.
   - Ensure `coverImage` exists under `public/` and SVG covers have a rendered 1200x630 PNG in `public/images/blog/og/`.
   - Populate `tldr` (>= 2 bullets per locale) and `appliedProjects` with the target Personal Project (`projectId`, `slug`, `name`, 4-locale `note`).
   - Zero em dashes (`—` or `–`); use standard hyphens `-` only.
   - Zero emojis in titles, features, or technology descriptions.
   - Any third-party external links in Markdown must follow `[text](https://...)` (automatically rendered with `rel="nofollow noopener noreferrer"` by `MarkdownRenderer.tsx`).
   - **Solo 1st-Person Author Voice:** Write strictly in 1st-person singular (`I` / `Я` / `Yo`, e.g., `"built solo with a Spec-Driven AI workflow"`) when describing personal architecture decisions and Personal Projects. Never use agency-style plural `"we / мы / ми / nosotros"` for solo work.
   - Zero raw email, phone, or Telegram handles.
4. **Full Build & Verification Gate (Exit Code 0 Required):**
   - `pnpm generate:blog-og`
   - `pnpm generate:llms`
   - `pnpm generate:rag-index`
   - `pnpm exec tsc --noEmit`
   - `pnpm lint`
   - `pnpm test`
   - `pnpm build`
   - `node scripts/check-contact-leak.mjs`
   - `pnpm build:cf`
   - If **any** command exits non-zero, **do NOT commit or push**.
5. **Scoped Git Commit & Push:**
   - Stage ONLY the new post file, generated OG image(s), `src/data/blog/index.ts`, `public/llms.txt`, `public/llms-full.txt`, `public/feed.xml`, `src/lib/ai/generated/rag-index.generated.ts`, and `specs/blog-content-plan/plan.json` (never `git add -A`, never stage `docs/marketing/`).
   - Commit and push to `origin master`.

---

## 3. Post-Generation Multi-Layer Verification Gate (Mandatory)

After generating any blog article, the agent MUST verify the generated output across all 7 quality dimensions before committing or pushing:

1. **Validity & Schema Correctness:** Strict TypeScript (`pnpm exec tsc --noEmit`), ESLint (`pnpm lint`), valid `BlogPost` structure, `tldr` (>= 2 bullets per locale), `appliedProjects`, and `plan.json` integrity (`blog-content-plan.test.ts`).
2. **Content & Translation Correctness:** Ground-truth facts verified against `projectSourceFile`, genuine native translations across `en`/`ua`/`es`/`de`, zero Russian characters (`ы`, `э`, `ъ`, `ё`) in `ua`, strict 1st-person singular solo engineer voice (`I` / `Я` / `Yo` / `Ich`), zero em dashes (`-` only), and zero emojis.
3. **Layout, Markup & Accessibility (WCAG 2.2 AA):** Proper Markdown rendering (`MarkdownRenderer.tsx`), `## ` top-level headings without skipping `<h2>` or emitting `<h1>` in article bodies, responsive GFM tables (`blog-markdown.test.tsx`), `alt` + `title` on all `<img>` tags, and no numeric article counters on `/[locale]/blog` (`blog-seo-geo-a11y.test.ts`).
4. **Functionality & Build Integrity:** Full unit/component test suite (`pnpm test`), Vite SPA build (`pnpm build`), and Cloudflare Workers static export (`pnpm build:cf`).
5. **Security & Privacy:** Zero plaintext contacts or `[at]` placeholders (`node scripts/check-contact-leak.mjs` + `contact-leak.test.ts`), and strict isolation of `docs/marketing/`.
6. **External Links:** All third-party URLs use valid `[text](https://...)` Markdown syntax, resolve cleanly without malformed brackets, and render with `target="_blank"` and `rel="nofollow noopener noreferrer"` in `MarkdownRenderer.tsx`.
7. **SEO & GEO Readiness:** Markdown Decision Matrix comparison table within the first 150-200 words in all 4 locales, rendered `1200x630` OG PNG cover (`pnpm generate:blog-og`), updated `/llms.txt` and `/llms-full.txt` (`pnpm generate:llms`), and synced BM25 RAG index (`pnpm generate:rag-index`).
