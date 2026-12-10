import type { BlogPost } from '../types'

export const unitritionHeadlessFoodCompositionArchitecturePost: BlogPost = {
  slug: 'unitrition-headless-food-composition-architecture',
  isProjectDeepDive: true,
  title: {
    en: 'Unitrition Architecture Deep-Dive: Engineering a Food Composition Calculator & Nutrition Label Studio with Next.js 16, Headless WordPress & Supabase',
    ua: 'Повний розбір архітектури Unitrition: калькулятор харчового складу та студія етикеток на Next.js 16, Headless WordPress і Supabase',
    es: 'Análisis de arquitectura Unitrition: calculadora de composición alimentaria y estudio de etiquetas con Next.js 16, WordPress Headless y Supabase',
    de: 'Unitrition Architektur-Deep-Dive: Nährwertrechner und Etiketten-Studio mit Next.js 16, Headless WordPress & Supabase',
  },
  description: {
    en: 'Technical breakdown of Unitrition (unitrition.info) - Food Composition Calculator & Meal Builder and EU Regulation 1169/2011 & US FDA 21 CFR 101.9 Nutrition Label Studio: Open Food Data APIs (USDA FoodData Central, ANSES CIQUAL, Open Food Facts), 11 non-disease dietary frameworks, and local-first IndexedDB privacy.',
    ua: 'Технічний розбір Unitrition (unitrition.info) - калькулятора харчового складу, конструктора страв і студії етикеток EU 1169/2011 та US FDA 21 CFR 101.9: відкриті харчові API (USDA FoodData Central, ANSES CIQUAL, Open Food Facts), 11 збалансованих дієтичних фреймворків і локальний IndexedDB.',
    es: 'Desglose técnico de Unitrition (unitrition.info) - calculadora de composición alimentaria, constructor de comidas y estudio de etiquetas UE 1169/2011 y US FDA 21 CFR 101.9: APIs abiertas (USDA FoodData Central, ANSES CIQUAL, Open Food Facts), 11 marcos dietéticos equilibrados e IndexedDB local-first.',
    de: 'Technischer Deep-Dive zu Unitrition (unitrition.info) - Nährwertrechner, Mahlzeiten-Konfigurator und EU 1169/2011 & US FDA 21 CFR 101.9 Etiketten-Studio: offene Lebensmittel-APIs (USDA FoodData Central, ANSES CIQUAL, Open Food Facts), 11 ausgewogene Ernährungsmodelle und Local-First-IndexedDB.',
  },
  date: '2026-10-21',
  readTime: {
    en: '8 min read',
    ua: '8 хв читання',
    es: '8 min de lectura',
    de: '8 Min. Lesezeit',
  },
  category: 'architecture-comparison',
  categoryLabel: {
    en: 'System Architecture',
    ua: 'Системна архітектура',
    es: 'Arquitectura de Sistemas',
    de: 'Systemarchitektur',
  },
  tags: ['Next.js 16', 'Headless WordPress', 'Supabase', 'USDA API', 'TypeScript', 'Schema.org'],
  author: {
    name: 'Artur Yusupov',
    role: {
      en: 'Fullstack Web Engineer & AI Developer',
      ua: 'Fullstack веб-інженер та AI-розробник',
      es: 'Ingeniero Web Fullstack y Desarrollador IA',
      de: 'Fullstack Web-Engineer & KI-Entwickler',
    },
  },
  coverImage: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-hero-section.webp',
  appliedProjects: [
    {
      projectId: 29000,
      slug: 'unitrition',
      name: 'Unitrition',
      note: {
        en: 'Full-stack food composition calculator, meal builder, and EU 1169/2011 / US FDA nutrition label studio built with Next.js 16, Headless WordPress, Supabase, and Express.',
        ua: 'Full-stack калькулятор харчового складу, конструктор страв і студія харчових етикеток EU 1169/2011 та US FDA на Next.js 16, Headless WordPress, Supabase та Express.',
        es: 'Calculadora de composición alimentaria, constructor de comidas y estudio de etiquetas UE 1169/2011 y US FDA con Next.js 16, WordPress Headless, Supabase y Express.',
        de: 'Fullstack-Nährwertrechner, Mahlzeiten-Konfigurator und EU-1169/2011-/US-FDA-Etiketten-Studio auf Basis von Next.js 16, Headless WordPress, Supabase und Express.',
      },
    },
  ],
  tldr: {
    en: [
      'Decoupled Hybrid Architecture: Headless WordPress serves bilingual food-science guides via REST API, while Next.js 16 App Router (React 19 RSC) renders sub-second interactive calculators and label tools.',
      'Multi-Source Open Nutrition API: A dedicated Node.js + Express backend normalizes payloads across USDA FoodData Central, French ANSES CIQUAL, and Open Food Facts with mineral null-safety indicators.',
      'Jurisdiction-Aware Formatting: Separates EU 1169/2011 (fiber already excluded) from US FDA panels (fiber included in total carbs), powering Bread Units (10g/12g/15g) conversion and print-ready SVG/PNG nutrition label drafts.',
      'Local-First Privacy: Meal logs remain in browser IndexedDB by default with zero signup required, complemented by optional Supabase Auth + PostgreSQL sync.',
    ],
    ua: [
      'Розділена гібридна архітектура: Headless WordPress постачає двомовні гайди через REST API, а Next.js 16 App Router (React 19 RSC) рендерить швидкі інтерактивні калькулятори та студію етикеток.',
      'Мультиджерельний API відкритих даних: окремий бекенд на Node.js + Express нормалізує дані з USDA FoodData Central, ANSES CIQUAL та Open Food Facts з індикаторами повноти мінералів.',
      'Юрисдикційна точність: розрізняє стандарти EU 1169/2011 (клітковина вже виключена) та US FDA (клітковина входить у загальні вуглеводи) для точного розрахунку Хлібних Одиниць (10г/12г/15г) та SVG/PNG-етикеток.',
      'Приватність Local-First: щоденники зберігаються локально в IndexedDB без обов’язкової реєстрації, а Supabase Auth + PostgreSQL доступні опціонально для синхронізації.',
    ],
    es: [
      'Arquitectura híbrida desacoplada: WordPress Headless publica guías bilingües vía REST API mientras Next.js 16 App Router (React 19 RSC) ejecuta calculadoras interactivas y el estudio de etiquetas.',
      'API de datos abiertos multi-fuente: un backend Node.js + Express unifica USDA FoodData Central, ANSES CIQUAL y Open Food Facts con indicadores de integridad mineral.',
      'Cálculo según normativa: distingue UE 1169/2011 (fibra ya descontada) frente a US FDA (fibra incluida en totales) para convertir Raciones de Hidratos (10g/12g/15g) y exportar etiquetas SVG/PNG.',
      'Privacidad Local-First: los registros permanecen en IndexedDB del navegador sin registro obligatorio, con sincronización opcional mediante Supabase Auth y PostgreSQL.',
    ],
    de: [
      'Entkoppelte Hybrid-Architektur: Headless WordPress liefert zweisprachige Fachbeiträge per REST API, während Next.js 16 App Router (React 19 RSC) schnelle interaktive Rechner und das Etiketten-Studio bereitstellt.',
      'Multi-Source Open-Data API: Ein eigener Node.js + Express-Service normalisiert Nährwertdaten aus USDA FoodData Central, ANSES CIQUAL und Open Food Facts inkl. Mineralwert-Transparenz.',
      'Rechtsraumkonforme Berechnung: Unterscheidet EU 1169/2011 (Ballaststoffe bereits abgezogen) von US FDA (Ballaststoffe in Gesamtkohlenhydraten) für Broteinheiten (10g/12g/15g) und SVG/PNG-Etiketten.',
      'Local-First-Datenschutz: Mahlzeiten bleiben standardmäßig lokal in IndexedDB ohne Registrierungszwang, ergänzt durch optionale Supabase-Authentifizierung und Sync.',
    ],
  },
  content: {
    en: `## 1. Executive Summary & Food Composition Engineering

Food makers, recipe developers, and nutrition-conscious users face a practical software challenge: open food databases vary wildly in structure, nutrient completeness, and regulatory carbohydrate definitions. Cross-referencing **EU 1169/2011** rules (where dietary fiber is already excluded from declared carbohydrates) against **US FDA** panels (where total carbohydrate includes fiber) frequently causes miscalculations in **Bread Units** and recipe labels.

**Unitrition** (\`unitrition.info\`) is a consumer and food-maker utility built to solve that problem cleanly. Combining **Headless WordPress CMS**, **Next.js 16 App Router (React 19)**, **Node.js + Express**, **Supabase**, and **local-first IndexedDB**, the platform unifies **USDA FoodData Central**, **ANSES CIQUAL**, and **Open Food Facts** into an 11-framework food composition explorer, Bread Units converter, meal & recipe formulation workspace, and SVG/PNG nutrition label studio.

---

## 2. Architecture Decision Records (ADR)

| Architectural Decision | Rejected Alternative | Engineering Rationale |
| :--- | :--- | :--- |
| **Next.js 16 RSC + Headless WordPress REST API** | Monolithic WordPress Theme with Custom AJAX | Keeps editorial publishing in WordPress while delivering a React 19 App Router frontend with **95+ PageSpeed** and clean client/server boundaries. |
| **Dedicated Express API Aggregating USDA, CIQUAL & OFF** | Direct Client-Side Requests to External APIs | Protects API credentials, normalizes heterogeneous nutrient schemas into a single typed model, and enforces rate limiting and caching. |
| **Local-First IndexedDB + Opt-In Supabase Auth** | Mandatory Server Account for Every User | Visitors can log meals and draft labels privately in browser IndexedDB without registration, syncing via Supabase only when opted in. |
| **Deterministic Regulatory Math + Educational Recharts** | Opaque Black-Box Scoring | Jurisdiction-aware EU Regulation 1169/2011 vs US FDA 21 CFR 101.9 math, cooking yield scaling, and educational relative glycemic load curves across 11 non-disease dietary frameworks remain fully transparent and testable. |

---

## 3. Jurisdiction-Aware Carb Accounting & Label Studio

Unlike generic calorie trackers, Unitrition models food formulation accurately:

1. **Multi-Database Normalization:** Ingredients fetched from USDA FoodData Central, ANSES CIQUAL, and Open Food Facts carry explicit mineral null-safety badges so missing micronutrients are never silently treated as zero.
2. **Cooking Yield & Moisture Retention:** The Meal Builder applies baking, roasting, and boiling yield factors before calculating per-100g finished-product nutrition facts.
3. **Format-Ready Label Exports:** Generates compliant **EU 1169/2011** (per 100g + RI%) and **US FDA** Nutrition Facts drafts in vector **SVG** and high-DPI **PNG**, alongside A4 PDF meal summaries.

\`\`\`typescript
export type CarbJurisdiction = 'EU_1169_2011' | 'US_FDA'

export function calculateAvailableCarbs(
  totalCarbsGrams: number,
  fiberGrams: number,
  jurisdiction: CarbJurisdiction,
): number {
  const raw =
    jurisdiction === 'US_FDA'
      ? totalCarbsGrams - fiberGrams
      : totalCarbsGrams
  return Math.max(0, Number(raw.toFixed(2)))
}
\`\`\`

---

## 4. Production Verification & Bilingual SEO

Every calculation engine and sanitization pipeline is guarded by automated Vitest suites under a Spec-Driven AI SDLC. Dedicated \`EN\` and \`ES\` routes emit \`hreflang\` alternates, dynamic Open Graph metadata, and \`Schema.org\` JSON-LD (\`SoftwareApplication\`, \`Article\`, \`BreadcrumbList\`) while sustaining **95+ Lighthouse** performance.`,

    ua: `## 1. Огляд архітектури та завдання аналізу харчового складу

Виробники крафтових продуктів, розробники рецептур і користувачі регулярно стикаються з розбіжностями між відкритими базами нутрієнтів і стандартами маркування. Наприклад, за регламентом **EU 1169/2011** клітковина вже виключена із заявлених вуглеводів, тоді як у панелях **US FDA** вона входить до загальних вуглеводів - що безпосередньо впливає на точність підрахунку **Хлібних Одиниць** та харчових етикеток.

**Unitrition** (\`unitrition.info\`) об’єднує **Headless WordPress CMS**, **Next.js 16 App Router (React 19)**, **Node.js + Express**, **Supabase** та локальне сховище **IndexedDB** у єдину утиліту з інтеграцією **USDA FoodData Central**, **ANSES CIQUAL** і **Open Food Facts**.

---

## 2. Ключові архітектурні рішення (ADR)

| Архітектурне рішення | Відхилена альтернатива | Інженерне обґрунтування |
| :--- | :--- | :--- |
| **Next.js 16 RSC + Headless WordPress REST API** | Монолітна тема WordPress з AJAX | Редакційні гайди керуються у WordPress, а користувачі отримують швидкий фронтенд на React 19 з **95+ PageSpeed**. |
| **Окремий Express API для USDA, CIQUAL та OFF** | Прямі запити з браузера до зовнішніх API | Захищає ключі API, уніфікує різні схеми нутрієнтів у єдину типізовану модель та забезпечує кешування і rate-limiting. |
| **Local-First IndexedDB + опціональний Supabase Auth** | Обов’язкова реєстрація для кожного візиту | Щоденники та чернетки етикеток зберігаються приватно в IndexedDB браузера, а хмарна синхронізація вмикається лише за бажанням. |
| **Детермінована математика + освітній Recharts** | Непрозорий скоринг | Прозорий облік EU 1169/2011 проти US FDA 21 CFR 101.9, коефіцієнти кулінарного виходу та освітня візуалізація відносного глікемічного навантаження для 11 збалансованих дієтичних фреймворків. |

---

## 3. Юрисдикційний облік вуглеводів та студія етикеток

1. **Нормалізація відкритих баз:** Дані з USDA, CIQUAL та Open Food Facts супроводжуються індикаторами повноти мінеральних значень (null-safety), щоб відсутні дані не підмінялися нулями.
2. **Фактори кулінарного виходу:** Конструктор рецептур враховує втрату або поглинання вологи під час випікання, запікання чи варіння перед розрахунком на 100г готового продукту.
3. **Експорт етикеток:** Генерація векторних **SVG** та **PNG** макетів етикеток **EU 1169/2011** і **US FDA**, а також експорт зведень у PDF формату A4.

\`\`\`typescript
export type CarbJurisdiction = 'EU_1169_2011' | 'US_FDA'

export function calculateAvailableCarbs(
  totalCarbsGrams: number,
  fiberGrams: number,
  jurisdiction: CarbJurisdiction,
): number {
  const raw =
    jurisdiction === 'US_FDA'
      ? totalCarbsGrams - fiberGrams
      : totalCarbsGrams
  return Math.max(0, Number(raw.toFixed(2)))
}
\`\`\`

---

## 4. Верифікація та двомовне SEO (EN/ES)

Математика розрахунків і санітизація даних покриті автотестами Vitest за методологією Spec-Driven AI SDLC. Двомовні маршрути \`EN/ES\` генерують \`hreflang\`, динамічні метадані та розмітку \`Schema.org\` при стабільних показниках **95+ Lighthouse**.`,

    es: `## 1. Resumen ejecutivo e ingeniería de composición alimentaria

Elaboradores artesanales, desarrolladores de recetas y usuarios se enfrentan a un reto técnico habitual: las bases de datos nutricionales abiertas difieren en estructura y reglas de etiquetado. Mientras la normativa **UE 1169/2011** excluye la fibra de los hidratos declarados, los paneles **US FDA** la incluyen en el total - generando errores en el cálculo de **Raciones de Hidratos** y etiquetas.

**Unitrition** (\`unitrition.info\`) combina **Headless WordPress CMS**, **Next.js 16 App Router (React 19)**, **Node.js + Express**, **Supabase** e **IndexedDB local-first** conectando **USDA FoodData Central**, **ANSES CIQUAL** y **Open Food Facts** en un explorador de 11 marcos dietéticos, conversor de Raciones, constructor de recetas y estudio de etiquetas SVG/PNG.

---

## 2. Registro de Decisiones de Arquitectura (ADR)

| Decisión de Arquitectura | Alternativa Descartada | Justificación de Ingeniería |
| :--- | :--- | :--- |
| **Next.js 16 RSC + WordPress Headless REST API** | Tema monolítico WordPress con AJAX | Mantiene la edición bilingüe en WordPress y ofrece un frontend React 19 con **95+ PageSpeed**. |
| **API Express agregando USDA, CIQUAL y OFF** | Llamadas directas desde el navegador | Protege claves privadas, normaliza esquemas heterogéneos y aplica caché y limitación de tasa. |
| **IndexedDB Local-First + Supabase Auth opcional** | Cuenta obligatoria para usar la app | Los registros permanecen privados en IndexedDB sin registro, sincronizando con Supabase solo de forma opcional. |
| **Cálculo normativo determinista + Recharts educativo** | Puntuaciones opacas | Diferenciación transparente entre UE 1169/2011 y US FDA, factores de rendimiento culinario y curva educativa de carga glucémica relativa. |

---

## 3. Cálculo por jurisdicción y estudio de etiquetas

1. **Normalización multi-fuente:** Los ingredientes de USDA, CIQUAL y Open Food Facts muestran indicadores claros cuando faltan micronutrientes, evitando confundir datos ausentes con cero.
2. **Factores de rendimiento culinario:** El constructor ajusta el peso tras horneado, asado o cocción antes de calcular valores por 100g.
3. **Exportación lista para maquetación:** Borradores **SVG** y **PNG** en formato **UE 1169/2011** y **US FDA**, más resúmenes PDF A4.

\`\`\`typescript
export type CarbJurisdiction = 'EU_1169_2011' | 'US_FDA'

export function calculateAvailableCarbs(
  totalCarbsGrams: number,
  fiberGrams: number,
  jurisdiction: CarbJurisdiction,
): number {
  const raw =
    jurisdiction === 'US_FDA'
      ? totalCarbsGrams - fiberGrams
      : totalCarbsGrams
  return Math.max(0, Number(raw.toFixed(2)))
}
\`\`\`

---

## 4. Verificación y SEO bilingüe (EN/ES)

Toda la lógica de cálculo está respaldada por pruebas automáticas en Vitest bajo un flujo Spec-Driven AI SDLC, con rutas \`EN/ES\`, \`hreflang\`, \`Schema.org\` JSON-LD y rendimiento **95+ Lighthouse**.`,

    de: `## 1. Architektur-Überblick & Nährwertberechnung

Lebensmittelhersteller, Rezeptentwickler und ernährungsbewusste Nutzer stehen vor einer klaren Software-Herausforderung: Offene Nährwertdatenbanken unterscheiden sich in ihrer Datenstruktur und den gesetzlichen Vorgaben. Während nach **EU 1169/2011** Ballaststoffe bereits aus den deklarierten Kohlenhydraten herausgerechnet sind, enthalten **US-FDA**-Tabellen diese im Gesamtwert - was bei **Broteinheiten** und Nährwerttabellen leicht zu Fehlern führt.

**Unitrition** (\`unitrition.info\`) vereint **Headless WordPress CMS**, **Next.js 16 App Router (React 19)**, **Node.js + Express**, **Supabase** und **Local-First-IndexedDB** mit den offenen Datenbanken **USDA FoodData Central**, **ANSES CIQUAL** und **Open Food Facts**.

---

## 2. Architektur-Entscheidungen (ADR)

| Architekturentscheidung | Verworfene Alternative | Technische Begründung |
| :--- | :--- | :--- |
| **Next.js 16 RSC + Headless WordPress REST API** | Monolithisches WordPress-Theme | Redaktionelle Pflege bleibt in WordPress, während das React-19-Frontend **95+ PageSpeed** erreicht. |
| **Eigene Express-API für USDA, CIQUAL & OFF** | Direkte Browser-Abfragen | Schützt API-Schlüssel, vereinheitlicht unterschiedliche Nährwertschemas und ermöglicht Caching sowie Rate-Limiting. |
| **Local-First IndexedDB + optionale Supabase Auth** | Registrierungszwang | Mahlzeiten und Etikettenentwürfe bleiben privat im Browser (IndexedDB); Cloud-Sync über Supabase ist rein optional. |
| **Deterministische Norm-Logik + edukative Recharts** | Intransparentes Scoring | Klare Trennung zwischen EU-Verordnung 1169/2011 und US FDA 21 CFR 101.9, Ausbeutefaktoren beim Kochen und edukative Kurven zur relativen glykämischen Last über 11 ausgewogene Ernährungsmodelle. |

---

## 3. Rechtsraumkonforme Kohlenhydrate & Etiketten-Studio

1. **Multi-Datenbank-Normalisierung:** Werte aus USDA, CIQUAL und Open Food Facts kennzeichnen fehlende Mineralstoffe transparent, statt sie stillschweigend als Null darzustellen.
2. **Gar- und Ausbeutefaktoren:** Der Mahlzeiten-Konfigurator berücksichtigt Back-, Brat- und Kochverluste vor der Berechnung pro 100g Endprodukt.
3. **Etiketten-Export:** Erzeugt druckfertige **SVG**- und **PNG**-Entwürfe nach **EU 1169/2011** und **US FDA** sowie A4-PDF-Zusammenfassungen.

\`\`\`typescript
export type CarbJurisdiction = 'EU_1169_2011' | 'US_FDA'

export function calculateAvailableCarbs(
  totalCarbsGrams: number,
  fiberGrams: number,
  jurisdiction: CarbJurisdiction,
): number {
  const raw =
    jurisdiction === 'US_FDA'
      ? totalCarbsGrams - fiberGrams
      : totalCarbsGrams
  return Math.max(0, Number(raw.toFixed(2)))
}
\`\`\`

---

## 4. Qualitätssicherung & zweisprachiges SEO (EN/ES)

Die gesamte Berechnungslogik ist über Vitest-Suiten im Spec-Driven AI SDLC abgesichert. Dedizierte \`EN/ES\`-Routen liefern \`hreflang\`, \`Schema.org\` JSON-LD und **95+ Lighthouse**-Werte.`,
  },
}
