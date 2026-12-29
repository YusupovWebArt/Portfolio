import type { BlogPost } from '../types'

export const migratingNextjs15To16LtsTypescript67Post: BlogPost = {
  slug: 'migrating-nextjs-15-to-16-lts-typescript-6-7-guide',
  title: {
    en: 'Upgrading Next.js 15 to 16 LTS & Preparing for TypeScript 6 / 7 (tsgo): Production Migration Checklist',
    ua: 'Міграція з Next.js 15 на 16 LTS і підготовка до TypeScript 6 / 7 (tsgo): практичний чекліст для продакшну',
    es: 'Migración de Next.js 15 a 16 LTS y preparación para TypeScript 6 / 7 (tsgo): guía práctica en producción',
    de: 'Migration von Next.js 15 auf 16 LTS & Vorbereitung auf TypeScript 6 / 7 (tsgo): Produktions-Checkliste',
  },
  description: {
    en: 'Practical production guide to migrating Next.js 15 apps before EOL onto Next.js 16.4+ LTS (Turbopack, async Request APIs, proxy.ts) and hardening strict TypeScript 6.0 codebases for the Go-native TypeScript 7.0 compiler.',
    ua: 'Практичний посібник із переведення проєктів Next.js 15 до завершення підтримки на Next.js 16.4+ LTS (Turbopack, асинхронні Request API, proxy.ts) і підготовки суворих TypeScript 6.0 кодових баз до Go-компілятора TypeScript 7.0.',
    es: 'Guía técnica práctica para migrar aplicaciones de Next.js 15 antes de su fin de soporte hacia Next.js 16.4+ LTS (Turbopack, Request APIs asíncronas, proxy.ts) y preparar bases estrictas en TypeScript 6.0 para el compilador nativo en Go TypeScript 7.0.',
    de: 'Praxisnaher Leitfaden für die Migration von Next.js 15 vor dem Support-Ende auf Next.js 16.4+ LTS (Turbopack, asynchrone Request APIs, proxy.ts) und die Vorbereitung strikter TypeScript-6.0-Codebases auf den Go-Compiler TypeScript 7.0.',
  },
  date: '2026-12-17',
  readTime: {
    en: '8 min read',
    ua: '8 хв читання',
    es: '8 min de lectura',
    de: '8 Min. Lesezeit',
  },
  category: 'architecture-tco',
  categoryLabel: {
    en: 'Architecture & TCO',
    ua: 'Архітектура та TCO',
    es: 'Arquitectura y TCO',
    de: 'Architektur & TCO',
  },
  tags: [
    'Next.js 16',
    'TypeScript 6',
    'TypeScript 7',
    'Turbopack',
    'React 19',
    'DevSecOps',
    'Architecture',
  ],
  author: {
    name: 'Artur Yusupov',
    role: {
      en: 'Senior Fullstack Web Engineer & AI Developer',
      ua: 'Senior Fullstack веб-інженер та AI-розробник',
      es: 'Ingeniero Web Fullstack Senior y Desarrollador IA',
      de: 'Senior Fullstack Web-Engineer & KI-Entwickler',
    },
  },
  coverImage: '/Portfolio/images/blog/cover-nextjs-16-typescript-6-7-migration.svg',
  appliedProjects: [
    {
      projectId: 29500,
      slug: 'yusupovartur-nextjs-portfolio',
      name: 'Next.js 16 & Hybrid RAG Portfolio Platform',
      note: {
        en: 'Runs Next.js 16.4.6 + React 19.3.1 + TypeScript 6.0.3 in strict zero-any mode across 552 localized URLs / 560 static pages.',
        ua: 'Працює на Next.js 16.4.6 + React 19.3.1 + TypeScript 6.0.3 у суворому режимі zero-any на 552 локалізованих URL / 560 статичних сторінках.',
        es: 'Opera en Next.js 16.4.6 + React 19.3.1 + TypeScript 6.0.3 en modo estricto sin any en 552 URLs localizadas / 560 páginas estáticas.',
        de: 'Läuft auf Next.js 16.4.6 + React 19.3.1 + TypeScript 6.0.3 im strikten Zero-Any-Modus über 552 lokalisierte URLs / 560 statische Seiten.',
      },
    },
    {
      projectId: 29100,
      slug: 'fullstack-ai-lab',
      name: 'Fullstack AI Lab',
      note: {
        en: 'Multi-language EdTech platform upgraded to Next.js 16 App Router and React 19 Server Components across 1,135+ technical lessons.',
        ua: 'Багатомовна EdTech-платформа на Next.js 16 App Router і React 19 Server Components із понад 1 135 технічними уроками.',
        es: 'Plataforma EdTech multilingüe actualizada a Next.js 16 App Router y React 19 Server Components con más de 1.135 lecciones técnicas.',
        de: 'Mehrsprachige EdTech-Plattform mit Next.js 16 App Router und React 19 Server Components über 1.135+ technische Lektionen.',
      },
    },
  ],
  tldr: {
    en: [
      'With Next.js 15 exiting active maintenance and security support wrapping up into early 2027, migrating production apps to Next.js 16.4+ LTS closes CVE exposure in Server Actions and App Router.',
      'Key Next.js 16 breaking shifts include strictly asynchronous Request APIs (params, searchParams, cookies, headers), default Turbopack bundling, and replacing legacy middleware with the proxy.ts convention.',
      'TypeScript 6.0 acts as the final JS-based bridge release before the Go-native TypeScript 7.0 compiler (tsgo): cleaning up moduleResolution: "bundler", zero-any strictness, and explicit imports eliminates upgrade friction.',
    ],
    ua: [
      'Оскільки Next.js 15 завершує активну фазу підтримки та закриває оновлення безпеки на початку 2027 року, перехід на Next.js 16.4+ LTS усуває вразливості в Server Actions і App Router.',
      'Ключові зміни Next.js 16: обов\'язково асинхронні Request API (params, searchParams, cookies, headers), Turbopack як стандартний бандлер та перехід від застарілого middleware на конвенцію proxy.ts.',
      'TypeScript 6.0 є фінальним перехідним релізом перед нативним Go-компілятором TypeScript 7.0 (tsgo): модульність "bundler", відмова від any та явні типи спрощують перехід.',
    ],
    es: [
      'Con Next.js 15 saliendo de su ventana de mantenimiento activo y cerrando su soporte de seguridad hacia principios de 2027, actualizar a Next.js 16.4+ LTS mitiga CVEs en Server Actions y App Router.',
      'Los cambios clave de Next.js 16 incluyen Request APIs estrictamente asíncronas (params, searchParams, cookies, headers), Turbopack por defecto y la convención proxy.ts frente al middleware legado.',
      'TypeScript 6.0 es la última versión puente en JavaScript antes del compilador nativo en Go TypeScript 7.0 (tsgo): usar moduleResolution: "bundler" y tipado estricto sin any evita bloqueos de actualización.',
    ],
    de: [
      'Da Next.js 15 seine aktive Wartungsphase beendet und den Sicherheitssupport Anfang 2027 abschließt, schließt ein Upgrade auf Next.js 16.4+ LTS Sicherheitslücken in Server Actions und App Router.',
      'Zentrale Änderungen in Next.js 16 sind strikt asynchrone Request APIs (params, searchParams, cookies, headers), Turbopack als Standard-Bundler und proxy.ts anstelle von Legacy-Middleware.',
      'TypeScript 6.0 bildet die letzte JS-basierte Brücke vor dem nativen Go-Compiler TypeScript 7.0 (tsgo): moduleResolution: "bundler" und striktes Zero-Any beseitigen Migrationshürden.',
    ],
  },
  content: {
    en: `## Why Upgrade Now: Security Horizon & Compiler Shifts

If you still maintain production e-commerce or SaaS codebases on Next.js 15, the security window is narrowing: maintenance patches wrap up into early 2027, while active LTS stabilization lives on the **Next.js 16** line (my portfolio platform runs **Next.js 16.4.6** paired with **React 19.3.1** and **TypeScript 6.0.3**, engineered solo with a Spec-Driven AI workflow).

At the same time, Microsoft shipped **TypeScript 6.0** in March 2026 as the bridge toward the native Go rewrite in **TypeScript 7.0 (\`tsgo\`)**. Instead of rewriting an app during an emergency security patch window, combining the Next.js 16 LTS upgrade with TypeScript 6/7 compiler hygiene pays off twice: fewer CVEs and dramatically faster CI type-checking.

| Upgrade Vector | Next.js 15 (Legacy Baseline) | Next.js 16.4+ LTS + TS 6.0 (Current Production) | TypeScript 7.0 (\`tsgo\`) Target |
| :--- | :--- | :--- | :--- |
| **Security & Support** | Maintenance ending (patch-only horizon) | **Active LTS security & CVE patches** | Native Go toolchain parity |
| **Request APIs (\`params\`)** | Synchronous fallback warnings | **Strictly asynchronous (\`await params\`)** | Full strict async inference |
| **Bundler Pipeline** | Webpack default / opt-in Turbopack | **Turbopack default** + Vite 8 hybrid SPA support | Decoupled fast \`noEmit\` checks |
| **Boundary Layer** | \`middleware.ts\` runtime coupling | **\`proxy.ts\` convention / static-first split** | Strict ESM edge boundaries |
| **Type Check Engine** | Node.js TypeScript 5.x compiler | **TypeScript 6.0.3** (Temporal & \`RegExp.escape\`) | **Go-native compiler (8x-12x faster CI)** |

---

## 1. Enforcing Strictly Asynchronous Request APIs in Next.js 16

In Next.js 15, reading \`params\` or \`searchParams\` synchronously emitted deprecation warnings. In **Next.js 16**, synchronous access breaks type checking and server rendering. Every dynamic segment page and \`generateMetadata\` function must type \`params\` as a \`Promise\` and \`await\` it explicitly.

Here is the exact pattern I run across all 552 localized URLs / 560 static pages in [yusupovartur.com](https://www.yusupovartur.com/en/projects/yusupovartur-nextjs-portfolio):

\`\`\`tsx
import type { Metadata } from 'next'

interface BlogCatalogPageProps {
  params: Promise<{
    locale: string
  }>
}

export async function generateMetadata({
  params,
}: BlogCatalogPageProps): Promise<Metadata> {
  const { locale } = await params
  return {
    alternates: {
      canonical: \`https://www.yusupovartur.com/\${locale}/blog\`,
    },
  }
}
\`\`\`

This prevents accidental dynamic bailouts during \`output: 'export'\` builds and keeps \`tsc --noEmit\` clean under TypeScript 6.

---

## 2. Hardening \`next.config.ts\` and Decoupling the Edge Boundary

Legacy \`middleware.ts\` often became a dumping ground for redirects, CSP headers, and auth guards, triggering cold starts on every asset request. In my production Next.js 16 setup, I eliminated runtime middleware bottlenecks completely:

1. **Conditional Static Export for Edge Assets:** Setting \`output: 'export'\` when targeting Cloudflare Static Assets removes serverless origin overhead for 99.5% of traffic while keeping security headers in \`async headers()\` for SSR/Node environments and \`public/_headers\` at the CDN edge.
2. **Security Agent Config & Strict Headers:** Inside \`next.config.ts\`, I enforce \`poweredByHeader: false\`, \`productionBrowserSourceMaps: false\`, strict \`Content-Security-Policy\`, \`Strict-Transport-Security\`, and \`experimental: { agentUpgrade: 'security' }\`.
3. **Lightweight \`proxy.ts\` Boundary Only Where Needed:** Only stateful or API endpoints (such as \`POST /api/chat\`) execute on the edge compute layer, backed by Zod schema validation and HMAC-SHA256 rate limiting.

Reference: [Next.js 16 Release Notes](https://nextjs.org/blog/next-16).

---

## 3. Preparing \`tsconfig.json\` for TypeScript 6.0 and TypeScript 7.0 (\`tsgo\`)

TypeScript 6.0 tightens defaults and deprecates legacy resolution patterns so large monorepos can switch smoothly to the Go-native TypeScript 7.0 compiler (\`tsgo\`). Before testing \`tsgo\` in CI, audit these four settings in \`tsconfig.app.json\`:

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
\`\`\`

Three high-value rules I enforce in every repository before upgrading:

- **Eliminate \`any\` and \`@ts-ignore\`:** Native Go type-checking maximizes parallel file analysis when modules avoid implicit \`any\` propagation and ambient global pollution.
- **Explicit ESM Specifiers & \`isolatedModules\`:** Because bundlers like Turbopack and Vite 8 (Rolldown) transform files individually, \`isolatedModules: true\` and \`moduleResolution: "bundler"\` guarantee zero discrepancy between bundler output and \`tsc\`.
- **Separate App Type Checking from Next Build:** Keep \`pnpm exec tsc --noEmit\` as the first step in CI so compiler diagnostics fail fast in seconds before running Playwright and bundle budgets.

Reference: [Microsoft TypeScript DevBlog](https://devblogs.microsoft.com/typescript/).

---

## 4. Verification Sequence Before Shipping

When I upgrade a client Next.js or Headless WordPress frontend, I never merge based on \`next build\` alone. My automated pipeline validates five independent gates in order:

1. \`pnpm exec tsc --noEmit\` - verifies strict TypeScript 6.0+ compatibility across \`app/\` and \`src/\`.
2. \`pnpm lint\` - catches React 19 hooks rules (such as avoiding synchronous \`setState\` inside effects).
3. \`pnpm test\` - runs Vitest component, routing, SEO metadata, and security leak assertions.
4. \`pnpm build:next\` and \`pnpm build:cf\` - validates both SSR metadata generation and static export output.
5. Playwright + \`@axe-core/playwright\` - confirms WCAG 2.2 AA and European Accessibility Act (Spanish Ley 11/2023 / EN 301 549) compliance after DOM hydration changes.`,

    ua: `## Чому варто оновлюватися зараз: горизонт безпеки та зміна компілятора

Якщо ви досі підтримуєте комерційні e-commerce чи SaaS-продукти на Next.js 15, вікно безпеки швидко звужується: оновлення підтримки завершуються на початку 2027 року, тоді як стабільний LTS зосереджений у лінійці **Next.js 16** (моє портфоліо працює на зв'язці **Next.js 16.4.6**, **React 19.3.1** і **TypeScript 6.0.3**, побудованій індивідуально за Spec-Driven AI процесом).

Водночас Microsoft у березні 2026 року випустила **TypeScript 6.0** як міст до нативного Go-компілятора **TypeScript 7.0 (\`tsgo\`)**. Замість екстреного патчингу краще поєднати перехід на Next.js 16 LTS із гігієною TypeScript 6/7: це одночасно закриває CVE-ризики та прискорює перевірку типів у CI.

| Вектор оновлення | Next.js 15 (Застаріла база) | Next.js 16.4+ LTS + TS 6.0 (Актуальний прод) | Ціль TypeScript 7.0 (\`tsgo\`) |
| :--- | :--- | :--- | :--- |
| **Безпека та підтримка** | Завершення циклу патчів | **Активний LTS із захистом від CVE** | Повна сумісність із Go-утилітами |
| **Request API (\`params\`)** | Попередження при синхронному доступі | **Суворо асинхронно (\`await params\`)** | Типобезпечна async-інференція |
| **Пайплайн збірки** | Webpack або opt-in Turbopack | **Turbopack за замовчуванням** + Vite 8 для SPA | Незалежний швидкий \`noEmit\` чек |
| **Мережева межа** | Зв'язка з \`middleware.ts\` | **\`proxy.ts\` + Static-First поділ** | Чіткі ESM Edge-межі |
| **Рушій перевірки типів** | Node.js TypeScript 5.x | **TypeScript 6.0.3** (Temporal і \`RegExp.escape\`) | **Go-компілятор (у 8-12 разів швидше)** |

---

## 1. Перехід на суворо асинхронні Request API у Next.js 16

У Next.js 15 синхронне читання \`params\` чи \`searchParams\` лише виводило попередження. У **Next.js 16** це призводить до помилок типів і серверного рендерингу. Кожна динамічна сторінка та \`generateMetadata\` повинні типізувати \`params\` як \`Promise\` і явно викликати \`await\`.

Ось патерн, який я використовую на всіх 552 локалізованих URL / 560 статичних сторінках платформи [yusupovartur.com](https://www.yusupovartur.com/ua/projects/yusupovartur-nextjs-portfolio):

\`\`\`tsx
import type { Metadata } from 'next'

interface BlogCatalogPageProps {
  params: Promise<{
    locale: string
  }>
}

export async function generateMetadata({
  params,
}: BlogCatalogPageProps): Promise<Metadata> {
  const { locale } = await params
  return {
    alternates: {
      canonical: \`https://www.yusupovartur.com/\${locale}/blog\`,
    },
  }
}
\`\`\`

Такий підхід гарантує коректний статичний експорт \`output: 'export'\` і чисту перевірку \`tsc --noEmit\` на TypeScript 6.

---

## 2. Посилення \`next.config.ts\` та розвантаження Edge-межі

Раніше \`middleware.ts\` часто перетворювався на звалище редиректів і перевірок заголовків, викликаючи зайві холодні старти на кожен запит статики. У своїй конфігурації Next.js 16 я повністю відокремив статичну доставку від API:

1. **Умовний статичний експорт для Edge Static Assets:** Параметр \`output: 'export'\` для Cloudflare Static Assets забирає 99.5% трафіку з воркера, тоді як заголовки безпеки працюють через \`async headers()\` (для SSR) та \`public/_headers\` на рівні CDN.
2. **Конфігурація безпеки у \`next.config.ts\`:** Я фіксую \`poweredByHeader: false\`, \`productionBrowserSourceMaps: false\`, суворий \`Content-Security-Policy\`, HSTS та \`experimental: { agentUpgrade: 'security' }\`.
3. **Легкий \`proxy.ts\` лише там, де потрібен runtime:** Лише динамічні API-ендпоінти (наприклад, \`POST /api/chat\`) виконуються у воркері з валідацією Zod і HMAC-SHA256 rate limiting.

Джерело: [Next.js 16 Release Notes](https://nextjs.org/blog/next-16).

---

## 3. Підготовка \`tsconfig.json\` до TypeScript 6.0 і TypeScript 7.0 (\`tsgo\`)

TypeScript 6.0 посилює стандартні правила та прибирає застарілі режими резолвінгу модулів перед переходом на нативний Go-компілятор TypeScript 7.0 (\`tsgo\`). Перед тестуванням \`tsgo\` варто перевірити базові прапорці у \`tsconfig.app.json\`:

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
\`\`\`

Три правила, яких я дотримуюся в кожному проєкті перед апгрейдом:

- **Жодних \`any\` і \`@ts-ignore\`:** Паралельний Go-парсер працює найефективніше без розмивання типів.
- **Явний \`isolatedModules\` і \`moduleResolution: "bundler"\`:** Оскільки Turbopack і Vite 8 (Rolldown) транспілюють файли ізольовано, ці опції виключають розбіжності між білдом і \`tsc\`.
- **Виділений крок \`tsc --noEmit\` у CI:** Перевірка типів завжди запускається першою перед Playwright і контролем бюджету бандлу.

Джерело: [Microsoft TypeScript DevBlog](https://devblogs.microsoft.com/typescript/).

---

## 4. Послідовність перевірки перед релізом

Під час оновлення клієнтських Next.js чи Headless WordPress фронтендів я не покладаюся лише на \`next build\`. Автоматичний пайплайн перевіряє 5 послідовних гейтів:

1. \`pnpm exec tsc --noEmit\` - сумісність із TypeScript 6.0+ по всьому проєкту.
2. \`pnpm lint\` - контроль правил React 19 hooks.
3. \`pnpm test\` - модульні та інтеграційні тести Vitest (маршрути, SEO, витоки контактів).
4. \`pnpm build:next\` та \`pnpm build:cf\` - перевірка SSR-метаданих і статичного експорту.
5. Playwright + \`@axe-core/playwright\` - аудит WCAG 2.2 AA та European Accessibility Act (Ley 11/2023 / EN 301 549) після гідратації DOM.`,

    es: `## Por qué migrar ahora: horizonte de seguridad y cambio de compilador

Si todavía mantienes plataformas e-commerce o SaaS en producción sobre Next.js 15, la ventana de soporte se cierra: los parches de mantenimiento concluyen a principios de 2027, mientras la línea activa **Next.js 16 LTS** concentra las correcciones de seguridad (mi propio portfolio funciona en producción con **Next.js 16.4.6**, **React 19.3.1** y **TypeScript 6.0.3**, desarrollado en solitario con un flujo Spec-Driven AI).

Paralelamente, Microsoft publicó **TypeScript 6.0** en marzo de 2026 como versión puente hacia el compilador nativo en Go **TypeScript 7.0 (\`tsgo\`)**. Unificar la migración a Next.js 16 LTS con la limpieza de TypeScript 6/7 protege frente a CVEs en Server Actions y acelera drásticamente el type-checking en CI.

| Vector de migración | Next.js 15 (Base heredada) | Next.js 16.4+ LTS + TS 6.0 (Producción actual) | Objetivo TypeScript 7.0 (\`tsgo\`) |
| :--- | :--- | :--- | :--- |
| **Seguridad y soporte** | Fin de soporte de parches cercano | **LTS activo con parches de seguridad y CVE** | Paridad con toolchain nativa en Go |
| **Request APIs (\`params\`)** | Advertencias en acceso síncrono | **Estrictamente asíncronas (\`await params\`)** | Inferencia asíncrona estricta |
| **Bundler principal** | Webpack por defecto / Turbopack opt-in | **Turbopack por defecto** + Vite 8 SPA | Verificación \`noEmit\` desacoplada |
| **Frontera de red** | Acoplamiento en \`middleware.ts\` | **Convención \`proxy.ts\` + entrega Static-First** | Límites ESM estrictos en Edge |
| **Motor de tipos** | TypeScript 5.x sobre Node.js | **TypeScript 6.0.3** (Temporal y \`RegExp.escape\`) | **Compilador en Go (8x-12x más rápido)** |

---

## 1. Exigencia de Request APIs asíncronas en Next.js 16

En Next.js 15, leer \`params\` o \`searchParams\` de forma síncrona generaba solo advertencias. En **Next.js 16**, romperá el tipado y el renderizado en servidor. Cada página dinámica y función \`generateMetadata\` debe declarar \`params\` como \`Promise\` y resolverlo con \`await\`.

Este es el patrón que ejecuto en las 552 URLs localizadas / 560 páginas estáticas de [yusupovartur.com](https://www.yusupovartur.com/es/projects/yusupovartur-nextjs-portfolio):

\`\`\`tsx
import type { Metadata } from 'next'

interface BlogCatalogPageProps {
  params: Promise<{
    locale: string
  }>
}

export async function generateMetadata({
  params,
}: BlogCatalogPageProps): Promise<Metadata> {
  const { locale } = await params
  return {
    alternates: {
      canonical: \`https://www.yusupovartur.com/\${locale}/blog\`,
    },
  }
}
\`\`\`

Así evito degradaciones dinámicas accidentales durante \`output: 'export'\` y mantengo \`tsc --noEmit\` limpio bajo TypeScript 6.

---

## 2. Endurecimiento de \`next.config.ts\` y frontera \`proxy.ts\`

El archivo \`middleware.ts\` solía acumular redirecciones, cabeceras CSP y lógica de sesión, generando arranques en frío sobre archivos estáticos. En mi arquitectura Next.js 16 separo completamente los estáticos de la capa de cómputo:

1. **Exportación estática condicional para Edge:** Al activar \`output: 'export'\` para Cloudflare Static Assets, el 99.5% del tráfico evita ejecuciones de Worker, mientras las cabeceras de seguridad viven en \`async headers()\` (para SSR) y \`public/_headers\` en el perímetro CDN.
2. **Hardening en \`next.config.ts\`:** Configuro \`poweredByHeader: false\`, \`productionBrowserSourceMaps: false\`, \`Content-Security-Policy\`, \`Strict-Transport-Security\` y \`experimental: { agentUpgrade: 'security' }\`.
3. **Capa \`proxy.ts\` acotada a endpoints dinámicos:** Solo las rutas API con estado o validación (como \`POST /api/chat\`) pasan por Worker con esquemas Zod y rate limiting HMAC-SHA256.

Referencia: [Notas de lanzamiento de Next.js 16](https://nextjs.org/blog/next-16).

---

## 3. Preparación de \`tsconfig.json\` para TypeScript 6.0 y 7.0 (\`tsgo\`)

TypeScript 6.0 endurece los valores por defecto y deja obsoletos modos antiguos de resolución de módulos para facilitar el salto a \`tsgo\` en Go. Antes de probar el compilador nativo, conviene validar estas opciones en \`tsconfig.app.json\`:

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
\`\`\`

Tres prácticas que aplico antes de cada actualización:

- **Cero \`any\` y cero \`@ts-ignore\`:** El análisis paralelo en Go rinde al máximo cuando los módulos mantienen fronteras de tipos estrictas.
- **\`isolatedModules: true\` y \`moduleResolution: "bundler"\`:** Garantizan coherencia total entre Turbopack, Vite 8 (Rolldown) y \`tsc\`.
- **\`tsc --noEmit\` como primer filtro en CI:** Detecta incompatibilidades antes de gastar minutos en compilación de producción y pruebas E2E.

Referencia: [Microsoft TypeScript DevBlog](https://devblogs.microsoft.com/typescript/).

---

## 4. Secuencia de verificación antes de desplegar

Al actualizar un frontend corporativo en Next.js o Headless WordPress, nunca valido un cambio solo con \`next build\`. Mi pipeline ejecuta 5 controles en orden:

1. \`pnpm exec tsc --noEmit\` - compatibilidad estricta con TypeScript 6.0+.
2. \`pnpm lint\` - validación de reglas de React 19 hooks.
3. \`pnpm test\` - suite Vitest para rutas, metadatos SEO y ausencia de fugas de contactos.
4. \`pnpm build:next\` y \`pnpm build:cf\` - verificación de metadatos SSR y exportación estática.
5. Playwright + \`@axe-core/playwright\` - auditoría WCAG 2.2 AA y cumplimiento de la normativa europea de accesibilidad (Ley 11/2023 en España / EN 301 549).`,

    de: `## Warum jetzt aktualisieren: Sicherheitshorizont & Compiler-Wechsel

Wer produktive E-Commerce- oder SaaS-Plattformen noch auf Next.js 15 betreibt, sieht sich einem schließenden Zeitfenster gegenüber: Sicherheits-Patches laufen Anfang 2027 aus, während die aktive LTS-Stabilität auf **Next.js 16** liegt (meine Portfolio-Plattform läuft produktiv auf **Next.js 16.4.6**, **React 19.3.1** und **TypeScript 6.0.3**, solo umgesetzt mit einem Spec-Driven-AI-Workflow).

Gleichzeitig veröffentlichte Microsoft im März 2026 **TypeScript 6.0** als Brücken-Release vor dem nativen Go-Compiler **TypeScript 7.0 (\`tsgo\`)**. Wer das Upgrade auf Next.js 16 LTS direkt mit sauberer TypeScript-6/7-Konfiguration verbindet, schließt CVE-Risiken in Server Actions und beschleunigt CI-Typechecks deutlich.

| Migrationsvektor | Next.js 15 (Legacy-Basis) | Next.js 16.4+ LTS + TS 6.0 (Produktivbetrieb) | Ziel TypeScript 7.0 (\`tsgo\`) |
| :--- | :--- | :--- | :--- |
| **Sicherheit & Support** | Patch-Zyklus läuft aus | **Aktives LTS mit CVE-Sicherheitsupdates** | Parität mit nativer Go-Toolchain |
| **Request APIs (\`params\`)** | Warnung bei synchronem Zugriff | **Strikt asynchron (\`await params\`)** | Strikte Async-Typinferenz |
| **Bundler-Pipeline** | Standardmäßig Webpack / Opt-in Turbopack | **Turbopack als Standard** + Vite 8 für SPA | Entkoppelter \`noEmit\`-Check |
| **Netzwerk-Grenze** | Kopplung in \`middleware.ts\` | **\`proxy.ts\`-Konvention + Static-First-Trennung** | Klare ESM-Edge-Grenzen |
| **Typecheck-Engine** | Node.js TypeScript 5.x | **TypeScript 6.0.3** (Temporal & \`RegExp.escape\`) | **Go-nativer Compiler (8x-12x schneller)** |

---

## 1. Strikt asynchrone Request APIs in Next.js 16

Unter Next.js 15 löste der synchrone Zugriff auf \`params\` oder \`searchParams\` lediglich Warnungen aus. In **Next.js 16** führt er zu Typ- und Rendering-Fehlern. Jede dynamische Route und jede \`generateMetadata\`-Funktion muss \`params\` als \`Promise\` typisieren und per \`await\` auflösen.

Genau dieses Muster nutze ich über alle 552 lokalisierten URLs / 560 statischen Seiten auf [yusupovartur.com](https://www.yusupovartur.com/de/projects/yusupovartur-nextjs-portfolio):

\`\`\`tsx
import type { Metadata } from 'next'

interface BlogCatalogPageProps {
  params: Promise<{
    locale: string
  }>
}

export async function generateMetadata({
  params,
}: BlogCatalogPageProps): Promise<Metadata> {
  const { locale } = await params
  return {
    alternates: {
      canonical: \`https://www.yusupovartur.com/\${locale}/blog\`,
    },
  }
}
\`\`\`

Dadurch bleiben statische Exporte (\`output: 'export'\`) deterministisch und \`tsc --noEmit\` unter TypeScript 6 komplett fehlerfrei.

---

## 2. Härtung von \`next.config.ts\` und Entkopplung über \`proxy.ts\`

In vielen Projekten sammelten sich Weiterleitungen, CSP-Header und Prüfungen in \`middleware.ts\`, was unnötige Kaltstarts für statische Assets verursachte. In meinem Next.js-16-Setup trenne ich beides konsequent:

1. **Bedingter Static Export für Edge Assets:** Mit \`output: 'export'\` für Cloudflare Static Assets umgehen 99,5 % aller Anfragen den Worker vollständig, während Security-Header über \`async headers()\` (SSR) und \`public/_headers\` am CDN-Edge greifen.
2. **Sicherheits-Flags in \`next.config.ts\`:** Ich setze \`poweredByHeader: false\`, \`productionBrowserSourceMaps: false\`, strikte \`Content-Security-Policy\`, \`Strict-Transport-Security\` sowie \`experimental: { agentUpgrade: 'security' }\`.
3. **Schlanke \`proxy.ts\`-Grenze nur für dynamische APIs:** Ausschließlich zustandsabhängige Endpunkte (wie \`POST /api/chat\`) laufen über den Worker mit Zod-Validierung und HMAC-SHA256-Rate-Limiting.

Quelle: [Next.js 16 Release Notes](https://nextjs.org/blog/next-16).

---

## 3. Vorbereitung der \`tsconfig.json\` für TypeScript 6.0 und 7.0 (\`tsgo\`)

TypeScript 6.0 verschärft Standardeinstellungen und markiert ältere Modulauflösungen als veraltet, damit Teams sauber auf den Go-Compiler TypeScript 7.0 (\`tsgo\`) wechseln können. Diese Optionen prüfe ich in \`tsconfig.app.json\`:

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
\`\`\`

Drei Grundregeln für reibungslose Upgrades:

- **Kein \`any\` und kein \`@ts-ignore\`:** Parallele Go-Analyse skaliert optimal bei klaren Modulgrenzen ohne implizite \`any\`-Ausbreitung.
- **\`isolatedModules: true\` & \`moduleResolution: "bundler"\`:** Sichern volle Konsistenz zwischen Turbopack, Vite 8 (Rolldown) und \`tsc\`.
- **\`tsc --noEmit\` als erstes CI-Gate:** Meldet Typfehler in Sekunden, bevor E2E-Suiten und Bundle-Budgets starten.

Quelle: [Microsoft TypeScript DevBlog](https://devblogs.microsoft.com/typescript/).

---

## 4. Verifikationskette vor dem Produktiv-Release

Bei Frontend-Upgrades auf Next.js 16 oder Headless WordPress verlasse ich mich nie allein auf \`next build\`. Meine Pipeline prüft fünf Stufen nacheinander:

1. \`pnpm exec tsc --noEmit\` - strikte TypeScript-6.0+-Prüfung über \`app/\` und \`src/\`.
2. \`pnpm lint\` - Einhaltung moderner React-19-Hook-Regeln.
3. \`pnpm test\` - Vitest-Suite für Routing, SEO-Metadaten und Contact-Leak-Checks.
4. \`pnpm build:next\` und \`pnpm build:cf\` - Validierung von SSR-Metadaten und Static Export.
5. Playwright + \`@axe-core/playwright\` - Prüfung auf WCAG 2.2 AA und EAA-Konformität (EN 301 549 / spanisches Ley 11/2023) nach Hydration.`,
  },
}
