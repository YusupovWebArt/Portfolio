# Feature Specification: Automated Personal Projects Tech-Stack Blog Pipeline

**Feature Slug:** `blog-content-plan`
**Status:** Active
**Schedule:** Twice weekly (Tuesday & Thursday at 21:00 `Europe/Madrid`) via Antigravity Scheduled Automations
**Owner:** Artur Yusupov
**Date:** 2026-12-06

---

## 1. Objective

Systematically document every major technology cluster used across the 4 flagship Personal Projects (`Fullstack AI Lab`, `Unitrition`, `Next.js 16 & Hybrid RAG Portfolio Platform`, `My React Portfolio Website`) in 4-locale (`en`, `ua`, `es`, `de`) architectural deep-dive articles explaining **why** each technology stack was chosen over alternatives and **how** it was implemented in production.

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
