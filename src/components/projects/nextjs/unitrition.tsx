import { Project } from '../project-types'

const unitrition: Project = {
  id: 29000,
  isPersonal: true,
  title: 'Unitrition',
  description:
    'A full-stack food composition calculator, meal builder, and nutrition label studio built with Next.js 16 (React 19), Headless WordPress, Supabase, and a custom Express API integrating USDA FoodData Central, ANSES CIQUAL, and Open Food Facts. Supports 11 balanced dietary frameworks, EU 1169/2011 & US FDA label drafts, Bread Units conversion, local-first IndexedDB privacy, and bilingual EN/ES content.',
  descriptionUa:
    'Full-stack калькулятор харчового складу, конструктор раціонів та студія харчових етикеток на базі Next.js 16 (React 19), Headless WordPress, Supabase та власного Express API з інтеграцією USDA FoodData Central, ANSES CIQUAL і Open Food Facts. Підтримує 11 збалансованих дієтичних фреймворків, макети етикеток EU 1169/2011 і US FDA, конвертер Хлібних Одиниць, локальну приватність IndexedDB та двомовність EN/ES.',
  descriptionEs:
    'Plataforma full-stack de cálculo de composición alimentaria, constructor de comidas y estudio de etiquetado nutricional desarrollada con Next.js 16 (React 19), Headless WordPress, Supabase y API Express conectada a USDA FoodData Central, ANSES CIQUAL y Open Food Facts. Soporta 11 marcos dietéticos equilibrados, borradores de etiquetas UE 1169/2011 y FDA, conversión de Raciones de Hidratos, privacidad local-first en IndexedDB y contenido bilingüe EN/ES.',
  descriptionDe:
    'Eine Fullstack-Plattform für Lebensmittel-Nährwertberechnung, Mahlzeitenplanung und Nährwertkennzeichnung auf Basis von Next.js 16 (React 19), Headless WordPress, Supabase und einer eigenen Express-API mit Anbindung an USDA FoodData Central, ANSES CIQUAL und Open Food Facts. Unterstützt 11 ausgewogene Ernährungsmodelle, EU-1169/2011- & US-FDA-Etikettenentwürfe, Broteinheiten-Umrechnung, Local-First-Datenschutz via IndexedDB sowie zweisprachige Inhalte (EN/ES).',
  fullDescription:
    'A consumer and food-maker software utility engineered for transparent food composition analysis, recipe formulation, and nutrition label formatting. Powered by Headless WordPress CMS, Next.js 16 (React 19 Server Components), Supabase authentication, local-first IndexedDB storage, and open public nutrition databases (USDA FoodData Central, ANSES CIQUAL, Open Food Facts). Features 11 dietary frameworks, jurisdiction-aware carbohydrate accounting (EU 1169/2011 vs US FDA), Bread Units conversion, relative glycemic load visualization, print-ready SVG/PNG label drafts, and bilingual EN/ES architecture.',
  fullDescriptionUa:
    'Програмна утиліта для прозорого аналізу харчового складу, моделювання рецептур та форматування харчових етикеток. Працює на Headless WordPress CMS, Next.js 16 (React 19 Server Components), Supabase Auth, локальному сховищі IndexedDB та відкритих базах даних (USDA FoodData Central, ANSES CIQUAL, Open Food Facts). Включає 11 дієтичних фреймворків, юрисдикційний облік вуглеводів (EU 1169/2011 та US FDA), конвертер Хлібних Одиниць, візуалізацію відносного глікемічного навантаження, векторні SVG/PNG-макети етикеток та двомовну архітектуру EN/ES.',
  fullDescriptionEs:
    'Utilidad de software para consumidores y elaboradores artesanales diseñada para el análisis transparente de composición alimentaria, formulación de recetas y maquetación de etiquetas nutricionales. Impulsada por Headless WordPress CMS, Next.js 16 (React 19 Server Components), autenticación Supabase, almacenamiento local-first en IndexedDB y bases de datos abiertas (USDA FoodData Central, ANSES CIQUAL y Open Food Facts). Incluye 11 marcos dietéticos, cálculo de carbohidratos según jurisdicción (UE 1169/2011 frente a FDA), conversión de Raciones de Hidratos, visualización de carga glucémica relativa, borradores SVG/PNG de etiquetas y arquitectura bilingüe EN/ES.',
  fullDescriptionDe:
    'Eine Software-Utility für Verbraucher und Lebensmittelhersteller zur transparenten Nährwertanalyse, Rezepturberechnung und Formatierung von Nährwerttabellen. Betrieben mit Headless WordPress CMS, Next.js 16 (React 19 Server Components), Supabase-Authentifizierung, Local-First-Speicherung in IndexedDB und offenen Nährwertdatenbanken (USDA FoodData Central, ANSES CIQUAL, Open Food Facts). Bietet 11 Ernährungsmodelle, rechtsraumkonforme Kohlenhydratberechnung (EU 1169/2011 vs. US FDA), Broteinheiten-Umrechnung, Visualisierung der relativen glykämischen Last, druckfertige SVG/PNG-Etikettenentwürfe sowie zweisprachige EN/ES-Architektur.',
  detailHeroLine: 'FULLSTACK · HEADLESS CMS · Spec-Driven AI SDLC',
  detailMetrics: [
    { value: '95+', label: 'PageSpeed', accent: 'green' },
    { value: '<1s', label: 'Page load', accent: 'green' },
    { value: 'SSR', label: 'Rendering', accent: 'darkGreen' },
    { value: 'CI/CD', label: 'Auto-deploy', accent: 'neutral' },
  ],
  architecture: {
    rows: [
      {
        rowLabel: 'CONTENT',
        steps: [
          { label: 'WordPress CMS' },
          { label: 'WP REST API' },
          { label: 'Next.js SSR / RSC', highlight: true },
          { label: 'Vercel CDN' },
        ],
      },
      {
        rowLabel: 'DATA',
        steps: [
          { label: 'USDA / CIQUAL / OFF' },
          { label: 'Node / Express API' },
          { label: 'Next.js SSR', highlight: true },
        ],
      },
      {
        rowLabel: 'PRIVACY & AUTH',
        steps: [
          { label: 'Local IndexedDB' },
          { label: 'Supabase Auth (Opt-in)' },
          { label: 'Next.js Proxy', highlight: true },
          { label: 'Protected Dashboard' },
        ],
      },
      {
        rowLabel: 'DEPLOY',
        steps: [
          { label: 'GitHub CI/CD' },
          { label: 'Vercel Edge' },
          { label: 'Cloudflare WAF / SSL', highlight: true },
        ],
      },
    ],
    description:
      'Two primary data streams converge at Next.js: educational food-science content from headless WordPress and open nutritional data from USDA FoodData Central, ANSES CIQUAL, and Open Food Facts via a dedicated Express API. Meal logs stay local-first in browser IndexedDB by default, with optional Supabase sync for authenticated accounts.',
    descriptionUa:
      'Два основні потоки даних сходяться у Next.js: освітній контент про харчову науку з Headless WordPress та відкриті нутриціологічні дані з USDA FoodData Central, ANSES CIQUAL і Open Food Facts через окремий Express API. Щоденники харчування за замовчуванням зберігаються локально в IndexedDB браузера з опціональною синхронізацією через Supabase.',
    descriptionEs:
      'Dos flujos principales convergen en Next.js: contenido divulgativo sobre ciencia de los alimentos desde Headless WordPress y datos nutricionales abiertos de USDA FoodData Central, ANSES CIQUAL y Open Food Facts mediante una API Express dedicada. Los registros de comidas permanecen en IndexedDB local por defecto, con sincronización opcional en Supabase.',
    descriptionDe:
      'Zwei primäre Datenströme laufen in Next.js zusammen: redaktionelle Inhalte zur Lebensmittelkunde aus Headless WordPress und offene Nährwertdaten aus USDA FoodData Central, ANSES CIQUAL und Open Food Facts über eine dedizierte Express-API. Mahlzeitenprotokolle bleiben standardmäßig lokal in IndexedDB gespeichert, mit optionaler Supabase-Synchronisierung.',
  },
  image:
    '/Portfolio/images/portfolio/thumbs/nextjs/unitrition/unitrition-hero-section.webp',
  fullScreenshot:
    '/Portfolio/images/portfolio/projects/nextjs/unitrition/screenshot-unitrition.webp',
  images: [
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-hero-section.webp',
      caption: 'Unitrition Hero Section - Food Composition Calculator & Meal Builder',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-diets.webp',
      caption: 'Interactive 11-Framework Dietary Explorer with Nutrient Composition Breakdown',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-carb-units.webp',
      caption: 'Bread Units Calculator with Jurisdiction-Aware EU 1169/2011 & US FDA Carb Accounting',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-ai-meal-plate-builder.webp',
      caption: 'Meal Builder - Dynamic Macro Balancing, Cooking Yield Factors & Portion Modeling',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-ai-meal-plate-builder-page.webp',
      caption: 'Complete Meal Builder Workspace with Relative Glycemic Load Curve & Label Studio',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-blog.webp',
      caption: 'Headless WordPress Food-Science Blog with Schema.org Structured Data',
    },
    {
      src: '/Portfolio/images/portfolio/sliders/nextjs/unitrition/unitrition-article-page.webp',
      caption: 'Educational Food Composition Guide with Open-Database Citations and Next.js Typography',
    },
  ],
  technologies: {
    frontend: [
      {
        short: 'Next.js 16',
        full: 'Next.js 16 (App Router) with Server Components (RSC), SSR, and generateMetadata()',
      },
      {
        short: 'React 19',
        full: 'React 19 - latest stable with React Server Components and strict TypeScript',
      },
      {
        short: 'TypeScript 5.9',
        full: 'TypeScript 5.9 - strict type safety across all domain engines, UI, and API layers',
      },
      {
        short: 'Tailwind CSS',
        full: 'Tailwind CSS 3.4 with @tailwindcss/typography plugin for clean editorial formatting',
      },
      {
        short: 'Recharts 3',
        full: 'Recharts 3 - relative glycemic load curves and macro/micronutrient distribution charts',
      },
      {
        short: 'Node.js 24 LTS',
        full: 'Node.js 24 LTS runtime environment for builds and server-side execution',
      },
    ],
    backend: [
      {
        short: 'Node.js + Express',
        full: 'Node.js & Express - dedicated API for food search aggregation, AI parsing, and quota enforcement',
      },
      {
        short: 'Supabase (PostgreSQL)',
        full: 'Supabase managed PostgreSQL for optional cloud sync, saved recipes, and user preferences',
      },
    ],
    api: [
      {
        short: 'USDA / CIQUAL / OFF',
        full: 'Multi-source open nutrition data combining USDA FoodData Central, French ANSES CIQUAL, and Open Food Facts',
      },
      {
        short: 'WP REST API',
        full: 'WordPress REST API - headless content delivery for bilingual guides, categories, and media',
      },
      {
        short: 'Internal REST API',
        full: 'Internal Next.js API route handlers (/api/blog/views, /api/auth, /api/calculator)',
      },
    ],
    contentManagement: [
      {
        short: 'Headless WordPress',
        full: 'Headless WordPress CMS managing bilingual food-composition guides, open-database citations, and media assets.',
      },
    ],
    devopsSecurity: [
      {
        short: 'GitHub (CI/CD)',
        full: 'GitHub version control with automated Vitest, lint, typecheck, and deployment workflows',
      },
      {
        short: 'Vercel Deployment',
        full: 'Vercel deployment pipeline, Edge Network, and Serverless compute',
      },
      {
        short: 'Cloudflare WAF',
        full: 'Cloudflare CDN, DDoS mitigation, SSL/TLS encryption, and HTTP edge security headers',
      },
      {
        short: 'OWASP Security',
        full: 'OWASP-aligned input validation, iterative HTML sanitization, and endpoint rate limiting',
      },
    ],
    analytics: [
      {
        short: 'Google Analytics 4',
        full: 'GA4 integration tracking user journeys, tool usage, and bilingual engagement funnels',
      },
    ],
    aiTools: [
      {
        short: 'Spec-Driven AI SDLC',
        full: 'Spec-Driven Development (SDD) + TDD AI-Harness with automated safety and domain invariant test suites',
      },
      {
        short: 'OpenAI & Gemini APIs',
        full: 'Optional AI meal photo recognition and natural-language recipe text parsing with client-side EXIF stripping',
      },
    ],
    seo: [
      {
        short: 'Schema.org JSON-LD',
        full: 'Rich Schema.org structured data (SoftwareApplication, Article, BreadcrumbList, FAQPage, WebSite)',
      },
      {
        short: 'Next.js Metadata API',
        full: 'Dynamic Open Graph, Twitter Cards, canonical tags, and auto-generated social metadata',
      },
      {
        short: 'Hreflang (EN/ES)',
        full: 'Bilingual hreflang alternate links for English and Spanish multi-region indexing',
      },
      {
        short: 'Sitemap & robots.ts',
        full: 'Dynamic XML sitemap with real lastModified dates and programmatic robots.txt configuration',
      },
    ],
    technicalOptimization: [
      {
        short: 'Lighthouse 95+',
        full: 'Optimized to achieve 95+ PageSpeed scores and sub-second Largest Contentful Paint (LCP)',
      },
      {
        short: 'Image Optimization',
        full: 'Next.js Image component with WebP conversion, responsive sizes, and lazy loading',
      },
      {
        short: 'Code Splitting & RSC',
        full: 'Route-based code splitting and React Server Components reducing client JavaScript payload',
      },
    ],
    digitalMarketing: [
      {
        short: 'Editorial Workflow',
        full: 'Structured bilingual content pipeline focused on food chemistry, label literacy, and nutrient density',
      },
      {
        short: 'Open-Data Citations',
        full: 'Evidence-based food composition guides citing public databases (USDA FoodData Central, ANSES CIQUAL, EFSA, FDA)',
      },
      {
        short: 'SEO & GEO Architecture',
        full: 'Bidirectional internal linking connecting interactive calculators, food profiles, and bilingual guides',
      },
    ],
  },
  features: [
    {
      title: '11-Framework Food Composition Explorer',
      titleUa: 'Каталог харчового складу для 11 фреймворків',
      titleEs: 'Explorador de composición para 11 marcos dietéticos',
      titleDe: 'Nährwert-Explorer für 11 Ernährungsmodelle',
      description:
        'Objective nutrient profiling across 11 balanced dietary patterns (Ketogenic, Low-Fat, High-Fiber, Gluten-Free, Lactose-Free, DASH, Mediterranean, Paleo, Vegan, Low-FODMAP, General) with per-nutrient breakdowns and mineral null-safety badges.',
      descriptionUa:
        'Об’єктивне профілювання нутрієнтів для 11 збалансованих дієтичних патернів (Кето, Низькожирова, Висока клітковина, Безглютенова, Безлактозна, DASH, Середземноморська, Палео, Веганська, Low-FODMAP, Загальний) з індикаторами повноти мінеральних даних.',
      descriptionEs:
        'Perfilado objetivo de nutrientes en 11 patrones dietéticos equilibrados (Cetogénica, Baja en grasas, Alta en fibra, Sin gluten, Sin lactosa, DASH, Mediterránea, Paleo, Vegana, Baja en FODMAP, General) con indicadores de integridad mineral.',
      descriptionDe:
        'Objektive Nährwertprofilierung über 11 ausgewogene Ernährungsformen (Ketogen, Fettarm, Ballaststoffreich, Glutenfrei, Laktosefrei, DASH, Mediterran, Paleo, Vegan, Low-FODMAP, Allgemein) mit Transparenzhinweisen zu fehlenden Mineralwerten.',
    },
    {
      title: 'Bread Units & Available Carbs Calculator',
      titleUa: 'Калькулятор Хлібних Одиниць і доступних вуглеводів',
      titleEs: 'Calculadora de Raciones de Hidratos y Carbohidratos Disponibles',
      titleDe: 'Broteinheiten- & Kohlenhydrat-Rechner',
      description:
        'Jurisdiction-aware carbohydrate accounting distinguishing EU 1169/2011 (fiber already excluded) from US FDA panels (fiber included in total carbs), converting available grams into 10g, 12g, or 15g Bread Units.',
      descriptionUa:
        'Юрисдикційно точний облік вуглеводів із розрізненням стандартів EU 1169/2011 (клітковина вже виключена) та US FDA (клітковина входить у загальні вуглеводи) з конвертацією в Хлібні Одиниці (10г, 12г, 15г).',
      descriptionEs:
        'Cálculo de carbohidratos adaptado a cada normativa: UE 1169/2011 (fibra ya descontada) frente a FDA EE. UU. (fibra incluida en totales), con conversión a Raciones de 10g, 12g o 15g.',
      descriptionDe:
        'Rechtsraumkonforme Kohlenhydratberechnung zwischen EU 1169/2011 (Ballaststoffe bereits abgezogen) und US FDA (Ballaststoffe in Gesamtkohlenhydraten enthalten) mit Umrechnung in 10g-, 12g- oder 15g-Broteinheiten.',
    },
    {
      title: 'Meal Builder & Formulation Workspace',
      titleUa: 'Конструктор прийомів їжі та рецептур',
      titleEs: 'Constructor de comidas y formulación de recetas',
      titleDe: 'Mahlzeiten- & Rezeptur-Konfigurator',
      description:
        'Assemble multi-ingredient meals or recipes with real-time macro/micro aggregation, cooking yield factors (baking, roasting, boiling), optional AI photo/text parsing, and A4 PDF summary export.',
      descriptionUa:
        'Складання страв і рецептур із миттєвим підрахунком макро- і мікронутрієнтів, коефіцієнтами кулінарного виходу (випікання, запікання, варіння), опціональним AI-розпізнаванням фото/тексту та експортом PDF A4.',
      descriptionEs:
        'Crea comidas o recetas multi-ingrediente con cálculo en tiempo real de macros y micros, factores de rendimiento culinario (horneado, asado, cocción), análisis opcional por foto/texto con IA y exportación a PDF A4.',
      descriptionDe:
        'Zusammenstellen mehrteiliger Mahlzeiten und Rezepturen mit Echtzeit-Makro-/Mikro-Auswertung, Garverlust-/Ausbeutefaktoren, optionaler KI-Foto-/Texterkennung und A4-PDF-Export.',
    },
    {
      title: 'EU 1169/2011 & US FDA Label Studio',
      titleUa: 'Студія харчових етикеток EU 1169/2011 та US FDA',
      titleEs: 'Estudio de Etiquetas UE 1169/2011 y US FDA',
      titleDe: 'EU 1169/2011 & US FDA Etiketten-Studio',
      description:
        'Generate format-ready SVG and high-DPI PNG nutrition label drafts for European (per 100g + RI%) and US FDA Nutrition Facts layouts, complete with yield scaling, rounding rules, and allergen declarations.',
      descriptionUa:
        'Генерація готових до верстки макетів харчових етикеток у SVG та PNG високої роздільності за стандартами ЄС (на 100г + RI%) та US FDA з урахуванням виходу готової страви, правил округлення та алергенів.',
      descriptionEs:
        'Genera borradores de etiquetas nutricionales en SVG y PNG de alta resolución en formato europeo (por 100g + IR%) y US FDA Nutrition Facts, con ajuste de rendimiento, redondeo reglamentario y alérgenos.',
      descriptionDe:
        'Erstellung formatgerechter SVG- und hochauflösender PNG-Nährwerttabellen nach EU-1169/2011- (pro 100g + RI%) und US-FDA-Layout inkl. Ausbeuteskalierung, Rundungsregeln und Allergenhinweisen.',
    },
    {
      title: 'Relative Glycemic Load Visualization',
      titleUa: 'Візуалізація відносного глікемічного навантаження',
      titleEs: 'Visualización de carga glucémica relativa',
      titleDe: 'Visualisierung der relativen glykämischen Last',
      description:
        'Non-clinical educational Recharts visualization illustrating relative carbohydrate absorption speed and fiber/protein buffering for assembled meals.',
      descriptionUa:
        'Неклінічна освітня візуалізація на базі Recharts, що демонструє відносну швидкість засвоєння вуглеводів та буферний ефект клітковини й білка у складених стравах.',
      descriptionEs:
        'Visualización educativa no clínica con Recharts que ilustra la velocidad relativa de absorción de carbohidratos y el efecto amortiguador de la fibra y las proteínas.',
      descriptionDe:
        'Nicht-klinische, edukative Recharts-Visualisierung zur Veranschaulichung der relativen Kohlenhydrataufnahme und der Pufferwirkung von Ballaststoffen und Proteinen.',
    },
    {
      title: 'Local-First Privacy & Optional Auth',
      titleUa: 'Приватність Local-First та опціональна автентифікація',
      titleEs: 'Privacidad Local-First y autenticación opcional',
      titleDe: 'Local-First-Datenschutz & optionale Anmeldung',
      description:
        'Zero-signup core experience storing meal logs locally in browser IndexedDB, paired with optional Supabase email/password authentication for cross-device sync and Pro subscriptions.',
      descriptionUa:
        'Повноцінна робота без реєстрації зі збереженням щоденників локально в IndexedDB браузера та опціональна авторизація Supabase для синхронізації між пристроями і Pro-підписки.',
      descriptionEs:
        'Experiencia principal sin registro guardando registros localmente en IndexedDB del navegador, combinada con autenticación opcional en Supabase para sincronización multidispositivo y suscripciones Pro.',
      descriptionDe:
        'Nutzung der Kernfunktionen ohne Registrierung mit lokaler IndexedDB-Speicherung, ergänzt durch optionale Supabase-Anmeldung für Geräte-Sync und Pro-Abonnements.',
    },
    {
      title: 'Bilingual Architecture (EN/ES)',
      titleUa: 'Двомовна архітектура (EN/ES)',
      titleEs: 'Arquitectura bilingüe (EN/ES)',
      titleDe: 'Zweisprachige Architektur (EN/ES)',
      description:
        'Full English and Spanish localization across calculators, food catalog, nutrition labels, blog guides, hreflang tags, and dynamic metadata.',
      descriptionUa:
        'Повна локалізація англійською та іспанською для калькуляторів, каталогу продуктів, харчових етикеток, гайдів блогу, hreflang-тегів і динамічних метаданих.',
      descriptionEs:
        'Localización completa en inglés y español para calculadoras, catálogo de alimentos, etiquetas nutricionales, guías del blog, etiquetas hreflang y metadatos dinámicos.',
      descriptionDe:
        'Vollständige Englisch- und Spanisch-Lokalisierung für Rechner, Lebensmittelkatalog, Nährwerttabellen, Blog-Ratgeber, hreflang-Tags und dynamische Metadaten.',
    },
  ],
  challenges: [],
  challengesUa: [],
  challengesEs: [],
  challengesDe: [],
  solutions: [],
  solutionsUa: [],
  solutionsEs: [],
  solutionsDe: [],
  liveUrl: 'https://unitrition.info',
  githubUrl: '#',
  category: ['nextjs', 'wordpress'],
  deepDiveBlogSlug: 'unitrition-headless-food-composition-architecture',
}

export default unitrition
