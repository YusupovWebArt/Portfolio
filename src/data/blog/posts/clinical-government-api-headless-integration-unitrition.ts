import type { BlogPost } from '../types'

export const clinicalGovernmentApiHeadlessIntegrationUnitritionPost: BlogPost = {
  slug: 'clinical-government-api-headless-integration-unitrition',
  title: {
    en: 'Governmental & Open Food API Integrations in Headless Architecture: USDA FoodData Central, ANSES CIQUAL & Open Food Facts in Unitrition',
    ua: 'Інтеграція державних та відкритих харчових API у Headless-архітектурі: USDA FoodData Central, ANSES CIQUAL і Open Food Facts у Unitrition',
    es: 'Integración de APIs Gubernamentales y Abiertas de Alimentos en Arquitectura Headless: USDA FoodData Central, ANSES CIQUAL y Open Food Facts en Unitrition',
    de: 'Integration staatlicher und offener Lebensmittel-APIs in Headless-Architekturen: USDA FoodData Central, ANSES CIQUAL & Open Food Facts in Unitrition',
  },
  description: {
    en: 'An engineering blueprint for integrating public food-composition databases (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) into Next.js 16, Express API, and Headless WordPress with EU 1169/2011 vs US FDA math and local-first IndexedDB + Supabase privacy.',
    ua: 'Інженерний посібник з інтеграції відкритих баз харчового складу (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) у Next.js 16, Express API та Headless WordPress із розрахунками EU 1169/2011 і US FDA та локальним IndexedDB + Supabase.',
    es: 'Guía técnica para integrar bases públicas de composición alimentaria (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) en Next.js 16, Express API y WordPress Headless con cálculo UE 1169/2011 vs FDA y privacidad en IndexedDB + Supabase.',
    de: 'Ein technischer Leitfaden zur Integration öffentlicher Lebensmitteldatenbanken (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) in Next.js 16, Express-API und Headless WordPress mit EU-1169/2011-/US-FDA-Logik sowie IndexedDB + Supabase.',
  },
  date: '2026-11-02',
  readTime: {
    en: '9 min read',
    ua: '9 хв читання',
    es: '9 min de lectura',
    de: '9 Min. Lesezeit',
  },
  category: 'architecture-tco',
  categoryLabel: {
    en: 'Architecture & TCO',
    ua: 'Архітектура та TCO',
    es: 'Arquitectura y TCO',
    de: 'Architektur & TCO',
  },
  tags: ['USDA API', 'ANSES CIQUAL', 'Next.js 16', 'Headless WordPress', 'Supabase RLS', 'TypeScript'],
  author: {
    name: 'Artur Yusupov',
    role: {
      en: 'Fullstack Web Engineer & AI Developer',
      ua: 'Fullstack веб-інженер та AI-розробник',
      es: 'Ingeniero Web Fullstack y Desarrollador IA',
      de: 'Fullstack Web-Engineer & KI-Entwickler',
    },
  },
  coverImage: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-carb-units.webp',
  appliedProjects: [
    {
      projectId: 29000,
      slug: 'unitrition',
      name: 'Unitrition',
      note: {
        en: 'Food composition calculator integrating USDA FoodData Central, ANSES CIQUAL, and Open Food Facts with Bread Units conversion, EU 1169/2011 / US FDA label drafts, and 11 dietary frameworks.',
        ua: 'Калькулятор харчового складу з інтеграцією USDA FoodData Central, ANSES CIQUAL і Open Food Facts, конвертером Хлібних Одиниць, макетами етикеток EU 1169/2011 та US FDA і 11 дієтичними фреймворками.',
        es: 'Calculadora de composición alimentaria que integra USDA FoodData Central, ANSES CIQUAL y Open Food Facts con Raciones de Hidratos, etiquetas UE 1169/2011 y FDA y 11 marcos dietéticos.',
        de: 'Nährwertrechner mit Integration von USDA FoodData Central, ANSES CIQUAL und Open Food Facts, Broteinheiten-Umrechnung, EU-1169/2011-/US-FDA-Etiketten und 11 Ernährungsmodellen.',
      },
    },
    {
      projectId: 3000,
      slug: 'alldaymedicalcare',
      name: 'All Day Medical Care Clinic',
      note: {
        en: 'High-availability medical clinic portal engineered for patient accessibility, secure appointment scheduling, and HIPAA alignment.',
        ua: 'Високонадійний портал медичної клініки з доступністю для пацієнтів, безпечним записом на прийом та відповідністю стандартам HIPAA.',
        es: 'Portal médico de alta disponibilidad diseñado para accesibilidad de pacientes, reserva segura de citas y cumplimiento HIPAA.',
        de: 'Hochverfuegbares Klinikportal, entwickelt fuer Patientenbarrierefreiheit, sichere Terminbuchung und HIPAA-Konformitaet.',
      },
    },
  ],
  tldr: {
    en: [
      'Calling public food-composition APIs like USDA FoodData Central directly from browser clients exposes API keys, triggers 429 rate limits, and hurts Core Web Vitals.',
      'A dedicated Node.js + Express API and Next.js 16 server layer unify USDA FoodData Central, French ANSES CIQUAL, and Open Food Facts with sub-30ms cached responses.',
      'In Unitrition, deterministic normalization distinguishes EU 1169/2011 (fiber already excluded) from US FDA panels (fiber included in total carbs), computing Bread Units and SVG/PNG nutrition label drafts.',
      'Meal logs stay local-first in browser IndexedDB by default with zero signup required, while opt-in Supabase PostgreSQL + Row Level Security (RLS) handles cross-device sync.',
    ],
    ua: [
      'Прямі запити з браузера до публічних баз на кшталт USDA FoodData Central розкривають ключі API, викликають ліміти 429 та погіршують Core Web Vitals.',
      'Окремий Node.js + Express API та серверний шар Next.js 16 об’єднують USDA FoodData Central, французьку базу ANSES CIQUAL і Open Food Facts із кешуванням <30мс.',
      'У Unitrition нормалізація чітко розрізняє правила EU 1169/2011 (клітковина вже виключена) та US FDA (клітковина входить у загальні вуглеводи) для Хлібних Одиниць і макетів етикеток SVG/PNG.',
      'Щоденники страв за замовчуванням зберігаються локально в IndexedDB браузера без реєстрації, а опціональний Supabase PostgreSQL із RLS відповідає за синхронізацію.',
    ],
    es: [
      'Consultar bases públicas como USDA FoodData Central directamente desde el navegador expone claves privadas, provoca bloqueos 429 y degrada Core Web Vitals.',
      'Una API dedicada en Node.js + Express junto a Next.js 16 unifica USDA FoodData Central, ANSES CIQUAL y Open Food Facts con respuestas cacheadas en <30ms.',
      'En Unitrition, la normalización distingue entre UE 1169/2011 (fibra ya descontada) y US FDA (fibra incluida en totales), calculando Raciones de Hidratos y borradores SVG/PNG de etiquetas.',
      'Los registros permanecen en IndexedDB local por defecto sin registro obligatorio, mientras Supabase PostgreSQL con Row Level Security (RLS) gestiona la sincronización opcional.',
    ],
    de: [
      'Direkte Browser-Abfragen an offene Datenbanken wie USDA FoodData Central legen API-Keys offen, führen zu 429-Rate-Limits und verschlechtern Core Web Vitals.',
      'Eine dedizierte Node.js + Express-API und Next.js 16 vereinen USDA FoodData Central, ANSES CIQUAL und Open Food Facts mit gecachten Antworten unter 30 ms.',
      'In Unitrition trennt die Normalisierung sauber zwischen EU 1169/2011 (Ballaststoffe bereits abgezogen) und US FDA (Ballaststoffe enthalten) für Broteinheiten und SVG/PNG-Etiketten.',
      'Mahlzeiten bleiben standardmäßig lokal in IndexedDB ohne Registrierung, während optionales Supabase PostgreSQL mit Row Level Security (RLS) die Gerätesynchronisierung übernimmt.',
    ],
  },
  content: {
    en: `## 1. Executive Summary & Multi-Source Food Data Architecture

Consumer food-composition utilities and nutrition label tools rely on massive public reference databases such as **USDA FoodData Central**, French **ANSES CIQUAL**, and **Open Food Facts**. Calling those upstream APIs directly from client-side JavaScript exposes credentials, triggers 429 throttling, and forces browsers to parse inconsistent schemas.

In **Unitrition** (\`unitrition.info\`), we built a **Server-Side Express API & Next.js 16 Proxy Architecture** alongside **Headless WordPress CMS**. This pipeline normalizes heterogeneous nutrient payloads into strict TypeScript models, preserves mineral null-safety indicators, applies **EU 1169/2011 vs US FDA** carbohydrate math for **Bread Units** and **SVG/PNG nutrition labels**, and stores user meal logs **local-first in IndexedDB** with optional **Supabase PostgreSQL RLS** sync.

| Integration Pattern | Direct Browser \`fetch()\` | WordPress PHP AJAX | Dedicated Express API + Next.js 16 SSR |
| :--- | :--- | :--- | :--- |
| **API Key Security** | Exposed in bundle | Safe on server | **Masked on server** |
| **Upstream Latency** | Uncached (500-1,200ms) | Slow PHP bootstrap | **Cached (< 30ms P95)** |
| **Multi-Source Schema** | Raw disparate payloads | Coupled to \`wp_posts\` | **Normalized TypeScript + null-safety** |
| **User Privacy** | Local or unsecured | Shared \`wp_users\` DB | **Local-first IndexedDB + opt-in Supabase RLS** |

---

## 2. Jurisdiction-Aware Carbohydrate & Mineral Normalization

1. **EU 1169/2011 vs US FDA Rules:** European labels already exclude dietary fiber from declared carbohydrates, whereas US FDA Nutrition Facts include fiber in total carbohydrates. The normalization engine adjusts available carbs before computing 10g, 12g, or 15g Bread Units.
2. **Mineral Null-Safety Badges:** When an upstream entry omits magnesium, potassium, or iron, Unitrition surfaces explicit missing-data indicators rather than silently converting \`null\` to \`0\`.
3. **Zero-Signup Local-First Storage:** Meal logs and recipe formulations stay in browser \`IndexedDB\` by default, syncing to Supabase only when a user opts into cross-device sync.

\`\`\`typescript
export async function fetchNormalizedFoods(query: string) {
  const upstreamUrl = new URL('https://api.nal.usda.gov/fdc/v1/foods/search')
  upstreamUrl.searchParams.set('query', query)
  upstreamUrl.searchParams.set('pageSize', '15')

  const res = await fetch(upstreamUrl.toString(), {
    headers: { 'X-Api-Key': process.env.USDA_API_KEY ?? '' },
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error(\`Upstream status \${res.status}\`)
  return res.json()
}
\`\`\`

---

## 3. Summary

Combining **Next.js 16 App Router**, **Headless WordPress**, a dedicated **Express API**, and **local-first IndexedDB** gives Unitrition sub-second responsiveness across 11 dietary frameworks and EU/US nutrition label exports while keeping personal data private by default.`,

    ua: `## 1. Огляд архітектури інтеграції державних та відкритих харчових баз

Калькулятори харчового складу та студії харчових етикеток спираються на великі публічні бази даних, зокрема **USDA FoodData Central**, французьку **ANSES CIQUAL** і **Open Food Facts**. Прямі запити з браузера розкривають ключі API, викликають блокування 429 і змушують клієнт розбирати суперечливі схеми даних.

У **Unitrition** (\`unitrition.info\`) реалізовано **окремий Express API та серверний шар Next.js 16** разом із **Headless WordPress CMS**. Пайплайн уніфікує формати нутрієнтів у типізовані моделі TypeScript, зберігає індикатори повноти мінеральних даних (null-safety), виконує облік вуглеводів за правилами **EU 1169/2011 проти US FDA** для **Хлібних Одиниць** та **SVG/PNG-етикеток**, а щоденники зберігає **локально в IndexedDB** з опціональною синхронізацією у **Supabase PostgreSQL RLS**.

| Патерн інтеграції | Прямий \`fetch()\` з браузера | WordPress PHP AJAX | Окремий Express API + Next.js 16 SSR |
| :--- | :--- | :--- | :--- |
| **Безпека ключів API** | Відкриті в бандлі | На сервері | **Захищені на сервері** |
| **Затримка відповідей** | Без кешу (500-1200мс) | Повільний PHP | **Кеш < 30мс P95** |
| **Схеми даних** | Розрізнені формати | Прив’язка до \`wp_posts\` | **Нормалізований TypeScript + null-safety** |
| **Приватність даних** | Без синхронізації | Спільна БД \`wp_users\` | **Local-first IndexedDB + опціональний Supabase RLS** |

---

## 2. Юрисдикційний облік вуглеводів та прозорість даних

1. **Стандарти EU 1169/2011 та US FDA:** Європейські етикетки вже виключають клітковину із заявлених вуглеводів, тоді як у США вона входить до загального показника. Рушій враховує юрисдикцію перед конвертацією у Хлібні Одиниці (10г, 12г або 15г).
2. **Індикатори повноти мінералів:** Якщо у вихідному записі відсутній магній, калій чи залізо, інтерфейс чесно показує нестачу даних замість підміни \`null\` на \`0\`.
3. **Приватність без реєстрації:** Усі розрахунки й щоденники працюють локально в \`IndexedDB\`, а Supabase підключається лише за бажанням користувача.

\`\`\`typescript
export async function fetchNormalizedFoods(query: string) {
  const upstreamUrl = new URL('https://api.nal.usda.gov/fdc/v1/foods/search')
  upstreamUrl.searchParams.set('query', query)
  upstreamUrl.searchParams.set('pageSize', '15')

  const res = await fetch(upstreamUrl.toString(), {
    headers: { 'X-Api-Key': process.env.USDA_API_KEY ?? '' },
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error(\`Upstream status \${res.status}\`)
  return res.json()
}
\`\`\`

---

## 3. Підсумок

Поєднання **Next.js 16 App Router**, **Headless WordPress**, окремого **Express API** та **local-first IndexedDB** забезпечує Unitrition миттєвий пошук у базах USDA/CIQUAL/OFF, підтримку 11 дієтичних фреймворків та готові макети етикеток EU/FDA.`,

    es: `## 1. Resumen de arquitectura e integración de bases alimentarias abiertas

Las calculadoras de composición alimentaria y estudios de etiquetado dependen de bases públicas como **USDA FoodData Central**, **ANSES CIQUAL** y **Open Food Facts**. Consultarlas directamente desde el navegador expone claves privadas, provoca límites 429 y obliga a normalizar esquemas dispares en cliente.

En **Unitrition** (\`unitrition.info\`) diseñamos una **API Express dedicada junto a Next.js 16** y **Headless WordPress CMS**. Este flujo unifica nutrientes en modelos estrictos de TypeScript, conserva alertas de datos minerales ausentes, aplica cálculo normativo **UE 1169/2011 frente a US FDA** para **Raciones de Hidratos** y **etiquetas SVG/PNG**, y guarda los registros **local-first en IndexedDB** con sincronización opcional en **Supabase PostgreSQL RLS**.

| Patrón de integración | \`fetch()\` directo en navegador | WordPress PHP AJAX | API Express + Next.js 16 SSR |
| :--- | :--- | :--- | :--- |
| **Seguridad de claves** | Expuestas en bundle | En servidor | **Ocultas en servidor** |
| **Latencia** | Sin caché (500-1.200ms) | Arranque PHP lento | **Caché < 30ms P95** |
| **Esquema de datos** | Payloads heterogéneos | Acoplado a \`wp_posts\` | **TypeScript normalizado + null-safety** |
| **Privacidad** | Sin sincronización | BD compartida \`wp_users\` | **IndexedDB local-first + Supabase RLS opcional** |

---

## 2. Cálculo normativo y transparencia de micronutrientes

1. **UE 1169/2011 frente a US FDA:** El etiquetado europeo ya descuenta la fibra de los hidratos declarados, mientras que el formato US FDA la incluye en el total. El motor ajusta los gramos disponibles antes de calcular Raciones de 10g, 12g o 15g.
2. **Indicadores de integridad mineral:** Cuando una fuente omite hierro, potasio o magnesio, la interfaz muestra la ausencia del dato en lugar de convertir \`null\` en \`0\`.
3. **Local-first sin registro:** Las comidas y recetas permanecen en \`IndexedDB\` del navegador por defecto, usando Supabase solo si el usuario activa la sincronización.

\`\`\`typescript
export async function fetchNormalizedFoods(query: string) {
  const upstreamUrl = new URL('https://api.nal.usda.gov/fdc/v1/foods/search')
  upstreamUrl.searchParams.set('query', query)
  upstreamUrl.searchParams.set('pageSize', '15')

  const res = await fetch(upstreamUrl.toString(), {
    headers: { 'X-Api-Key': process.env.USDA_API_KEY ?? '' },
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error(\`Upstream status \${res.status}\`)
  return res.json()
}
\`\`\`

---

## 3. Conclusión

La combinación de **Next.js 16 App Router**, **Headless WordPress**, **API Express** e **IndexedDB local-first** permite a Unitrition ofrecer 11 marcos dietéticos y borradores de etiquetas UE/FDA con latencia mínima y privacidad por defecto.`,

    de: `## 1. Architektur-Überblick & Anbindung öffentlicher Lebensmitteldatenbanken

Nährwertrechner und Etiketten-Studios greifen auf umfangreiche Referenzdatenbanken wie **USDA FoodData Central**, **ANSES CIQUAL** und **Open Food Facts** zurück. Direkte Browser-Abfragen legen API-Schlüssel offen, führen zu HTTP-429-Drosselungen und belasten das Frontend.

In **Unitrition** (\`unitrition.info\`) kombiniert die Architektur eine **dedizierte Express-API mit Next.js 16** und **Headless WordPress CMS**. Die Pipeline normalisiert heterogene Nährwertdaten in strikte TypeScript-Modelle, markiert fehlende Mineralwerte transparent (Null-Safety), wendet **EU 1169/2011 vs. US FDA** für **Broteinheiten** und **SVG/PNG-Etiketten** an und speichert Protokolle **Local-First in IndexedDB** mit optionaler **Supabase PostgreSQL RLS**-Synchronisierung.

| Integrationsmuster | Direkter Browser-\`fetch()\` | WordPress PHP AJAX | Express-API + Next.js 16 SSR |
| :--- | :--- | :--- | :--- |
| **API-Key-Schutz** | Im Bundle sichtbar | Serverseitig | **Serverseitig geschützt** |
| **Antwortzeit** | Uncached (500-1.200ms) | PHP-Overhead | **Gecacht (< 30 ms P95)** |
| **Datenschema** | Uneinheitliche JSONs | An \`wp_posts\` gekoppelt | **Normalisiertes TypeScript + Null-Safety** |
| **Datenschutz** | Lokal ohne Sync | Geteilte \`wp_users\`-DB | **Local-First IndexedDB + optionales Supabase RLS** |

---

## 2. Rechtsraumkonforme Berechnung & Transparenz

1. **EU 1169/2011 vs. US FDA:** Europäische Nährwerttabellen rechnen Ballaststoffe bereits aus den Kohlenhydraten heraus, während US-FDA-Tabellen sie im Gesamtwert führen. Die Engine berücksichtigt dies vor der Umrechnung in 10g-, 12g- oder 15g-Broteinheiten.
2. **Mineralwert-Transparenz:** Fehlen in einem Datensatz Werte für Eisen, Kalium oder Magnesium, weist Unitrition dies explizit aus, statt \`null\` still als \`0\` darzustellen.
3. **Local-First ohne Registrierung:** Mahlzeiten und Rezepturen bleiben standardmäßig in Browser-\`IndexedDB\`; Supabase wird erst bei aktivierter Synchronisierung genutzt.

\`\`\`typescript
export async function fetchNormalizedFoods(query: string) {
  const upstreamUrl = new URL('https://api.nal.usda.gov/fdc/v1/foods/search')
  upstreamUrl.searchParams.set('query', query)
  upstreamUrl.searchParams.set('pageSize', '15')

  const res = await fetch(upstreamUrl.toString(), {
    headers: { 'X-Api-Key': process.env.USDA_API_KEY ?? '' },
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error(\`Upstream status \${res.status}\`)
  return res.json()
}
\`\`\`

---

## 3. Fazit

Durch **Next.js 16 App Router**, **Headless WordPress**, eine eigene **Express-API** und **Local-First-IndexedDB** liefert Unitrition schnelle Nährwertanalysen über 11 Ernährungsmodelle sowie EU/US-Etikettenentwürfe bei maximalem Datenschutz.`,
  },
}
