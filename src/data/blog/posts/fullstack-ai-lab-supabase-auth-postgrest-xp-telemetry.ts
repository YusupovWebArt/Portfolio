import type { BlogPost } from '../types'

export const fullstackAiLabSupabaseAuthPostgrestXpPost: BlogPost = {
  slug: 'fullstack-ai-lab-supabase-auth-postgrest-xp-telemetry',
  title: {
    en: 'Supabase Auth, PostgREST & Dual-Tier PRO Entitlements in Fullstack AI Lab',
    ua: 'Supabase Auth, PostgREST та Dual-Tier PRO-доступ у Fullstack AI Lab',
    es: 'Supabase Auth, PostgREST y Permisos PRO Dual-Tier en Fullstack AI Lab',
    de: 'Supabase Auth, PostgREST & Dual-Tier-PRO-Berechtigungen in Fullstack AI Lab',
  },
  description: {
    en: 'Why Fullstack AI Lab chose Supabase PostgreSQL with Row Level Security (RLS), Google OAuth, and PostgREST over custom auth microservices for local-first Zustand v5 sync, +15 XP checkpoints, and Dual-Tier PRO verification.',
    ua: 'Чому Fullstack AI Lab обрав Supabase PostgreSQL із Row Level Security (RLS), Google OAuth і PostgREST замість кастомних auth-мікросервісів для синхронізації Zustand v5, чекпоінтів +15 XP та Dual-Tier PRO-доступу.',
    es: 'Por qué Fullstack AI Lab eligió Supabase PostgreSQL con Row Level Security (RLS), Google OAuth y PostgREST frente a microservicios propios de autenticación para sincronizar Zustand v5, puntos de control +15 XP y acceso PRO Dual-Tier.',
    de: 'Warum Fullstack AI Lab auf Supabase PostgreSQL mit Row Level Security (RLS), Google OAuth und PostgREST statt eigener Auth-Microservices setzt - für Zustand-v5-Sync, +15-XP-Checkpoints und Dual-Tier-PRO-Rechte.',
  },
  date: '2026-12-07',
  readTime: {
    en: '8 min read',
    ua: '8 хв читання',
    es: '8 min de lectura',
    de: '8 Min. Lesezeit',
  },
  category: 'architecture',
  categoryLabel: {
    en: 'System Architecture & Auth',
    ua: 'Системна архітектура та Auth',
    es: 'Arquitectura de Sistemas y Auth',
    de: 'Systemarchitektur & Auth',
  },
  tags: [
    'Supabase',
    'PostgreSQL',
    'PostgREST',
    'Row Level Security',
    'Next.js 16',
    'Fullstack AI Lab',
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
  coverImage: '/Portfolio/images/blog/cover-fullstack-ai-lab-supabase-rls-xp.svg',
  isProjectDeepDive: true,
  appliedProjects: [
    {
      projectId: 29100,
      slug: 'fullstack-ai-lab',
      name: 'Fullstack AI Lab',
      note: {
        en: 'Powers Google OAuth, Row Level Security (RLS) cloud progress sync (/api/progress), +15 XP formative checkpoints, daily streak telemetry, and Dual-Tier (Free / PRO) access across 1,135+ lessons.',
        ua: 'Забезпечує Google OAuth, хмарну синхронізацію прогресу з Row Level Security (/api/progress), формувальні чекпоінти (+15 XP), трекінг серій та Dual-Tier (Free / PRO) доступ для 1 135+ уроків.',
        es: 'Impulsa Google OAuth, sincronización en la nube con Row Level Security (/api/progress), puntos de control (+15 XP), rachas diarias y acceso Dual-Tier (Free / PRO) en más de 1.135 lecciones.',
        de: 'Betreibt Google OAuth, Cloud-Fortschrittssynchronisation mit Row Level Security (/api/progress), +15-XP-Checkpoints, tägliche Streak-Telemetrie und Dual-Tier-Zugang (Free / PRO) für 1.135+ Lektionen.',
      },
    },
  ],
  tldr: {
    en: [
      'Fullstack AI Lab avoids mandatory login walls by storing XP, streaks, and Leitner 5-box flashcards local-first in Zustand v5 with localStorage and a two-pass useIsMounted() hydration guard.',
      'Authenticated Google OAuth sessions synchronize progress asynchronously via /api/progress and Supabase PostgREST, enforcing row ownership in PostgreSQL with Row Level Security (RLS).',
      'Dual-Tier (Free / PRO) entitlements are verified server-side against PostgreSQL RLS policies rather than trusting client-side localStorage flags, protecting /interview Senior gap reports and voice rounds.',
    ],
    ua: [
      'Fullstack AI Lab не блокує навчання обов’язковою реєстрацією: XP, щоденні серії та картки Лейтнера працюють local-first у Zustand v5 із localStorage та двоетапним хуком гідратації useIsMounted().',
      'Авторизовані через Google OAuth сесії асинхронно синхронізують прогрес через /api/progress і Supabase PostgREST, де права на кожен рядок перевіряє PostgreSQL Row Level Security (RLS).',
      'Дворівневі права доступу (Free / PRO) верифікуються на сервері через політики PostgreSQL RLS, а не за прапорцями у браузері, захищаючи повні Senior-звіти та голосовий режим в /interview.',
    ],
    es: [
      'Fullstack AI Lab evita muros de registro obligatorios almacenando XP, rachas y tarjetas de Leitner en local-first con Zustand v5, localStorage y un guard de hidratación useIsMounted() en dos fases.',
      'Las sesiones con Google OAuth sincronizan el progreso de forma asíncrona mediante /api/progress y Supabase PostgREST, aplicando aislamiento por fila con Row Level Security (RLS) en PostgreSQL.',
      'Los permisos Dual-Tier (Free / PRO) se validan en el servidor frente a políticas PostgreSQL RLS sin confiar en el cliente, protegiendo los informes Senior y el modo voz en /interview.',
    ],
    de: [
      'Fullstack AI Lab verzichtet auf verpflichtende Login-Schranken und speichert XP, Streaks sowie Leitner-Karteikarten local-first in Zustand v5 mit localStorage und dem zweistufigen useIsMounted()-Hydration-Guard.',
      'Authentifizierte Google-OAuth-Sitzungen synchronisieren Fortschritte asynchron über /api/progress und Supabase PostgREST, wobei PostgreSQL Row Level Security (RLS) jeden Datensatz strikt isoliert.',
      'Dual-Tier-Berechtigungen (Free / PRO) werden serverseitig gegen PostgreSQL-RLS-Regeln statt gegen Client-Flags geprüft und schützen Senior-Berichte sowie Sprachrunden in /interview.',
    ],
  },
  content: {
    en: `## 1. Decision Matrix: Why Supabase RLS & PostgREST Beat Custom Auth Microservices

When scaling **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) across **1,135+ MDX lessons** and **1,700+ statically generated routes**, we needed cloud progress sync, daily streak telemetry, and **Dual-Tier (Free / PRO)** entitlement enforcement without sacrificing sub-second static page loads (\`LCP < 1.2s\`, \`98+ PageSpeed\`).

| Evaluation Dimension | Chosen Stack (Supabase Auth + PostgREST + RLS) | Alternative (Custom Auth Microservice + Redis) |
|---|---|---|
| **Database Authorization** | PostgreSQL Row Level Security (\`auth.uid() = user_id\`) enforced inside the engine | Duplicated ownership middleware in every Node.js / Express controller |
| **API Surface** | Managed PostgREST endpoints + Next.js Route Handlers (\`/api/progress\`) | Custom REST/GraphQL auth, refresh-token rotation, and CRUD boilerplate |
| **First-Visit Friction** | Local-first Zustand v5 in \`localStorage\`; optional Google OAuth cloud sync | Mandatory sign-up gate blocking lesson 1 and quiz feedback |
| **SSR Hydration Safety** | Deterministic skeletons + \`useIsMounted()\` two-pass client hydration | Server-rendered user state breaking static SSG caching on Vercel Edge |

---

## 2. Why We Rejected a Custom Auth Microservice & Mandatory Login Gate

Most EdTech platforms force visitors to create an account before answering their first question. In an engineering curriculum built on **Cognitive Load Theory**, a mandatory auth gate before lesson 1 destroys momentum and prevents **Next.js 16 Static Site Generation (SSG)** from serving identical cached HTML from Vercel Edge CDN (\`TTFB < 50ms\`).

Equally, maintaining a bespoke authentication microservice (OAuth callbacks, JWT signing keys, session revocation tables, and custom authorization guards across every endpoint) adds ongoing security liability without differentiating the learning product.

Choosing **Supabase (PostgreSQL)** with **Supabase Auth (Google OAuth)** and **PostgREST** solved both constraints:
1. **Zero-Friction Local-First Entry:** Learners earn **+15 XP** on formative section checkpoints, advance **Leitner 5-box flashcards**, and build daily streaks immediately in \`localStorage\` via **Zustand v5**.
2. **Database-Enforced Isolation:** Once a user links Google OAuth, Supabase issues a signed JWT, and PostgreSQL **Row Level Security (RLS)** enforces data isolation at the storage engine layer rather than relying on application-level \`WHERE user_id = ?\` discipline.

---

## 3. Solving React 19 Hydration Mismatches with \`useIsMounted()\`

Because Fullstack AI Lab compiles **1,700+ static pages** at build time (under 90 seconds via native Rust \`mdxRs\` and an in-memory content cache), the server HTML cannot contain user-specific XP totals, streak counts, or PRO badges. Reading \`localStorage\` synchronously during the first React 19 render pass triggers hydration mismatch errors and layout shifts (\`CLS > 0.05\`).

We implemented a two-pass hydration guard around **Zustand v5**:

\`\`\`ts
// Two-pass hydration guard preventing React 19 SSR mismatches
import { useEffect, useState } from 'react'

export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
\`\`\`

- **Pass 1 (SSR & Initial Hydration):** Server Components and the initial client render output deterministic, layout-stable skeletons that keep **CLS below 0.05**.
- **Pass 2 (Post-Mount):** Once \`useIsMounted()\` returns \`true\`, client widgets hydrate local XP, completed checkpoints, and streaks from \`localStorage\` and trigger background reconciliation with \`/api/progress\`.

---

## 4. PostgreSQL Row Level Security (RLS) & Dual-Tier PRO Entitlements

In **Fullstack AI Lab**, telemetry spans three interconnected signals:
- **Formative Section Checkpoints (+15 XP):** Instant diagnostic checks inside lessons verifying conceptual mastery before code implementation.
- **Daily Streaks & Mastery Badges:** Retention telemetry tracking consistent study cadence alongside modular quiz scores.
- **Dual-Tier PRO Access:** Basic diagnostic rounds in \`/interview\` and all curriculum lessons are open to Free users, whereas full **AI Technical Interview Simulator** Senior gap reports, voice interaction, and unlimited mock interviews require verified PRO status.

Never trust a client-side \`isPro: true\` flag in \`localStorage\`. Every privileged action in \`/api/interview\` and cloud sync in \`/api/progress\` relies on the verified Supabase JWT and PostgreSQL RLS policies:

\`\`\`sql
-- Personal progress rows isolated by authenticated JWT subject
alter table learner_progress enable row level security;

create policy "Learners read own telemetry"
  on learner_progress for select
  using (auth.uid() = user_id);

create policy "Learners upsert own XP and streaks"
  on learner_progress for insert
  with check (auth.uid() = user_id);

create policy "Learners update own XP and streaks"
  on learner_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
\`\`\`

### Defense-in-Depth Around PostgREST & Route Handlers
- **Server-Verified Entitlements:** Subscription tier metadata is read from a server-controlled entitlement table where client \`UPDATE\` policies are disabled; only authenticated server workflows using privileged credentials modify PRO status.
- **Cross-Device Reconciliation:** When a learner signs in with Google OAuth on a second device, Zustand v5 merges local checkpoint completions and streak timestamps with the PostgREST snapshot so earned **+15 XP** progress is never overwritten.
- **Edge Perimeter Hardening:** All Next.js Route Handlers (\`/api/progress\`, \`/api/interview\`, \`/api/notebooklm\`, \`/api/revalidate\`) sit behind **Cloudflare WAF**, TLS encryption, and strict security headers (\`Content-Security-Policy\`, \`HSTS\`, \`X-Content-Type-Options: nosniff\`), verified alongside **225/225 Vitest 4 TDD tests**.`,

    ua: `## 1. Матриця вибору: чому Supabase RLS та PostgREST переважають кастомні auth-мікросервіси

Під час масштабування **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) до **1 135+ MDX-уроків** і **1 700+ статичних маршрутів** нам знадобилася хмарна синхронізація прогресу, телеметрія щоденних серій та перевірка **Dual-Tier (Free / PRO)** без втрати субсекундного завантаження (\`LCP < 1.2s\`, \`98+ PageSpeed\`).

| Критерій оцінки | Обраний стек (Supabase Auth + PostgREST + RLS) | Альтернатива (Власний Auth-мікросервіс + Redis) |
|---|---|---|
| **Авторизація в БД** | PostgreSQL Row Level Security (\`auth.uid() = user_id\`) на рівні ядра БД | Дубльований middleware перевірки власника у кожному контролері |
| **API-інтерфейс** | Керовані ендпоінти PostgREST + Next.js Route Handlers (\`/api/progress\`) | Написання власного OAuth, ротації refresh-токенів та CRUD-шаблону |
| **Поріг входу** | Local-first Zustand v5 у \`localStorage\`; опціональний вхід через Google OAuth | Примусова реєстрація перед першим уроком і тестами |
| **Безпека SSR-гідратації** | Детерміновані скелетони + двоетапна гідратація \`useIsMounted()\` | Персоналізований серверний рендер, що ламає кеш SSG на Vercel Edge |

---

## 2. Чому ми відмовилися від власного auth-мікросервісу та примусової реєстрації

Більшість освітніх платформ вимагають створення акаунту ще до першого практичного завдання. Для технічної платформи на базі **теорії когнітивного навантаження** бар’єр входу на першому кроці знижує залученість і заважає **Next.js 16 Static Site Generation (SSG)** роздавати єдиний закешований HTML із Vercel Edge CDN (\`TTFB < 50ms\`).

Водночас підтримка власного мікросервісу автентифікації (OAuth-колбеки, ротація ключів підпису JWT, таблиці відкликання сесій) створює зайві ризики безпеки без цінності для навчання.

Вибір **Supabase (PostgreSQL)** із **Supabase Auth (Google OAuth)** і **PostgREST** вирішив обидва завдання:
1. **Миттєвий Local-First старт:** учні отримують **+15 XP** за формувальні чекпоінти, повторюють картки за **5-рівневим алгоритмом Лейтнера** та накопичують щоденні серії одразу в \`localStorage\` через **Zustand v5**.
2. **Ізоляція на рівні БД:** після входу через Google OAuth Supabase видає підписаний JWT, а політики PostgreSQL **Row Level Security (RLS)** обмежують доступ на рівні рушія бази даних, не покладаючись лише на умови \`WHERE user_id = ?\` у коді бекенду.

---

## 3. Усунення розбіжностей гідратації React 19 за допомогою \`useIsMounted()\`

Оскільки Fullstack AI Lab компілює **1 700+ статичних сторінок** під час збірки (менш ніж за 90 секунд через нативний Rust \`mdxRs\` та in-memory кеш контенту), серверний HTML не містить персональних значень XP, серій днів чи PRO-бейджів. Пряме читання \`localStorage\` під час першого рендеру React 19 викликало б помилку гідратації та зсув макета (\`CLS > 0.05\`).

Ми впровадили двоетапний хук захисту гідратації для **Zustand v5**:

\`\`\`ts
// Двоетапний захист гідратації проти SSR-розбіжностей у React 19
import { useEffect, useState } from 'react'

export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
\`\`\`

- **Етап 1 (SSR і початкова гідратація):** серверні компоненти та перший прохід клієнта рендерять стабільні скелетони зі збереженням **CLS < 0.05**.
- **Етап 2 (після монтування):** щойно \`useIsMounted()\` повертає \`true\`, клієнтські віджети безпечно підтягують XP, завершені чекпоінти та серії з \`localStorage\` і запускають фонову синхронізацію через \`/api/progress\`.

---

## 4. Політики PostgreSQL RLS та Dual-Tier PRO-доступ

Телеметрія у **Fullstack AI Lab** об’єднує три механізми:
- **Формувальні секційні чекпоінти (+15 XP):** миттєва діагностика типових помилок усередині кожного уроку.
- **Щоденні серії та рівні майстерності:** відстеження регулярності занять разом із результатами модульних квізів.
- **Dual-Tier PRO-доступ:** базові раунди в \`/interview\` та всі уроки доступні безкоштовно, тоді як повні звіти прогалин рівня Senior у симуляторі **AI Technical Interview**, голосовий режим і безлімітні тренування перевіряють PRO-права.

Клієнтському прапорцю в \`localStorage\` довіряти не можна. Тому кожен привілейований запит у \`/api/interview\` та хмарне збереження в \`/api/progress\` перевіряють підписаний JWT і правила PostgreSQL RLS:

\`\`\`sql
-- Ізоляція персональної телеметрії за суб'єктом JWT-токена
alter table learner_progress enable row level security;

create policy "Learners read own telemetry"
  on learner_progress for select
  using (auth.uid() = user_id);

create policy "Learners upsert own XP and streaks"
  on learner_progress for insert
  with check (auth.uid() = user_id);

create policy "Learners update own XP and streaks"
  on learner_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
\`\`\`

### Ешелонований захист PostgREST та Route Handlers
- **Серверна верифікація тарифу:** таблиця PRO-прав забороняє клієнтські \`UPDATE\`-політики; змінювати статус підписки можуть лише серверні обробники з привілейованим ключем.
- **Міжпристроєве об’єднання прогресу:** при авторизації через Google OAuth на новому пристрої Zustand v5 узгоджує локальні чекпоінти та мітки часу серій зі знімком у PostgREST, щоб зароблені **+15 XP** не затиралися.
- **Захист периметра:** усі Route Handlers (\`/api/progress\`, \`/api/interview\`, \`/api/notebooklm\`, \`/api/revalidate\`) працюють за **Cloudflare WAF**, TLS-шифруванням і суворими заголовками (\`Content-Security-Policy\`, \`HSTS\`, \`X-Content-Type-Options: nosniff\`), а стабільність коду підтверджена **225/225 тестами Vitest 4**.`,

    es: `## 1. Matriz de Decisión: Por qué Supabase RLS y PostgREST Superan a los Microservicios Propios

Al escalar **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) por encima de **1.135+ lecciones MDX** y **1.700+ rutas estáticas**, necesitábamos sincronización en la nube, telemetría de rachas y control de acceso **Dual-Tier (Free / PRO)** sin penalizar la velocidad estática (\`LCP < 1.2s\`, \`98+ PageSpeed\`).

| Dimensión de Evaluación | Stack Elegido (Supabase Auth + PostgREST + RLS) | Alternativa (Microservicio Auth Propio + Redis) |
|---|---|---|
| **Autorización en BD** | PostgreSQL Row Level Security (\`auth.uid() = user_id\`) dentro del motor | Middleware repetido de validación en cada controlador Node.js |
| **Superficie API** | Endpoints PostgREST gestionados + Next.js Route Handlers (\`/api/progress\`) | Desarrollo manual de OAuth, rotación de refresh tokens y CRUD |
| **Fricción Inicial** | Zustand v5 local-first en \`localStorage\`; Google OAuth opcional para sincronizar | Registro obligatorio antes de abrir la primera lección |
| **Seguridad de Hidratación SSR** | Esqueletos deterministas + hidratación en dos fases con \`useIsMounted()\` | Estado de usuario en servidor rompiendo la caché SSG en Vercel Edge |

---

## 2. Por qué Descartamos un Microservicio Auth Propio y el Registro Obligatorio

Muchas plataformas educativas exigen registrarse antes de responder la primera pregunta. En un currículo basado en la **Teoría de Carga Cognitiva**, exigir login antes de la lección 1 frena al estudiante e impide que **Next.js 16 Static Site Generation (SSG)** sirva HTML estático idéntico desde Vercel Edge CDN (\`TTFB < 50ms\`).

Además, mantener un microservicio de autenticación propio (callbacks OAuth, rotación de claves JWT, revocación de sesiones y guardas por ruta) introduce superficie de ataque sin aportar valor didáctico.

Adoptar **Supabase (PostgreSQL)** con **Supabase Auth (Google OAuth)** y **PostgREST** resolvió ambos retos:
1. **Entrada Local-First sin Fricción:** los usuarios ganan **+15 XP** en evaluaciones formativas, repasan **tarjetas de Leitner de 5 cajas** y mantienen rachas diarias al instante en \`localStorage\` con **Zustand v5**.
2. **Aislamiento en la Base de Datos:** cuando el usuario vincula Google OAuth, Supabase emite un JWT firmado y **Row Level Security (RLS)** aplica el aislamiento directamente en PostgreSQL en lugar de depender solo de filtros \`WHERE user_id = ?\` en el backend.

---

## 3. Eliminando Errores de Hidratación en React 19 con \`useIsMounted()\`

Como Fullstack AI Lab compila **1.700+ páginas estáticas** en tiempo de build (en menos de 90 segundos gracias a Rust \`mdxRs\` y una caché en memoria), el HTML del servidor no incluye XP ni rachas personales. Leer \`localStorage\` de forma síncrona en el primer render de React 19 provocaría errores de hidratación y saltos visuales (\`CLS > 0.05\`).

Implementamos un guard de hidratación en dos fases junto a **Zustand v5**:

\`\`\`ts
// Guard de hidratación en dos fases para evitar discrepancias SSR en React 19
import { useEffect, useState } from 'react'

export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
\`\`\`

- **Fase 1 (SSR e Hidratación Inicial):** los Server Components y el primer paso cliente renderizan esqueletos estables manteniendo **CLS por debajo de 0.05**.
- **Fase 2 (Post-Montaje):** cuando \`useIsMounted()\` devuelve \`true\`, los widgets hidratan XP, hitos completados y rachas desde \`localStorage\` y sincronizan en segundo plano mediante \`/api/progress\`.

---

## 4. PostgreSQL Row Level Security (RLS) y Permisos Dual-Tier PRO

La telemetría de **Fullstack AI Lab** combina tres señales:
- **Puntos de Control Formativos (+15 XP):** microevaluaciones en cada sección que detectan errores conceptuales con retroalimentación inmediata.
- **Rachas Diarias e Insignias:** métricas de constancia combinadas con puntuaciones de cuestionarios modulares.
- **Acceso Dual-Tier PRO:** las rondas básicas en \`/interview\` y las lecciones son abiertas para usuarios Free, mientras que los informes Senior completos en el simulador **AI Technical Interview**, el modo voz y las sesiones ilimitadas verifican el nivel PRO.

Nunca se confía en un indicador \`isPro\` guardado en \`localStorage\`. Cada operación sensible en \`/api/interview\` y \`/api/progress\` se valida contra el JWT verificado y políticas RLS en PostgreSQL:

\`\`\`sql
-- Aislamiento de telemetría por sujeto autenticado del JWT
alter table learner_progress enable row level security;

create policy "Learners read own telemetry"
  on learner_progress for select
  using (auth.uid() = user_id);

create policy "Learners upsert own XP and streaks"
  on learner_progress for insert
  with check (auth.uid() = user_id);

create policy "Learners update own XP and streaks"
  on learner_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
\`\`\`

### Seguridad en Profundidad para PostgREST y Route Handlers
- **Entitlements Verificados en Servidor:** la tabla de permisos PRO bloquea políticas \`UPDATE\` desde cliente; solo flujos de servidor autenticados pueden actualizar el plan.
- **Fusión entre Dispositivos:** al iniciar sesión con Google OAuth en otro equipo, Zustand v5 combina los hitos locales y marcas de racha con la instantánea de PostgREST para no perder **+15 XP** ganados offline.
- **Perímetro Reforzado:** los Route Handlers (\`/api/progress\`, \`/api/interview\`, \`/api/notebooklm\`, \`/api/revalidate\`) operan detrás de **Cloudflare WAF** con cabeceras estrictas (\`Content-Security-Policy\`, \`HSTS\`, \`X-Content-Type-Options: nosniff\`) y respaldo de **225/225 pruebas en Vitest 4**.`,

    de: `## 1. Entscheidungsmatrix: Warum Supabase RLS & PostgREST eigene Auth-Microservices schlagen

Beim Ausbau von **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) auf **1.135+ MDX-Lektionen** und **1.700+ statische Routen** brauchten wir Cloud-Fortschrittssynchronisation, tägliche Streak-Telemetrie und **Dual-Tier-Berechtigungen (Free / PRO)** ohne Einbußen bei der Ladezeit (\`LCP < 1.2s\`, \`98+ PageSpeed\`).

| Bewertungsdimension | Gewählter Stack (Supabase Auth + PostgREST + RLS) | Alternative (Eigener Auth-Microservice + Redis) |
|---|---|---|
| **Datenbank-Autorisierung** | PostgreSQL Row Level Security (\`auth.uid() = user_id\`) direkt in der Engine | Wiederkehrende Besitzprüfungen in jedem Node.js-Controller |
| **API-Oberfläche** | Verwaltete PostgREST-Endpunkte + Next.js Route Handler (\`/api/progress\`) | Eigenes OAuth-Handling, Refresh-Token-Rotation und CRUD-Boilerplate |
| **Einstiegshürde** | Local-First Zustand v5 in \`localStorage\`; optionales Google OAuth | Pflicht-Login vor Lektion 1 und ersten Diagnose-Checks |
| **SSR-Hydrationssicherheit** | Deterministische Skeletons + zweistufiges \`useIsMounted()\` | Nutzerspezifisches SSR zerstört statisches Edge-Caching auf Vercel |

---

## 2. Warum wir auf eigene Auth-Microservices und Login-Zwang verzichtet haben

Viele Lernplattformen verlangen ein Benutzerkonto noch vor der ersten Interaktion. In einem Curriculum auf Basis der **Cognitive Load Theory** bremst eine Login-Schranke vor Lektion 1 den Lernfluss und verhindert, dass **Next.js 16 Static Site Generation (SSG)** einheitliches HTML über das Vercel Edge CDN ausliefert (\`TTFB < 50ms\`).

Zudem verursacht ein eigener Auth-Microservice (OAuth-Callbacks, JWT-Signaturrotation, Session-Tabellen) dauerhaften Wartungs- und Sicherheitsaufwand ohne didaktischen Mehrwert.

Mit **Supabase (PostgreSQL)**, **Supabase Auth (Google OAuth)** und **PostgREST** lösen wir beides sauber:
1. **Reibungsloser Local-First-Start:** Lernende sammeln **+15 XP** in formativen Checkpoints, nutzen **5-Stufen-Leitner-Karteikarten** und bauen tägliche Streaks sofort lokal über **Zustand v5** in \`localStorage\` auf.
2. **Isolierung auf Datenbankebene:** Nach der Anmeldung per Google OAuth stellt Supabase ein signiertes JWT aus, und PostgreSQL **Row Level Security (RLS)** erzwingt die Mandantentrennung direkt in der Datenbank statt allein durch manuelle \`WHERE user_id = ?\`-Filter.

---

## 3. React-19-Hydration-Mismatches mit \`useIsMounted()\` verhindern

Da Fullstack AI Lab über **1.700+ statische Seiten** zur Build-Zeit kompiliert (in unter 90 Sekunden dank nativem Rust \`mdxRs\` und In-Memory-Content-Cache), enthält das Server-HTML keine persönlichen XP-Werte oder Streaks. Ein direkter \`localStorage\`-Zugriff im ersten React-19-Renderpass würde Hydration-Fehler und Layout-Sprünge (\`CLS > 0.05\`) auslösen.

Deshalb kapselt ein zweistufiger Guard den **Zustand-v5**-Store:

\`\`\`ts
// Zweistufiger Hydration-Guard gegen React-19-SSR-Abweichungen
import { useEffect, useState } from 'react'

export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
\`\`\`

- **Phase 1 (SSR & Erst-Hydration):** Server Components und der erste Client-Durchlauf rendern stabile Skeletons und halten **CLS unter 0.05**.
- **Phase 2 (Nach Mount):** Sobald \`useIsMounted()\` \`true\` liefert, übernehmen Client-Widgets XP, Checkpoints und Streaks aus \`localStorage\` und starten den Hintergrundabgleich über \`/api/progress\`.

---

## 4. PostgreSQL Row Level Security (RLS) & Dual-Tier-PRO-Rechte

Die Lern-Telemetrie in **Fullstack AI Lab** verknüpft drei Signale:
- **Formative Abschnitts-Checkpoints (+15 XP):** diagnostische Prüfungen direkt im Lernfluss mit sofortigem technischen Feedback.
- **Tägliche Streaks & Mastery-Abzeichen:** Erfassung von Lernserien und modularen Quiz-Ergebnissen.
- **Dual-Tier-PRO-Zugang:** Basisrunden in \`/interview\` und sämtliche Lektionen stehen Free-Nutzern offen, während vollständige Senior-Lückenberichte im **AI Technical Interview Simulator**, Sprachmodus und unbegrenzte Sitzungen den PRO-Status prüfen.

Client-Flags im \`localStorage\` wird niemals vertraut. Jeder privilegierte Aufruf an \`/api/interview\` und jeder Cloud-Sync über \`/api/progress\` prüft das signierte Supabase-JWT gegen PostgreSQL-RLS-Regeln:

\`\`\`sql
-- Isolation persönlicher Lerntelemetrie über das JWT-Subjekt
alter table learner_progress enable row level security;

create policy "Learners read own telemetry"
  on learner_progress for select
  using (auth.uid() = user_id);

create policy "Learners upsert own XP and streaks"
  on learner_progress for insert
  with check (auth.uid() = user_id);

create policy "Learners update own XP and streaks"
  on learner_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
\`\`\`

### Defense-in-Depth für PostgREST & Route Handler
- **Serverseitige Rechteprüfung:** Client-\`UPDATE\`-Regeln auf der PRO-Berechtigungstabelle sind deaktiviert; nur serverseitige Abläufe mit privilegierten Zugangsdaten aktualisieren den Tarif.
- **Geräteübergreifende Zusammenführung:** Beim Login über Google OAuth auf einem zweiten Gerät führt Zustand v5 lokale Checkpoints und Streak-Zeitstempel mit dem PostgREST-Stand zusammen, sodass verdiente **+15 XP** erhalten bleiben.
- **Gehärteter Edge-Perimeter:** Alle Next.js Route Handler (\`/api/progress\`, \`/api/interview\`, \`/api/notebooklm\`, \`/api/revalidate\`) liegen hinter **Cloudflare WAF**, TLS und strengen Headern (\`Content-Security-Policy\`, \`HSTS\`, \`X-Content-Type-Options: nosniff\`), abgesichert durch **225/225 Vitest-4-TDD-Tests**.`,
  },
}
