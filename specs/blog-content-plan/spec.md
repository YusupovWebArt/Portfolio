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
3. **SEO, GEO, Security & Design Compliance:**
   - Include a Markdown Decision Matrix comparison table within the first 150 words (`Evaluation Dimension | Chosen Stack | Alternative`).
   - Populate `appliedProjects` with the target Personal Project (`projectId`, `slug`, `name`, 4-locale `note`).
   - Zero em dashes (`—` or `–`); use standard hyphens `-` only.
   - Zero emojis in titles, features, or technology descriptions.
   - Any third-party external links in Markdown must follow `[text](https://...)` (automatically rendered with `rel="nofollow noopener noreferrer"` by `MarkdownRenderer.tsx`).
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
