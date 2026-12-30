import type { BlogPost } from '../types'

export const laboralcvEspanaArchitecturePost: BlogPost = {
  slug: 'laboralcv-espana-zero-knowledge-ats-nextjs-16',
  title: {
    en: 'LaboralCV España Architecture: Zero-Knowledge ATS Studio, PII Pseudonymization & 320 SSG Pages in Next.js 16',
    ua: 'Архітектура LaboralCV España: Zero-Knowledge ATS-студія, псевдонімізація PII та 320 SSG-сторінок на Next.js 16',
    es: 'Arquitectura de LaboralCV España: Estudio ATS Zero-Knowledge, Seudonimización PII y 320 Páginas SSG en Next.js 16',
    de: 'LaboralCV España Architektur: Zero-Knowledge-ATS-Studio, PII-Pseudonymisierung & 320 SSG-Seiten in Next.js 16',
  },
  description: {
    en: 'How I engineered LaboralCV España solo with Next.js 16.4, React 19.3, TypeScript 6, client-side PII pseudonymization before Gemini AI, linear React-PDF/DOCX generation, Upstash Redis Lua passes, 9 Spain 2026/2027 labor calculators, a Chrome MV3 extension, and 397 Vitest tests.',
    ua: 'Як я solo спроєктував LaboralCV España на Next.js 16.4, React 19.3 і TypeScript 6 із клієнтською псевдонімізацією PII перед Gemini AI, лінійним експортом React-PDF/DOCX, атомарними Upstash Redis Lua-доступами, 9 калькуляторами Іспанії 2026/2027, Chrome MV3 розширенням і 397 тестами Vitest.',
    es: 'Cómo diseñé LaboralCV España en solitario con Next.js 16.4, React 19.3 y TypeScript 6: seudonimización PII en cliente antes de Gemini AI, PDF/DOCX monocolumna verificados, pases en Upstash Redis con Lua, 9 calculadoras laborales 2026/2027, extensión Chrome MV3 y 397 tests.',
    de: 'Wie ich LaboralCV España solo mit Next.js 16.4, React 19.3 und TypeScript 6 entwickelte: clientseitige PII-Pseudonymisierung vor Gemini AI, lineare React-PDF-/DOCX-Ausgabe, Upstash Redis Lua-Pässe, 9 spanische 2026/2027-Rechner, Chrome-MV3-Erweiterung und 397 Vitest-Tests.',
  },
  date: '2026-12-30',
  readTime: {
    en: '10 min read',
    ua: '10 хв читання',
    es: '10 min de lectura',
    de: '10 Min. Lesezeit',
  },
  category: 'architecture',
  categoryLabel: {
    en: 'Zero-Knowledge Architecture',
    ua: 'Zero-Knowledge архітектура',
    es: 'Arquitectura Zero-Knowledge',
    de: 'Zero-Knowledge-Architektur',
  },
  tags: [
    'Next.js 16',
    'React 19',
    'TypeScript 6',
    'Zero-Knowledge',
    'GDPR',
    'Upstash Redis',
    'Chrome Extension MV3',
    'Stripe',
    'Gemini AI',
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
  coverImage: '/Portfolio/images/blog/cover-laboralcv-espana-architecture.svg',
  isProjectDeepDive: true,
  appliedProjects: [
    {
      projectId: 29200,
      slug: 'laboralcv-espana',
      name: 'LaboralCV España',
      note: {
        en: 'Runs live at laboralcv.com (Web v1.0.4 + Chrome Web Store MV3 v1.0.2): 320 SSG pages across 5 locales, 0 PII stored on server, 9 Spain 2026/2027 calculators, and 397/397 passing tests.',
        ua: 'Працює на laboralcv.com (Web v1.0.4 + Chrome Web Store MV3 v1.0.2): 320 SSG-сторінок на 5 мовах, 0 PII на сервері, 9 калькуляторів Іспанії 2026/2027 та 397/397 успішних тестів.',
        es: 'Opera en laboralcv.com (Web v1.0.4 + Chrome Web Store MV3 v1.0.2): 320 páginas SSG en 5 idiomas, 0 PII en servidor, 9 calculadoras España 2026/2027 y 397/397 tests superados.',
        de: 'Läuft live auf laboralcv.com (Web v1.0.4 + Chrome Web Store MV3 v1.0.2): 320 SSG-Seiten in 5 Sprachen, 0 serverseitig gespeicherte PII, 9 Spanien-Rechner 2026/2027 und 397/397 bestandene Tests.',
      },
    },
  ],
  tldr: {
    en: [
      'I built LaboralCV España solo with a Spec-Driven AI workflow on Next.js 16.4, React 19.3, and TypeScript 6 to eliminate two-column ATS rejections (Factorial HR, Bizneo HR, InfoJobs) and recurring resume-builder subscription traps.',
      'Zero-Knowledge privacy by design: candidate CVs stay 100% client-side in localStorage with .json backups and Safari ITP persistence guards, while a client PII pseudonymizer masks names, DNI/NIE, emails, and phones before stateless Gemini AI adaptation.',
      '6 strictly linear single-column @react-pdf/renderer templates plus ETT-ready DOCX and Europass JSON exports are validated by 397 Vitest tests (85 suites) including automated pdf-parse text-stream linearity checks.',
      'Paid one-time passes flow via Stripe Managed Payments (MoR) and Upstash Redis atomic Lua scripts (CONSUME_CREDIT_LUA), paired with 9 free 2026/2027 Spanish labor/tax calculators, 320 SSG pages across 5 locales, and a live Chrome Web Store MV3 extension.',
    ],
    ua: [
      'Я створив LaboralCV España solo з Spec-Driven AI workflow на Next.js 16.4, React 19.3 і TypeScript 6, щоб усунути відхилення двоколонкових резюме іспанськими ATS (Factorial HR, Bizneo HR, InfoJobs) і приховані підписки конструкторів CV.',
      'Zero-Knowledge приватність за замовчуванням: резюме зберігаються виключно в браузерному localStorage із .json-бекапами та захистом від Safari ITP, а клієнтський псевдонімізатор маскує імена, DNI/NIE, email і телефони перед викликом Gemini AI.',
      '6 суворо лінійних одноколонкових шаблонів @react-pdf/renderer, DOCX для ETT і Europass JSON перевіряються 397 тестами Vitest (85 сьютів), включно з автоперевіркою порядку текстового потоку через pdf-parse.',
      'Разові доступи працюють через Stripe Managed Payments (MoR) та атомарні Lua-скрипти Upstash Redis, доповнені 9 безкоштовними калькуляторами Іспанії 2026/2027, 320 SSG-сторінками на 5 мовах і Chrome MV3 розширенням.',
    ],
    es: [
      'Construí LaboralCV España en solitario con un flujo Spec-Driven AI sobre Next.js 16.4, React 19.3 y TypeScript 6 para eliminar rechazos ATS de currículums en dos columnas (Factorial HR, Bizneo HR, InfoJobs) y suscripciones ocultas.',
      'Privacidad Zero-Knowledge por diseño: los CV permanecen 100% en el navegador (localStorage con copias .json y protección Safari ITP), y un seudonimizador cliente oculta nombres, DNI/NIE, correos y teléfonos antes de llamar a Gemini AI.',
      '6 plantillas monocolumna en @react-pdf/renderer, DOCX para ETT y Europass JSON se verifican con 397 tests en Vitest (85 suites) incluyendo comprobación automática de linealidad del flujo de texto con pdf-parse.',
      'Los pases únicos operan con Stripe Managed Payments (MoR) y scripts Lua atómicos en Upstash Redis, junto a 9 calculadoras laborales/fiscales 2026/2027, 320 páginas SSG en 5 idiomas y una extensión Chrome MV3 publicada.',
    ],
    de: [
      'Ich habe LaboralCV España solo im Spec-Driven-AI-Workflow auf Next.js 16.4, React 19.3 und TypeScript 6 entwickelt, um ATS-Ablehnungen mehrspaltiger Lebensläufe (Factorial HR, Bizneo HR, InfoJobs) und Abo-Fallen zu beseitigen.',
      'Zero-Knowledge-Datenschutz ab Werk: Bewerbungsdaten bleiben zu 100% lokal im Browser (localStorage mit .json-Backup und Safari-ITP-Schutz), während ein Client-Pseudonymisierer Namen, DNI/NIE, E-Mails und Telefonnummern vor Gemini AI maskiert.',
      '6 streng lineare einspaltige @react-pdf/renderer-Vorlagen sowie ETT-DOCX- und Europass-JSON-Exporte werden durch 397 Vitest-Tests (85 Suites) samt automatischer pdf-parse-Textstromprüfung abgesichert.',
      'Einmalpässe laufen über Stripe Managed Payments (MoR) und atomare Upstash-Redis-Lua-Skripte, ergänzt durch 9 spanische 2026/2027-Rechner, 320 SSG-Seiten in 5 Sprachen und eine veröffentlichte Chrome-MV3-Erweiterung.',
    ],
  },
  content: {
    en: `## 1. Architectural Decision Matrix: Zero-Knowledge HRTech vs Legacy SaaS Builders

Legacy resume builders in Europe follow the same playbook: force account creation, store sensitive candidate CVs and passport photos in a central database, render two-column Canva-style layouts that scramble inside Spanish ATS parsers (**Factorial HR**, **Bizneo HR**, **InfoJobs**), and lock downloads behind recurring subscriptions. When I built **[LaboralCV España](https://www.laboralcv.com/)** solo on **Next.js 16.4**, **React 19.3**, and **TypeScript 6**, I inverted every one of those defaults.

| Architectural Dimension | LaboralCV España (Zero-Knowledge) | Legacy Cloud CV SaaS | Engineering Trade-off |
| :--- | :--- | :--- | :--- |
| **Candidate Data Storage** | 100% browser \`localStorage\` + \`.json\` backup + \`navigator.storage.persist()\` | Central PostgreSQL / S3 storing PII and photos | Zero server PII liability under GDPR/LOPDGDD; requires explicit Safari 7-day ITP mitigation |
| **AI Tailoring Privacy** | Client-side \`pseudonymizer.ts\` masks PII before stateless \`/api/cv/adapt\` (Gemini) | Raw resume text sent to LLM endpoints and logged | Aligned with CJEU C-413/23 P and AEPD minimization; zero server transcript retention |
| **ATS PDF Integrity** | 6 linear single-column \`@react-pdf/renderer\` templates + \`pdf-parse\` Vitest tests | Two-column visual templates with floating text boxes | Guarantees exact reading order (Profile -> Experience -> Education -> Skills -> Languages) |
| **Monetization & Quota** | Stripe Managed Payments (MoR) one-time passes + Upstash Redis Lua \`CONSUME_CREDIT_LUA\` | Recurring subscriptions + user-account billing tables | Full TRLGDCU Art. 103.m compliance and atomic credit safety without user databases |
| **Organic Acquisition** | 9 free Spain 2026/2027 calculators + 320 SSG pages (5 locales) + Chrome MV3 extension | Paid ad funnels only | High-intent Spanish SEO/GEO moat with official BOE/SEPE/AEAT citations |

---

## 2. Zero-Knowledge Local-First Vault & Client-Side PII Pseudonymization

Eliminating user accounts removes the single largest GDPR/AEPD attack surface in HRTech: a breached resume table containing DNI/NIE numbers, home addresses, and biometric photos.

1. **Client Vault & Safari ITP Guard:** All CV drafts, version snapshots, and SEPE *Acuerdo de Actividad* application logs persist inside browser \`localStorage\`, validated by **Zod v4** schemas. Because Safari/iOS WebKit ITP can evict script-writable storage after 7 days of inactivity, I paired automatic \`.json\` backup/restore with \`navigator.storage.persist()\` prompts and PWA manifest installation.
2. **100% Client-Side 35x45 mm Photo Cropper:** Spanish candidates often need a classic *foto carnet*. Rather than uploading face biometrics to a server, an **HTML5 Canvas** cropper processes the 35x45 mm portrait locally in browser memory.
3. **PII Pseudonymization Before Gemini AI:** Before \`POST /api/cv/adapt\` ever leaves the browser, \`pseudonymizer.ts\` replaces full names, email addresses, phone numbers, and personal URLs with deterministic placeholders, sends only anonymized career text to **Google Gemini**, and restores identifiers locally on return. Simultaneously, the public scanner (\`/analizador-ats\`) flags AEPD privacy leaks (DNI/NIE, exact street address, age, marital status).
4. **EU AI Act Art. 50 Without Recruiter-Facing Watermarks:** To satisfy Article 50 transparency without penalizing candidates in ATS screening, AI provenance is embedded inside machine-readable PDF \`Producer\` metadata, in-editor disclosures, and \`/transparencia-ia\`, keeping the visible A4 layout spotless.

---

## 3. Linear Single-Column PDF/DOCX Engine Verified by Automated Text-Stream Tests

Spanish recruiters rely heavily on **Factorial HR**, **Bizneo HR**, **InfoJobs**, and staffing agencies (ETTs) that demand clean Word \`.docx\` or strictly linear PDFs.

- **Stateless Binary Streaming:** 15 stateless Next.js App Router API routes (\`/api/cv/generate-pdf\`, \`/generate-carta-pdf\`, \`/crm/generate-sepe-pdf\`, \`/calculators/export-pdf\`) stream ephemeral binaries via \`@react-pdf/renderer\` 4.9.0 with immediate memory release and zero disk persistence, complemented by a custom ATS \`.docx\` builder and **Europass JSON v3** exporter.
- **Automated PDF Reading-Order Assertions:** Inside the **397-test Vitest 5 suite (85 suites)**, integration specs invoke \`pdf-parse\` 2.4.5 on rendered PDF buffers to verify that section offsets appear in strict top-to-bottom order (\`Profile -> Experience -> Education -> Skills -> Languages\`) with zero interleaved columns and zero leaked DNI/address tokens.

---

## 4. Stateless Payments (Stripe MoR + Upstash Redis Lua) & Chrome Extension MV3

Running paid AI passes without a central user database required atomic, abuse-proof quota state:

- **Stripe Managed Payments (Link, LLC MoR) + TRLGDCU Art. 103.m:** Checkout (\`/api/checkout/*\`) uses transparent one-time passes (4.99 EUR / 6.99 EUR / 9.99 EUR) with dual Spanish consumer-law digital-withdrawal consent checkboxes, signed webhook verification, and **Resend** magic-link pass recovery across devices.
- **Atomic Redis Lua Credit Consumption:** Anonymous pass tokens live in **Upstash Redis** with strict TTLs (14/37/97 days for passes; 1-24h for salted SHA-256 IP rate limits via \`@upstash/ratelimit\`). Credits are decremented atomically through \`CONSUME_CREDIT_LUA\`, preventing race conditions under concurrent requests.
- **Chrome Web Store Extension (MV3 v1.0.2):** The published extension (\`lfdokdddnmbadhifcakabkelenfgeobc\`) injects a **Shadow DOM** floating button onto InfoJobs, LinkedIn Jobs, and Indeed España, transferring job descriptions into LaboralCV through ephemeral \`sessionStorage\` with user-selection and \`<main>\` DOM fallbacks.

---

## 5. Spain 2026/2027 Statutory Calculators, 320 SSG Pages & GEO Moat

Surrounding the studio are **9 free calculators** audited against late-2026 Spanish statutes:

- **Gross-to-Net Salary 2026 (\`/salarios\`):** 17 Autonomous Communities, 12 vs 14 *pagas*, 6.50% employee SS (incl. 0.15% MEI), and 2026 *Cuota de Solidaridad* above 61,214.40 EUR.
- **Autónomos RETA 2026 & RDL 43/2026 (\`/autonomos\`):** All 15 RETA brackets at 31.50% (Orden PJC/297/2026 incl. 0.90% MEI), real Tarifa Plana (88.56 EUR), RDL 43/2026 10% (3,000 EUR cap) deduction, and quarterly Modelo 303/130.
- **Finiquito, Paro SEPE, Ley Beckham & MECES Homologación:** Severance (33/45/20/12 days, Art. 7.e LIRPF 180,000 EUR cap), 70%/60% SEPE IPREM caps, Art. 93 LIRPF 24% break-even, and RD 1074/2026 degree homologación (Tasa 107 / Tasa 790-079).

Combined with \`next-intl\` 4.14.9 across **5 locales** (\`es\`, \`en\`, \`ca\`, \`ru\`, \`uk\`), **28 Git-backed MDX guides**, **320 SSG pages**, SSR HTML benchmark tables, official BOE/SEPE/AEAT/AEPD JSON-LD citations, and \`/llms.txt\` + \`/llms-full.txt\`, the platform turns statutory utility into compounding SEO and GEO discovery - guarded by an automated Git \`pre-push\` hook (\`tsc --noEmit && eslint src && vitest run\`).`,

    ua: `## 1. Архітектурна матриця рішень: Zero-Knowledge HRTech проти традиційних SaaS-конструкторів

Більшість європейських конструкторів резюме працюють за однаковим сценарієм: примусова реєстрація, збереження чутливих CV і фото в центральній БД, двоколонкові графічні макети, які ламаються в іспанських ATS-парсерах (**Factorial HR**, **Bizneo HR**, **InfoJobs**), і приховані щомісячні списання. Проєктуючи **[LaboralCV España](https://www.laboralcv.com/)** solo на **Next.js 16.4**, **React 19.3** та **TypeScript 6**, я змінив кожен із цих принципів.

| Архітектурний вимір | LaboralCV España (Zero-Knowledge) | Класичні хмарні CV SaaS | Інженерний компроміс |
| :--- | :--- | :--- | :--- |
| **Зберігання даних кандидата** | 100% браузерний \`localStorage\` + \`.json\`-бекап + \`navigator.storage.persist()\` | Центральні PostgreSQL / S3 із PII та фото | Нульове зберігання PII на сервері за GDPR/LOPDGDD; потрібен явний захист від 7-денного Safari ITP |
| **Приватність AI-адаптації** | Клієнтський \`pseudonymizer.ts\` маскує PII до stateless \`/api/cv/adapt\` (Gemini) | Сирий текст резюме відправляється та логується в LLM | Відповідність CJEU C-413/23 P та мінімізації AEPD; нуль збережених транскриптів |
| **ATS-якість PDF** | 6 лінійних одноколонкових шаблонів \`@react-pdf/renderer\` + тести \`pdf-parse\` | Двоколонкові візуальні шаблони з плаваючими блоками | Гарантований порядок читання (Profile -> Experience -> Education -> Skills -> Languages) |
| **Монетизація та квоти** | Разові доступи Stripe Managed Payments (MoR) + Upstash Redis Lua \`CONSUME_CREDIT_LUA\` | Регулярні підписки та білінг-таблиці акаунтів | Повна відповідність TRLGDCU Art. 103.m та атомарне списання кредитів без бази юзерів |
| **Органічне залучення** | 9 безкоштовних калькуляторів Іспанії 2026/2027 + 320 SSG-сторінок (5 мов) + Chrome MV3 | Лише платна реклама | Стійкий SEO/GEO-рів із офіційними посиланнями BOE/SEPE/AEAT |

---

## 2. Локальне Zero-Knowledge сховище та клієнтська псевдонімізація PII

Відмова від облікових записів усуває головний ризик витоку в HRTech - злам бази резюме з номерами DNI/NIE, домашніми адресами та фотографіями.

1. **Клієнтське сховище та захист від Safari ITP:** Усі чернетки CV, версії та журнал активності SEPE (*Acuerdo de Actividad*) зберігаються виключно в \`localStorage\` із валідацією **Zod v4**. Оскільки Safari/iOS WebKit ITP може очищати сховище через 7 днів неактивності, я додав експорт/імпорт \`.json\`, запити \`navigator.storage.persist()\` та PWA-маніфест.
2. **100% локальний кропер фото 35x45 мм:** Іспанський формат *foto carnet* обрізається через **HTML5 Canvas** прямо в пам'яті браузера без передачі біометрії на сервер.
3. **Псевдонімізація перед Gemini AI:** Перед викликом \`POST /api/cv/adapt\` модуль \`pseudonymizer.ts\` замінює ПІБ, email, телефон і посилання на детерміновані токени, надсилає в **Google Gemini** лише знеособлений професійний досвід і відновлює контакти локально. Публічний сканер (\`/analizador-ats\`) паралельно виявляє витоки AEPD/RGPD (DNI/NIE, точна адреса, вік, сімейний стан).
4. **EU AI Act ст. 50 без водяних знаків для рекрутерів:** Машиночитані метадані AI записуються у поле \`Producer\` PDF, інтерфейс редактора та сторінку \`/transparencia-ia\`, залишаючи сам A4-документ чистим для найму.

---

## 3. Лінійний PDF/DOCX-рушій із автоматичною перевіркою текстового потоку

Іспанські компанії на **Factorial HR**, **Bizneo HR**, **InfoJobs** та кадрові агентства ETT вимагають чистий Word \`.docx\` або суворо лінійний PDF.

- **Stateless-стрімінг файлів:** 15 stateless API-маршрутів Next.js App Router (\`/api/cv/generate-pdf\`, \`/generate-carta-pdf\`, \`/crm/generate-sepe-pdf\`, \`/calculators/export-pdf\`) формують PDF на \`@react-pdf/renderer\` 4.9.0 у пам'яті з миттєвим звільненням ресурсів без запису на диск; поруч працюють кастомний ATS \`.docx\`-генератор і експортер **Europass JSON v3**.
- **Автотести порядку читання PDF:** У наборі з **397 тестів Vitest 5 (85 сьютів)** інтеграційні спеки розбирають згенерований PDF через \`pdf-parse\` 2.4.5 і перевіряють сувору послідовність секцій зверху вниз без переплутування колонок і витоків DNI.

---

## 4. Stateless-оплати (Stripe MoR + Upstash Redis Lua) та Chrome Extension MV3

Щоб реалізувати разові AI-пакети без центральної бази користувачів, я вибудував атомарний контур квот:

- **Stripe Managed Payments (Link, LLC MoR) та TRLGDCU Art. 103.m:** Оплата разових доступів (4.99 EUR / 6.99 EUR / 9.99 EUR) у \`/api/checkout/*\` включає подвійні чекбокси відмови від повернення цифрового контенту за правом Іспанії, підписані вебхуки та відновлення доступу між пристроями через **Resend**.
- **Атомарні Lua-скрипти Upstash Redis:** Анонімні токени зберігаються в **Upstash Redis** із жорсткими TTL (14/37/97 днів для доступів; 1-24 год для rate limiting на солених SHA-256 IP-хешах через \`@upstash/ratelimit\`). Списання кредитів виконується атомарно через \`CONSUME_CREDIT_LUA\`.
- **Chrome-розширення (MV3 v1.0.2):** Опубліковане в Chrome Web Store (\`lfdokdddnmbadhifcakabkelenfgeobc\`) розширення додає кнопку в **Shadow DOM** на InfoJobs, LinkedIn Jobs та Indeed España і передає опис вакансії в LaboralCV через тимчасовий \`sessionStorage\` із фолбеком за виділеним текстом.

---

## 5. Калькулятори законодавства Іспанії 2026/2027, 320 SSG-сторінок і GEO

Довкола редактора працюють **9 безкоштовних калькуляторів**, звірених із нормами Іспанії наприкінці 2026 року:

- **Зарплата брутто-нетто 2026 (\`/salarios\`):** 17 автономій, 12 проти 14 *pagas*, 6.50% SS (з 0.15% MEI) і *Cuota de Solidaridad* понад 61 214,40 EUR.
- **Autónomos RETA 2026 та RDL 43/2026 (\`/autonomos\`):** Усі 15 діапазонів RETA за 31.50% (Orden PJC/297/2026 із 0.90% MEI), реальна Tarifa Plana (88,56 EUR), вирахування 10% (ліміт 3 000 EUR) за RDL 43/2026 та квартальні Modelo 303/130.
- **Finiquito, Paro SEPE, Ley Beckham і омологація MECES:** Розрахунки вихідної допомоги (33/45/20/12 днів, ліміт 180 000 EUR за ст. 7.e LIRPF), ліміти IPREM у SEPE, 24% Ley Beckham і новий указ RD 1074/2026 (Tasa 107 / Tasa 790-079).

Разом із \`next-intl\` 4.14.9 на **5 мовах** (\`es\`, \`en\`, \`ca\`, \`ru\`, \`uk\`), **28 MDX-гайдами**, **320 SSG-сторінками**, SSR-таблицями порівнянь, JSON-LD із посиланнями BOE/SEPE/AEAT/AEPD та \`/llms.txt\` + \`/llms-full.txt\` проєкт поєднує практичну користь із високою SEO/GEO-видимістю під захистом \`pre-push\` хука (\`tsc --noEmit && eslint src && vitest run\`).`,

    es: `## 1. Matriz de Decisiones de Arquitectura: HRTech Zero-Knowledge frente a SaaS Tradicionales

La mayoría de los creadores de CV en Europa siguen el mismo patrón: registro obligatorio, almacenamiento centralizado de currículums y fotos personales, plantillas gráficas en dos columnas que fallan en los sistemas ATS de España (**Factorial HR**, **Bizneo HR**, **InfoJobs**) y suscripciones recurrentes ocultas. Al diseñar **[LaboralCV España](https://www.laboralcv.com/)** en solitario sobre **Next.js 16.4**, **React 19.3** y **TypeScript 6**, invertí cada una de esas decisiones.

| Dimensión Arquitectónica | LaboralCV España (Zero-Knowledge) | SaaS de CV Tradicional | Compromiso de Ingeniería |
| :--- | :--- | :--- | :--- |
| **Almacenamiento del CV** | 100% \`localStorage\` + respaldo \`.json\` + \`navigator.storage.persist()\` | PostgreSQL / S3 central con PII y fotos | Cero PII en servidor bajo RGPD/LOPDGDD; requiere mitigación explícita frente a Safari ITP (7 días) |
| **Privacidad en IA** | \`pseudonymizer.ts\` en cliente oculta PII antes de \`/api/cv/adapt\` (Gemini) | Texto completo enviado y registrado en LLM | Alineado con STJUE C-413/23 P y minimización AEPD; cero historial en servidor |
| **Fiabilidad ATS del PDF** | 6 plantillas monocolumna \`@react-pdf/renderer\` + tests \`pdf-parse\` | Plantillas multicolumna con cajas flotantes | Garantiza orden lineal exacto (Perfil -> Experiencia -> Formación -> Habilidades -> Idiomas) |
| **Pagos y Cuotas** | Pases únicos Stripe Managed Payments (MoR) + Upstash Redis Lua \`CONSUME_CREDIT_LUA\` | Suscripciones recurrentes y tablas de usuarios | Cumplimiento TRLGDCU Art. 103.m y consumo atómico sin base de datos de cuentas |
| **Captación Orgánica** | 9 calculadoras gratuitas España 2026/2027 + 320 páginas SSG (5 idiomas) + Chrome MV3 | Solo tráfico de pago | Foso SEO/GEO de alta intención con citas oficiales de BOE, SEPE y AEAT |

---

## 2. Bóveda Local-First Zero-Knowledge y Seudonimización PII en Cliente

Eliminar cuentas de usuario suprime el mayor vector de riesgo RGPD/AEPD en HRTech: una filtración de currículums con DNI/NIE, direcciones postales y fotografías biométricas.

1. **Almacenamiento en Navegador y Protección Safari ITP:** Los borradores de CV, instantáneas y el registro de *Acuerdo de Actividad* para el SEPE se guardan en \`localStorage\` validados con **Zod v4**. Para mitigar el borrado ITP de Safari/iOS a los 7 días, integré respaldo/restauración \`.json\`, solicitud de \`navigator.storage.persist()\` y manifiesto PWA.
2. **Recorte Local de Foto Carnet 35x45 mm:** Un recortador en **HTML5 Canvas** procesa la foto española de 35x45 mm en la memoria del navegador sin subir biometría a ningún servidor.
3. **Seudonimización Antes de Gemini AI:** Antes de enviar \`POST /api/cv/adapt\`, \`pseudonymizer.ts\` sustituye nombre, correo, teléfono y URLs por marcadores deterministas, envía únicamente el historial anonimizado a **Google Gemini** y restaura los datos localmente. Además, \`/analizador-ats\` alerta de fugas AEPD/RGPD (DNI/NIE, dirección exacta, edad, estado civil).
4. **EU AI Act Art. 50 sin Marcas de Agua Visibles:** La trazabilidad de IA se incrusta en los metadatos \`Producer\` del PDF, avisos en el editor y \`/transparencia-ia\`, manteniendo el documento limpio para los reclutadores.

---

## 3. Motor PDF/DOCX Monocolumna Validado con Tests de Flujo de Texto

Las empresas españolas que operan **Factorial HR**, **Bizneo HR**, **InfoJobs** y las ETT exigen archivos Word \`.docx\` limpios o PDF estrictamente lineales.

- **Streaming Binario Sin Estado:** 15 rutas API stateless de Next.js App Router (\`/api/cv/generate-pdf\`, \`/generate-carta-pdf\`, \`/crm/generate-sepe-pdf\`, \`/calculators/export-pdf\`) generan binarios efímeros con \`@react-pdf/renderer\` 4.9.0 liberando memoria al instante, junto a un generador ATS \`.docx\` y exportador **Europass JSON v3**.
- **Verificación Programática de Linealidad:** Dentro de los **397 tests de Vitest 5 (85 suites)**, las pruebas de integración ejecutan \`pdf-parse\` 2.4.5 sobre los PDF reales para comprobar el orden estricto de secciones de arriba abajo y la ausencia de columnas mezcladas o fugas de DNI.

---

## 4. Pases Únicos (Stripe MoR + Upstash Redis Lua) y Extensión Chrome MV3

Operar pases de pago sin base de datos de usuarios exige atomicidad criptográfica:

- **Stripe Managed Payments (Link, LLC MoR) y TRLGDCU Art. 103.m:** Los pases únicos (4,99 EUR / 6,99 EUR / 9,99 EUR) en \`/api/checkout/*\` aplican doble casilla de consentimiento de desistimiento digital, webhooks firmados y recuperación de pase entre dispositivos mediante **Resend**.
- **Consumo Atómico con Lua en Upstash Redis:** Los tokens anónimos viven en **Upstash Redis** con TTL estrictos (14/37/97 días; 1-24 h para límites de tasa con hashes IP SHA-256 en \`@upstash/ratelimit\`) y descuento atómico mediante \`CONSUME_CREDIT_LUA\`.
- **Extensión Chrome Web Store (MV3 v1.0.2):** Publicada con ID \`lfdokdddnmbadhifcakabkelenfgeobc\`, inyecta un botón en **Shadow DOM** en InfoJobs, LinkedIn Jobs e Indeed España para enviar ofertas a LaboralCV mediante \`sessionStorage\` efímero con respaldo por texto seleccionado.

---

## 5. Calculadoras Legales España 2026/2027, 320 Páginas SSG y Estrategia GEO

Rodeando el editor operan **9 calculadoras gratuitas** auditadas frente a la normativa española vigente a cierre de 2026:

- **Salario Bruto a Neto 2026 (\`/salarios\`):** 17 Comunidades Autónomas, 12 frente a 14 pagas, 6,50% SS (incl. 0,15% MEI) y *Cuota de Solidaridad* por encima de 61.214,40 EUR.
- **Autónomos RETA 2026 y RDL 43/2026 (\`/autonomos\`):** Los 15 tramos RETA al 31,50% (Orden PJC/297/2026 incl. 0,90% MEI), Tarifa Plana real (88,56 EUR), deducción del 10% (tope 3.000 EUR) del RDL 43/2026 y modelos trimestrales 303/130.
- **Finiquito, Paro SEPE, Ley Beckham y Homologación MECES:** Indemnizaciones (33/45/20/12 días, exención art. 7.e LIRPF hasta 180.000 EUR), topes IPREM SEPE, punto de equilibrio del 24% en Ley Beckham y el nuevo RD 1074/2026 (Tasa 107 / Tasa 790-079).

Con \`next-intl\` 4.14.9 en **5 idiomas** (\`es\`, \`en\`, \`ca\`, \`ru\`, \`uk\`), **28 guías MDX**, **320 páginas SSG**, tablas HTML SSR, citas oficiales en JSON-LD y \`/llms.txt\` + \`/llms-full.txt\`, la plataforma convierte utilidad legal en posicionamiento SEO y GEO sostenible, protegido por un hook Git \`pre-push\` (\`tsc --noEmit && eslint src && vitest run\`).`,

    de: `## 1. Architektur-Entscheidungsmatrix: Zero-Knowledge HRTech vs. klassische Lebenslauf-SaaS

Herkömmliche Lebenslauf-Tools in Europa folgen meist demselben Muster: Registrierungszwang, zentrale Speicherung sensibler Bewerbungsdaten und Passfotos, zweispaltige Canva-Layouts, die in spanischen ATS-Parsern (**Factorial HR**, **Bizneo HR**, **InfoJobs**) durcheinandergeraten, sowie Abo-Fallen. Als ich **[LaboralCV España](https://www.laboralcv.com/)** solo auf **Next.js 16.4**, **React 19.3** und **TypeScript 6** entwickelte, kehrte ich jedes dieser Muster um.

| Architektur-Dimension | LaboralCV España (Zero-Knowledge) | Klassisches Cloud-CV-SaaS | Engineering-Abwägung |
| :--- | :--- | :--- | :--- |
| **Datenspeicherung** | 100% Browser-\`localStorage\` + \`.json\`-Backup + \`navigator.storage.persist()\` | Zentrale PostgreSQL-/S3-Speicherung von PII & Fotos | Null serverseitige PII-Haftung nach DSGVO/LOPDGDD; expliziter Schutz gegen Safari-ITP (7 Tage) nötig |
| **KI-Datenschutz** | Client-\`pseudonymizer.ts\` maskiert PII vor stateless \`/api/cv/adapt\` (Gemini) | Rohtexte werden an LLMs gesendet und geloggt | Konform mit EuGH C-413/23 P und AEPD-Datenminimierung; keine Server-Protokolle |
| **ATS-PDF-Integrität** | 6 lineare einspaltige \`@react-pdf/renderer\`-Vorlagen + \`pdf-parse\`-Tests | Zweispaltige Grafik-Vorlagen mit Textboxen | Garantiert exakte Lesereihenfolge (Profil -> Erfahrung -> Bildung -> Skills -> Sprachen) |
| **Bezahlung & Kontingente** | Stripe Managed Payments (MoR) Einmalpässe + Upstash Redis Lua \`CONSUME_CREDIT_LUA\` | Wiederkehrende Abos + Nutzer-Billing-Tabellen | Volle TRLGDCU-Art.-103.m-Konformität und atomare Guthabenbuchung ohne Nutzerdatenbank |
| **Organische Akquise** | 9 kostenlose Spanien-Rechner 2026/2027 + 320 SSG-Seiten (5 Sprachen) + Chrome MV3 | Nur bezahlte Werbung | Nachhaltiger SEO-/GEO-Burggraben mit amtlichen BOE-/SEPE-/AEAT-Quellen |

---

## 2. Lokaler Zero-Knowledge-Tresor & clientseitige PII-Pseudonymisierung

Der Verzicht auf Benutzerkonten beseitigt das größte DSGVO-/AEPD-Risiko im HRTech-Bereich: ein Datenleck mit DNI/NIE-Nummern, Wohnadressen und biometrischen Fotos.

1. **Browser-Tresor & Safari-ITP-Schutz:** Alle Lebenslauf-Entwürfe, Snapshots und SEPE-*Acuerdo-de-Actividad*-Protokolle liegen **Zod-v4**-validiert im \`localStorage\`. Gegen Safaris 7-Tage-ITP-Bereinigung kombiniert die App \`.json\`-Export/Import, \`navigator.storage.persist()\` und ein PWA-Manifest.
2. **100% lokaler 35x45-mm-Foto-Cropper:** Ein **HTML5-Canvas**-Werkzeug schneidet spanische Passfotos komplett im Browser-Speicher zu, ohne Biometrie an Server zu übertragen.
3. **Pseudonymisierung vor Gemini AI:** Vor \`POST /api/cv/adapt\` ersetzt \`pseudonymizer.ts\` Namen, E-Mail, Telefon und URLs durch deterministische Platzhalter, sendet nur anonymisierte Karriereinhalte an **Google Gemini** und setzt die Daten lokal wieder ein. Parallel warnt \`/analizador-ats\` vor AEPD-Datenschutzlecks (DNI/NIE, exakte Adresse, Alter, Familienstand).
4. **EU AI Act Art. 50 ohne sichtbare Wasserzeichen:** Die KI-Kennzeichnung erfolgt über maschinenlesbare PDF-\`Producer\`-Metadaten, Editor-Hinweise und \`/transparencia-ia\`, sodass der A4-Lebenslauf für Recruiter makellos bleibt.

---

## 3. Lineare Einspalten-PDF-/DOCX-Engine mit automatisierter Textstrom-Prüfung

Spanische Unternehmen mit **Factorial HR**, **Bizneo HR**, **InfoJobs** sowie Zeitarbeitsagenturen (ETTs) verlangen saubere \`.docx\`-Dateien oder streng lineare PDFs.

- **Zustandsloses Binär-Streaming:** 15 zustandslose Next.js-App-Router-API-Routen (\`/api/cv/generate-pdf\`, \`/generate-carta-pdf\`, \`/crm/generate-sepe-pdf\`, \`/calculators/export-pdf\`) streamen flüchtige PDFs über \`@react-pdf/renderer\` 4.9.0 ohne Festplattenspeicherung, ergänzt durch einen ATS-\`.docx\`-Generator und **Europass-JSON-v3**-Export.
- **Automatisierte Lesereihenfolge-Tests:** In der **397-Test-Suite mit Vitest 5 (85 Suites)** analysieren Integrationstests echte PDF-Buffer mit \`pdf-parse\` 2.4.5, um strikte Reihenfolge von oben nach unten und null DNI-/Adresslecks sicherzustellen.

---

## 4. Einmalpässe (Stripe MoR + Upstash Redis Lua) & Chrome-Erweiterung MV3

Bezahlte KI-Kontingente ohne zentrale Kontendatenbank erfordern atomare Zustandsverwaltung:

- **Stripe Managed Payments (Link, LLC MoR) & TRLGDCU Art. 103.m:** Einmalpässe (4,99 EUR / 6,99 EUR / 9,99 EUR) in \`/api/checkout/*\` erzwingen doppelte Widerrufs-Checkboxen nach spanischem Verbraucherrecht, signierte Webhooks und Geräte-Wiederherstellung per **Resend**.
- **Atomare Redis-Lua-Skripte:** Anonyme Pass-Tokens liegen mit strikten TTLs in **Upstash Redis** (14/37/97 Tage; 1-24 Std. für gesalzene SHA-256-IP-Ratelimits via \`@upstash/ratelimit\`) und buchen Guthaben atomar über \`CONSUME_CREDIT_LUA\`.
- **Chrome-Web-Store-Erweiterung (MV3 v1.0.2):** Die veröffentlichte Erweiterung (\`lfdokdddnmbadhifcakabkelenfgeobc\`) injiziert einen **Shadow-DOM**-Button auf InfoJobs, LinkedIn Jobs und Indeed España und übergibt Stellenanzeigen per flüchtigem \`sessionStorage\` samt Textauswahl-Fallback.

---

## 5. Spanische Gesetzesrechner 2026/2027, 320 SSG-Seiten & GEO-Fundament

Rund um das Studio stehen **9 kostenlose Rechner**, geprüft gegen die spanische Gesetzeslage Ende 2026:

- **Brutto-Netto-Gehalt 2026 (\`/salarios\`):** 17 Autonome Gemeinschaften, 12 vs. 14 *pagas*, 6,50% AN-Anteil (inkl. 0,15% MEI) und *Cuota de Solidaridad* ab 61.214,40 EUR.
- **Autónomos RETA 2026 & RDL 43/2026 (\`/autonomos\`):** Alle 15 RETA-Stufen bei 31,50% (Orden PJC/297/2026 inkl. 0,90% MEI), reale Tarifa Plana (88,56 EUR), 10%-Abzug (3.000 EUR Deckel) nach RDL 43/2026 sowie Quartals-Modelo 303/130.
- **Finiquito, Paro SEPE, Ley Beckham & MECES-Anerkennung:** Abfindungen (33/45/20/12 Tage, 180.000-EUR-Grenze nach Art. 7.e LIRPF), SEPE-IPREM-Deckel, 24%-Break-even der Ley Beckham und neues RD 1074/2026 (Tasa 107 / Tasa 790-079).

Zusammen mit \`next-intl\` 4.14.9 in **5 Sprachen** (\`es\`, \`en\`, \`ca\`, \`ru\`, \`uk\`), **28 MDX-Ratgebern**, **320 SSG-Seiten**, SSR-HTML-Benchmark-Tabellen, amtlichen JSON-LD-Quellen und \`/llms.txt\` + \`/llms-full.txt\` verbindet die Plattform direkten Nutzwert mit nachhaltiger SEO-/GEO-Sichtbarkeit - geschützt durch einen automatisierten Git-\`pre-push\`-Hook (\`tsc --noEmit && eslint src && vitest run\`).`,
  },
}
