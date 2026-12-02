# Specification: Phase 1 Audit Remediation (Legal Notice, EU AI Act Art. 50, RFC 9116 security.txt, B2B Positioning & 1-Click Direct Contacts)

- **Feature Slug:** `phase1-audit-remediation`
- **Status:** In Implementation (Phase 1 of 3)
- **Locales Covered:** `en`, `ua`, `es`, `de` (100% dictionary key parity)
- **Regulatory Scope:** Spanish LSSI-CE Art. 10 (transitional pre-`alta` Option B), EU AI Act Regulation (EU) 2024/1689 Art. 50(1), RGPD / LOPDGDD, RFC 9116 (`security.txt`), WCAG 2.2 AA / EAA 2026
- **Last Updated:** 2026-12-02

---

## 1. Problem Statement & Phase 1 Scope

Following a deep technical, legal, and commercial audit of `https://www.yusupovartur.com`, six zero-dependency improvements were approved for **Phase 1**:

1. **Dedicated Transitional Legal Notice (`/[locale]/legal-notice` - Option B):** Provide a 1-click footer link (`Legal Notice` / `Aviso Legal` / `Impressum` / `Юридична інформація`) with honest pre-`alta` status disclosure, `robots: { index: false, follow: true }`, and zero fabricated fiscal identifiers (ready to flip `LEGAL_CONFIG.enableFiscalAvisoLegal` to Option C on `alta` day).
2. **EU AI Act Article 50(1) Transparency:** Guarantee persistent, unmistakable disclosure that users are interacting with an automated AI system (not a human) across `ChatModal.tsx`, embedded `Contact.tsx` console, contextual project chat, `X-Chat-Metadata` / `X-AI-Interaction` HTTP headers, and `Privacy Policy`.
3. **RFC 9116 `/.well-known/security.txt`:** Publish a standards-compliant vulnerability disclosure manifest using HTTPS contact/policy URLs (preserving zero raw email exposure in Git).
4. **Honest Pre-Alta Footer & Policy Wording:** Soften `footer.legalNotice` across all 4 locales and `SECURITY.md` so the site does not imply active `autónomo` invoicing prior to formal registration.
5. **High-LTV B2B Positioning & Transparent Scope/Pricing Model (Zero Hardcoded Prices):** Replace low-ticket micro-niche examples (`carpintero en Sevilla`, `woodworking`, `workshops`, `talleres`, `майстерні`, `Handwerk`) with B2B SaaS, private clinics, e-commerce brands, and consulting/legal firms, plus add a structured **"How Scope & Pricing Work"** card in `B2bServices.tsx`.
6. **1-Click Direct Contact Actions (Zero-Leak Base64 Preserved):** Eliminate the 2-tap mobile friction on Email, WhatsApp, and Telegram cards in `Contact.tsx` so the first tap decodes Base64 in memory, reveals the handle on the card, and immediately launches the target channel (`mailto:`, `wa.me`, `t.me`).

---

## 2. Acceptance Criteria (EARS Syntax)

- **REQ-1 (Legal Notice Route):** WHEN a visitor navigates to `/en/legal-notice`, `/es/legal-notice`, `/de/legal-notice`, or `/ua/legal-notice` (or clicks the 1-click footer link), THE SYSTEM SHALL render the localized Legal Notice (`Legal Notice` / `Aviso Legal` / `Impressum` / `Юридична інформація`) with `noindex, follow` metadata and honest pre-`alta` portfolio status.
- **REQ-2 (AI Act Art. 50 UI):** WHEN a visitor opens `ChatModal` (default, restored session, `?chat=estimator`, or project context mode) or views the embedded `Contact` console, THE SYSTEM SHALL display a persistent, non-dismissible `AiDisclosureNotice` (`role="note"`) and explicit AI identification in the welcome message across all 4 locales.
- **REQ-3 (AI Act Art. 50 API):** WHEN a client sends `POST /api/chat`, THE SYSTEM SHALL include `X-AI-Interaction: true` and `"aiDisclosure": true` inside `X-Chat-Metadata`.
- **REQ-4 (RFC 9116 security.txt):** WHEN a security researcher requests `/.well-known/security.txt`, THE SYSTEM SHALL return HTTP 200 `text/plain` with valid `Contact:`, `Expires:`, `Preferred-Languages:`, `Canonical:`, and `Policy:` fields containing zero raw email addresses.
- **REQ-5 (Footer & Positioning):** THE SYSTEM SHALL contain zero references to `carpintero`, `carpinterías`, `woodworking`, or active EU invoicing claims in `src/locales/{en,ua,es,de}.ts`, and SHALL render a 4-locale **"How Scope & Pricing Work"** transparency block in `B2bServices.tsx`.
- **REQ-6 (1-Click Contacts):** WHEN a user clicks Email, Phone/WhatsApp, or Telegram in `Contact.tsx`, THE SYSTEM SHALL decode Base64 on demand and trigger the external channel on the first click while passing all `contact-leak` and `contacts` security tests.
