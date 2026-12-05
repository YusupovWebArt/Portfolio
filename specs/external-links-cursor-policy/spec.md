# Feature Specification: External Links SEO/Security Policy & Global Cursor Pointer Affordance

**Feature Slug:** `external-links-cursor-policy`
**Status:** Active (Permanent Project Invariant)
**Owner:** Artur Yusupov
**Date:** 2026-12-05

---

## 1. Objective

Enforce two permanent repository-wide invariants across every page, component, dynamic Markdown renderer, and AI chat surface:
1. **External Links SEO, GEO, Accessibility & Security Policy:** Prevent link equity (PageRank) leakage to third-party domains while enforcing tabnabbing protection and accessible names.
2. **Interactive Cursor Affordance Policy:** Guarantee `cursor: pointer` on every clickable button, link, Next.js `Link`, and `[role="button"]` across both SPA (`vite build`) and SSG (`next build`) targets.

---

## 2. EARS Requirements

### REQ-1: Third-Party External Link Protection (`nofollow noopener noreferrer`)
- **WHEN** any component or dynamic renderer (`MarkdownRenderer`, `FormattedChatText`, `Header`, `Contact`, `Projects`, `ProjectDetail`, `ProjectToolCard`) renders an `<a href="https://...">` or `<a href="http://...">` targeting a domain other than `yusupovartur.com`, **THE SYSTEM SHALL** set `target="_blank"` and `rel="nofollow noopener noreferrer"`.
- **WHEN** any component renders an internal route (`/en/...`, `#contact`) or an own-domain mirror link (`https://www.yusupovartur.com/...`), **THE SYSTEM SHALL NOT** attach `nofollow` (preserving internal PageRank flow), and **SHALL** include `noopener noreferrer` whenever `target="_blank"` is used.
- **WHEN** any component invokes `window.open(url, '_blank', features)`, **THE SYSTEM SHALL** include `noopener,noreferrer` in `features`.

### REQ-2: Global & Component-Level `cursor-pointer` Affordance
- **THE SYSTEM SHALL** enforce `a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]) { cursor: pointer; }` and `button:disabled, [role="button"][aria-disabled="true"] { cursor: not-allowed; }` in both `src/index.css` and `app/globals.css`.
- **THE SYSTEM SHALL** include `cursor-pointer` (or `disabled:cursor-not-allowed` alongside `cursor-pointer`) on interactive `<button>`, `<a>`, and `<Link>` elements in React components, and **SHALL NOT** apply `cursor-default` to active buttons or links.

### REQ-3: Button & Icon-Link Accessibility Guardrails
- **WHEN** an icon-only `<a>` or `<button>` is rendered without visible text, **THE SYSTEM SHALL** provide an explicit `aria-label` (or `sr-only` text) and `aria-hidden="true"` on decorative SVG icons.
- **WHEN** a `<button>` is used for UI actions (non-form-submit), **THE SYSTEM SHALL** explicitly declare `type="button"` (or `type="submit"` inside forms).

### REQ-4: Automated Regression Enforcement
- **THE SYSTEM SHALL** maintain an automated Vitest policy suite (`src/test/links-and-cursor-policy.test.ts`) scanning all `.tsx` and `.css` source files so any violation of REQ-1, REQ-2, or REQ-3 fails CI (`pnpm test`) before deployment.
