import type { BlogPost } from '../types'

export const openFoodDataApiHeadlessIntegrationUnitritionPost: BlogPost = {
  slug: 'open-food-data-api-headless-integration-unitrition',
  title: {
    en: 'Open Food Data APIs in Headless Architecture: USDA FoodData Central, ANSES CIQUAL & Open Food Facts in Unitrition',
    ua: 'Інтеграція відкритих харчових API у Headless-архітектурі: USDA FoodData Central, ANSES CIQUAL і Open Food Facts у Unitrition',
    es: 'Integración de APIs Abiertas de Alimentos en Arquitectura Headless: USDA FoodData Central, ANSES CIQUAL y Open Food Facts en Unitrition',
    de: 'Integration offener Lebensmittel-APIs in Headless-Architekturen: USDA FoodData Central, ANSES CIQUAL & Open Food Facts in Unitrition',
  },
  description: {
    en: 'Engineering blueprint for Unitrition (Food Composition Calculator & Meal Builder): integrating Open Food Data APIs (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) with Next.js 16, Express API, EU Regulation 1169/2011 & US FDA 21 CFR 101.9 Nutrition Label Studio, and 11 non-disease dietary frameworks.',
    ua: 'Інженерний посібник для Unitrition (калькулятор харчового складу та конструктор страв): інтеграція відкритих баз USDA FoodData Central, ANSES CIQUAL і Open Food Facts у Next.js 16 та Express API, студія етикеток EU 1169/2011 і US FDA 21 CFR 101.9 та 11 дієтичних фреймворків.',
    es: 'Guía técnica de Unitrition (calculadora de composición alimentaria y constructor de comidas): integración de APIs abiertas (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) con Next.js 16, Express API, estudio de etiquetas UE 1169/2011 y US FDA 21 CFR 101.9 y 11 marcos dietéticos equilibrados.',
    de: 'Technischer Leitfaden für Unitrition (Nährwertrechner & Mahlzeiten-Konfigurator): Integration offener Lebensmittel-APIs (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) mit Next.js 16, Express-API, EU 1169/2011 & US FDA 21 CFR 101.9 Etiketten-Studio sowie 11 ausgewogenen Ernährungsmodellen.',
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
  tags: ['USDA API', 'ANSES CIQUAL', 'Open Food Facts', 'Next.js 16', 'Headless WordPress', 'Supabase RLS', 'TypeScript'],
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
        en: 'Food Composition Calculator & Meal Builder integrating Open Food Data APIs (USDA FoodData Central, ANSES CIQUAL, Open Food Facts), EU Regulation 1169/2011 & US FDA 21 CFR 101.9 Nutrition Label Studio, and 11 non-disease dietary frameworks.',
        ua: 'Калькулятор харчового складу та конструктор страв з інтеграцією USDA FoodData Central, ANSES CIQUAL і Open Food Facts, студією етикеток EU 1169/2011 та US FDA 21 CFR 101.9 і 11 дієтичними фреймворками.',
        es: 'Calculadora de composición alimentaria y constructor de comidas con USDA FoodData Central, ANSES CIQUAL y Open Food Facts, estudio de etiquetas UE 1169/2011 y US FDA 21 CFR 101.9 y 11 marcos dietéticos.',
        de: 'Nährwertrechner & Mahlzeiten-Konfigurator mit USDA FoodData Central, ANSES CIQUAL und Open Food Facts, EU 1169/2011 & US FDA 21 CFR 101.9 Etiketten-Studio sowie 11 ausgewogenen Ernährungsmodellen.',
      },
    },
  ],
  tldr: {
    en: [
      'Calling Open Food Data APIs like USDA FoodData Central directly from browser clients exposes API keys, triggers 429 rate limits, and hurts Core Web Vitals.',
      'Working solo with a Spec-Driven AI workflow, I built a dedicated Node.js + Express API and Next.js 16 server layer unifying USDA FoodData Central, French ANSES CIQUAL, and Open Food Facts with sub-30ms cached responses.',
      'In Unitrition (Food Composition Calculator & Meal Builder), deterministic normalization separates EU Regulation 1169/2011 (fiber already excluded) from US FDA 21 CFR 101.9 panels (fiber included in total carbs), powering Bread Units conversion and SVG/PNG Nutrition Label Studio exports across 11 non-disease dietary frameworks.',
      'Meal logs stay local-first in browser IndexedDB by default with zero signup required, while opt-in Supabase PostgreSQL + Row Level Security (RLS) handles cross-device sync.',
    ],
    ua: [
      'Прямі запити з браузера до відкритих баз на кшталт USDA FoodData Central розкривають ключі API, викликають ліміти 429 та погіршують Core Web Vitals.',
      'Працюючи solo with a Spec-Driven AI workflow, я побудував окремий Node.js + Express API та серверний шар Next.js 16 для уніфікації USDA FoodData Central, французької бази ANSES CIQUAL і Open Food Facts із кешуванням <30мс.',
      'У Unitrition (калькулятор харчового складу та конструктор страв) нормалізація чітко розрізняє регламент EU 1169/2011 (клітковина вже виключена) та US FDA 21 CFR 101.9 (клітковина входить у загальні вуглеводи) для Хлібних Одиниць і макетів етикеток SVG/PNG у межах 11 збалансованих дієтичних фреймворків.',
      'Щоденники страв за замовчуванням зберігаються локально в IndexedDB браузера без реєстрації, а опціональний Supabase PostgreSQL із RLS відповідає за синхронізацію.',
    ],
    es: [
      'Consultar APIs abiertas como USDA FoodData Central directamente desde el navegador expone claves privadas, provoca bloqueos 429 y degrada Core Web Vitals.',
      'Trabajando en solitario con un flujo Spec-Driven AI, construí una API dedicada en Node.js + Express junto a Next.js 16 que unifica USDA FoodData Central, ANSES CIQUAL y Open Food Facts con respuestas cacheadas en <30ms.',
      'En Unitrition (calculadora de composición alimentaria y constructor de comidas), la normalización distingue entre el Reglamento UE 1169/2011 (fibra ya descontada) y US FDA 21 CFR 101.9 (fibra incluida en totales), calculando Raciones de Hidratos y borradores SVG/PNG en 11 marcos dietéticos equilibrados.',
      'Los registros permanecen en IndexedDB local por defecto sin registro obligatorio, mientras Supabase PostgreSQL con Row Level Security (RLS) gestiona la sincronización opcional.',
    ],
    de: [
      'Direkte Browser-Abfragen an offene Lebensmittel-APIs wie USDA FoodData Central legen API-Keys offen, führen zu 429-Rate-Limits und verschlechtern Core Web Vitals.',
      'Im Solo-Workflow mit Spec-Driven AI habe ich eine dedizierte Node.js + Express-API und eine Next.js-16-Serverschicht entwickelt, die USDA FoodData Central, ANSES CIQUAL und Open Food Facts mit gecachten Antworten unter 30 ms vereinen.',
      'In Unitrition (Nährwertrechner & Mahlzeiten-Konfigurator) trennt die Normalisierung sauber zwischen EU-Verordnung 1169/2011 (Ballaststoffe bereits abgezogen) und US FDA 21 CFR 101.9 (Ballaststoffe enthalten) für Broteinheiten und SVG/PNG-Etiketten über 11 ausgewogene Ernährungsmodelle.',
      'Mahlzeiten bleiben standardmäßig lokal in IndexedDB ohne Registrierung, während optionales Supabase PostgreSQL mit Row Level Security (RLS) die Gerätesynchronisierung übernimmt.',
    ],
  },
  content: {
    en: `## 1. Executive Summary & Open Food Data API Architecture

Consumer and food-maker utilities rely on large public reference databases such as **USDA FoodData Central**, French **ANSES CIQUAL**, and **Open Food Facts**. Calling those upstream APIs directly from client-side JavaScript exposes credentials, triggers 429 throttling, and forces browsers to parse inconsistent schemas.

Building **Unitrition** (\`unitrition.info\`) - a **Food Composition Calculator & Meal Builder** and **EU Regulation 1169/2011 & US FDA 21 CFR 101.9 Nutrition Label Studio** - solo with a Spec-Driven AI workflow, I engineered a **Server-Side Express API & Next.js 16 Proxy Architecture** alongside **Headless WordPress CMS**. This pipeline normalizes heterogeneous nutrient payloads into strict TypeScript models, preserves mineral null-safety indicators, applies jurisdiction-aware carbohydrate math across **11 non-disease dietary frameworks**, and stores user meal logs **local-first in IndexedDB** with optional **Supabase PostgreSQL RLS** sync.

| Integration Pattern | Direct Browser \`fetch()\` | WordPress PHP AJAX | Dedicated Express API + Next.js 16 SSR |
| :--- | :--- | :--- | :--- |
| **API Key Security** | Exposed in bundle | Safe on server | **Masked on server** |
| **Upstream Latency** | Uncached (500-1,200ms) | Slow PHP bootstrap | **Cached (< 30ms P95)** |
| **Multi-Source Schema** | Raw disparate payloads | Coupled to \`wp_posts\` | **Normalized TypeScript + null-safety** |
| **User Privacy** | Local or unsecured | Shared \`wp_users\` DB | **Local-first IndexedDB + opt-in Supabase RLS** |

---

## 2. Jurisdiction-Aware Carbohydrate & Mineral Normalization

1. **EU Regulation 1169/2011 vs US FDA 21 CFR 101.9 Rules:** European nutrition tables already exclude dietary fiber from declared carbohydrates, whereas US FDA Nutrition Facts panels include fiber in total carbohydrates. The normalization engine adjusts available carbs before computing 10g, 12g, or 15g Bread Units and formatting print-ready SVG/PNG label drafts.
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

Combining **Next.js 16 App Router**, **Headless WordPress**, a dedicated **Express API** for **Open Food Data APIs (USDA FoodData Central, ANSES CIQUAL, Open Food Facts)**, and **local-first IndexedDB** gives Unitrition sub-second responsiveness across **11 non-disease dietary frameworks** and **EU Regulation 1169/2011 & US FDA 21 CFR 101.9** nutrition label exports while keeping user data private by default.`,

    ua: `## 1. Огляд архітектури інтеграції відкритих харчових баз

Калькулятори харчового складу та студії харчових етикеток спираються на великі публічні бази даних, зокрема **USDA FoodData Central**, французьку **ANSES CIQUAL** і **Open Food Facts**. Прямі запити з браузера розкривають ключі API, викликають блокування 429 і змушують клієнт розбирати суперечливі схеми даних.

Розробляючи **Unitrition** (\`unitrition.info\`) - **калькулятор харчового складу, конструктор страв та студію етикеток EU 1169/2011 і US FDA 21 CFR 101.9** - solo with a Spec-Driven AI workflow, я побудував **окремий Express API та серверний шар Next.js 16** разом із **Headless WordPress CMS**. Пайплайн уніфікує формати нутрієнтів у типізовані моделі TypeScript, зберігає індикатори повноти мінеральних даних (null-safety), виконує юрисдикційний облік вуглеводів для **11 збалансованих дієтичних фреймворків** і зберігає щоденники **локально в IndexedDB** з опціональною синхронізацією у **Supabase PostgreSQL RLS**.

| Патерн інтеграції | Прямий \`fetch()\` з браузера | WordPress PHP AJAX | Окремий Express API + Next.js 16 SSR |
| :--- | :--- | :--- | :--- |
| **Безпека ключів API** | Відкриті в бандлі | На сервері | **Захищені на сервері** |
| **Затримка відповідей** | Без кешу (500-1200мс) | Повільний PHP | **Кеш < 30мс P95** |
| **Схеми даних** | Розрізнені формати | Прив’язка до \`wp_posts\` | **Нормалізований TypeScript + null-safety** |
| **Приватність даних** | Без синхронізації | Спільна БД \`wp_users\` | **Local-first IndexedDB + опціональний Supabase RLS** |

---

## 2. Юрисдикційний облік вуглеводів та прозорість даних

1. **Регламент EU 1169/2011 та US FDA 21 CFR 101.9:** Європейські етикетки вже виключають клітковину із заявлених вуглеводів, тоді як у США вона входить до загального показника. Рушій враховує юрисдикцію перед конвертацією у Хлібні Одиниці (10г, 12г або 15г) та генерацією SVG/PNG-макетів етикеток.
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

Поєднання **Next.js 16 App Router**, **Headless WordPress**, окремого **Express API** для відкритих харчових баз (**USDA FoodData Central, ANSES CIQUAL, Open Food Facts**) та **local-first IndexedDB** забезпечує Unitrition миттєвий пошук, підтримку **11 збалансованих дієтичних фреймворків** та готові макети етикеток **EU 1169/2011 і US FDA 21 CFR 101.9**.`,

    es: `## 1. Resumen de arquitectura e integración de APIs abiertas de alimentos

Las utilidades de composición alimentaria y etiquetado dependen de bases públicas de referencia como **USDA FoodData Central**, **ANSES CIQUAL** y **Open Food Facts**. Consultarlas directamente desde el navegador expone claves privadas, provoca límites 429 y obliga a normalizar esquemas dispares en cliente.

Desarrollando **Unitrition** (\`unitrition.info\`) - una **calculadora de composición alimentaria, constructor de comidas y estudio de etiquetas UE 1169/2011 y US FDA 21 CFR 101.9** - en solitario con un flujo Spec-Driven AI, diseñé una **API Express dedicada junto a Next.js 16** y **Headless WordPress CMS**. Este flujo unifica nutrientes en modelos estrictos de TypeScript, conserva alertas de datos minerales ausentes, aplica cálculo normativo en **11 marcos dietéticos equilibrados** y guarda los registros **local-first en IndexedDB** con sincronización opcional en **Supabase PostgreSQL RLS**.

| Patrón de integración | \`fetch()\` directo en navegador | WordPress PHP AJAX | API Express + Next.js 16 SSR |
| :--- | :--- | :--- | :--- |
| **Seguridad de claves** | Expuestas en bundle | En servidor | **Ocultas en servidor** |
| **Latencia** | Sin caché (500-1.200ms) | Arranque PHP lento | **Caché < 30ms P95** |
| **Esquema de datos** | Payloads heterogéneos | Acoplado a \`wp_posts\` | **TypeScript normalizado + null-safety** |
| **Privacidad** | Sin sincronización | BD compartida \`wp_users\` | **IndexedDB local-first + Supabase RLS opcional** |

---

## 2. Cálculo normativo y transparencia de micronutrientes

1. **Reglamento UE 1169/2011 frente a US FDA 21 CFR 101.9:** El etiquetado europeo ya descuenta la fibra de los hidratos declarados, mientras que el formato US FDA la incluye en el total. El motor ajusta los gramos disponibles antes de calcular Raciones de 10g, 12g o 15g y generar borradores SVG/PNG.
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

La combinación de **Next.js 16 App Router**, **Headless WordPress**, **API Express** para **APIs abiertas de alimentos (USDA FoodData Central, ANSES CIQUAL, Open Food Facts)** e **IndexedDB local-first** permite a Unitrition ofrecer **11 marcos dietéticos equilibrados** y borradores de etiquetas **UE 1169/2011 y US FDA 21 CFR 101.9** con latencia mínima y privacidad por defecto.`,

    de: `## 1. Architektur-Überblick & Anbindung offener Lebensmittel-APIs

Nährwertrechner und Etiketten-Studios greifen auf umfangreiche öffentliche Referenzdatenbanken wie **USDA FoodData Central**, **ANSES CIQUAL** und **Open Food Facts** zurück. Direkte Browser-Abfragen legen API-Schlüssel offen, führen zu HTTP-429-Drosselungen und belasten das Frontend.

Bei der Entwicklung von **Unitrition** (\`unitrition.info\`) - einem **Nährwertrechner, Mahlzeiten-Konfigurator und EU 1169/2011 & US FDA 21 CFR 101.9 Etiketten-Studio** - im Solo-Workflow mit Spec-Driven AI habe ich eine **dedizierte Express-API mit Next.js 16** und **Headless WordPress CMS** kombiniert. Die Pipeline normalisiert heterogene Nährwertdaten in strikte TypeScript-Modelle, markiert fehlende Mineralwerte transparent (Null-Safety), wendet die Vorgaben der **EU-Verordnung 1169/2011 vs. US FDA 21 CFR 101.9** über **11 ausgewogene Ernährungsmodelle** an und speichert Protokolle **Local-First in IndexedDB** mit optionaler **Supabase PostgreSQL RLS**-Synchronisierung.

| Integrationsmuster | Direkter Browser-\`fetch()\` | WordPress PHP AJAX | Express-API + Next.js 16 SSR |
| :--- | :--- | :--- | :--- |
| **API-Key-Schutz** | Im Bundle sichtbar | Serverseitig | **Serverseitig geschützt** |
| **Antwortzeit** | Uncached (500-1.200ms) | PHP-Overhead | **Gecacht (< 30 ms P95)** |
| **Datenschema** | Uneinheitliche JSONs | An \`wp_posts\` gekoppelt | **Normalisiertes TypeScript + Null-Safety** |
| **Datenschutz** | Lokal ohne Sync | Geteilte \`wp_users\`-DB | **Local-First IndexedDB + optionales Supabase RLS** |

---

## 2. Rechtsraumkonforme Berechnung & Transparenz

1. **EU-Verordnung 1169/2011 vs. US FDA 21 CFR 101.9:** Europäische Nährwerttabellen rechnen Ballaststoffe bereits aus den Kohlenhydraten heraus, während US-FDA-Tabellen sie im Gesamtwert führen. Die Engine berücksichtigt dies vor der Umrechnung in 10g-, 12g- oder 15g-Broteinheiten und beim Export von SVG/PNG-Etiketten.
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

Durch **Next.js 16 App Router**, **Headless WordPress**, eine eigene **Express-API** für **offene Lebensmittel-APIs (USDA FoodData Central, ANSES CIQUAL, Open Food Facts)** und **Local-First-IndexedDB** liefert Unitrition schnelle Nährwertanalysen über **11 ausgewogene Ernährungsmodelle** sowie **EU 1169/2011 & US FDA 21 CFR 101.9**-Etikettenentwürfe bei maximalem Datenschutz.`,
  },
}
