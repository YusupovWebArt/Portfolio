import type { BlogPost } from '../types'

export const fullstackAiLabInMemoryContentCacheTreeGeneratorsPost: BlogPost = {
  slug: 'fullstack-ai-lab-in-memory-content-cache-tree-generators',
  title: {
    en: 'In-Memory Content Cache, Automated Tree Generators & MDX-RS Validator for 1,135+ Lessons in Fullstack AI Lab',
    ua: 'In-Memory контентний кеш, генератори дерев і валідатор MDX-RS для 1 135+ уроків у Fullstack AI Lab',
    es: 'Caché de Contenido en Memoria, Generadores de Árboles y Validador MDX-RS para 1.135+ Lecciones en Fullstack AI Lab',
    de: 'In-Memory-Content-Cache, automatische Tree-Generatoren & MDX-RS-Validator für 1.135+ Lektionen in Fullstack AI Lab',
  },
  description: {
    en: 'Why I built an in-memory content cache (lib/content.ts), automated AST tree generators, and a Rust MDX-RS syntax pre-validator (scripts/validate-content.mjs) to compile 1,135+ MDX lessons and 1,700+ static pages in 1.5 minutes instead of 21.6 minutes.',
    ua: 'Чому я створив in-memory контентний кеш (lib/content.ts), автоматизовані генератори дерев та пре-валідатор синтаксису Rust MDX-RS (scripts/validate-content.mjs) для компіляції 1 135+ MDX-уроків і 1 700+ статичних сторінок за 1.5 хвилини замість 21.6 хвилин.',
    es: 'Por qué construí una caché de contenido en memoria (lib/content.ts), generadores automáticos de árboles y un prevalidador sintáctico Rust MDX-RS (scripts/validate-content.mjs) para compilar 1.135+ lecciones MDX y 1.700+ páginas estáticas en 1.5 minutos frente a 21.6 minutos.',
    de: 'Warum ich einen In-Memory-Content-Cache (lib/content.ts), automatisierte AST-Tree-Generatoren und einen Rust-MDX-RS-Syntax-Pre-Validator (scripts/validate-content.mjs) entwickelt habe, um 1.135+ MDX-Lektionen und 1.700+ statische Seiten in 1,5 statt 21,6 Minuten zu kompilieren.',
  },
  date: '2026-12-17',
  readTime: {
    en: '8 min read',
    ua: '8 хв читання',
    es: '8 min de lectura',
    de: '8 Min. Lesezeit',
  },
  category: 'performance-cwv',
  categoryLabel: {
    en: 'Performance & Core Web Vitals',
    ua: 'Продуктивність та Core Web Vitals',
    es: 'Rendimiento y Core Web Vitals',
    de: 'Performance & Core Web Vitals',
  },
  tags: [
    'In-Memory Content Cache',
    'Automated Tree Generators',
    'MDX-RS',
    'Next.js 16',
    'Turbopack',
    'Node.js 24 LTS',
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
  coverImage: '/Portfolio/images/blog/cover-fullstack-ai-lab-in-memory-cache-tree-generators.svg',
  isProjectDeepDive: true,
  appliedProjects: [
    {
      projectId: 29100,
      slug: 'fullstack-ai-lab',
      name: 'Fullstack AI Lab',
      note: {
        en: 'Slashed Next.js 16.3 SSG build time from 21.6 minutes to 1.5 minutes (14x speedup) across 1,135+ MDX lessons, 1,700+ static routes, and 4 locales while guaranteeing 100% Rust mdxRs compiler safety.',
        ua: 'Скоротив час SSG-збірки Next.js 16.3 із 21.6 хвилин до 1.5 хвилин (прискорення у 14 разів) для 1 135+ MDX-уроків, 1 700+ статичних маршрутів і 4 мов із 100% безпекою компілятора Rust mdxRs.',
        es: 'Redujo el tiempo de compilación SSG en Next.js 16.3 de 21.6 minutos a 1.5 minutos (14x más rápido) para 1.135+ lecciones MDX, 1.700+ rutas estáticas y 4 idiomas con 100% de seguridad para Rust mdxRs.',
        de: 'Verkürzte die Next.js-16.3-SSG-Build-Zeit von 21,6 auf 1,5 Minuten (14x schneller) über 1.135+ MDX-Lektionen, 1.700+ statische Routen und 4 Sprachen bei 100 % Rust-mdxRs-Sicherheit.',
      },
    },
  ],
  tldr: {
    en: [
      'I built Fullstack AI Lab solo with a Spec-Driven AI workflow, replacing repeated per-locale disk reads and AST parsing with an in-memory content cache (lib/content.ts) that cut Next.js 16.3 SSG builds from 21.6 minutes to 1.5 minutes (a 14x speedup).',
      'Pre-build Automated Tree Generators generate module trees, lesson URL maps, multilingual navigation graphs across EN/RU/UK/ES, and the Internal Content API search index before static rendering begins.',
      'A dedicated pre-build validator (scripts/validate-content.mjs) binds directly to the native Rust MDX-RS compiler to catch unescaped < characters and raw JSX-like tags across all 1,135+ files in CI/CD before deployment.',
    ],
    ua: [
      'Я створив Fullstack AI Lab самостійно за Spec-Driven AI-воркфлоу, замінивши повторні дискові читання та AST-парсинг на in-memory контентний кеш (lib/content.ts), що скоротив SSG-збірку Next.js 16.3 із 21.6 до 1.5 хвилин (прискорення у 14 разів).',
      'Попередньо запущені Automated Tree Generators формують дерева модулів, мапи URL уроків, багатомовні графи навігації (EN/RU/UK/ES) та локалізований пошуковий індекс Internal Content API ще до старту статичного рендерингу.',
      'Спеціальний пре-валідатор (scripts/validate-content.mjs) взаємодіє напряму з нативним Rust-компілятором MDX-RS і перевіряє всі 1 135+ файлів у CI/CD на неекрановані символи < та сирі JSX-теги.',
    ],
    es: [
      'Construí Fullstack AI Lab en solitario con un flujo Spec-Driven AI, sustituyendo lecturas repetidas de disco y parseo AST por una caché de contenido en memoria (lib/content.ts) que redujo el build SSG en Next.js 16.3 de 21.6 minutos a 1.5 minutos (14x más rápido).',
      'Los Automated Tree Generators previos al build generan árboles de módulos, mapas de URLs, grafos de navegación multilingüe en EN/RU/UK/ES y el índice de búsqueda de la Internal Content API antes del renderizado estático.',
      'Un prevalidador dedicado (scripts/validate-content.mjs) enlaza directamente con el compilador nativo Rust MDX-RS para detectar caracteres < sin escapar y etiquetas tipo JSX en los 1.135+ archivos dentro de CI/CD.',
    ],
    de: [
      'Ich habe Fullstack AI Lab solo mit einem Spec-Driven AI-Workflow entwickelt und wiederholte Dateisystem-Lesezugriffe durch einen In-Memory-Content-Cache (lib/content.ts) ersetzt, der Next.js-16.3-SSG-Builds von 21,6 auf 1,5 Minuten verkürzt hat (14x schneller).',
      'Vorgelagerte Automated Tree Generators erzeugen Modulbäume, Lektions-URL-Maps, mehrsprachige Navigationsgraphen über EN/RU/UK/ES und den Suchindex der Internal Content API vor dem statischen Rendering.',
      'Ein automatisierter Pre-Validator (scripts/validate-content.mjs) bindet direkt an den nativen Rust-MDX-RS-Compiler an und prüft alle 1.135+ Dateien im CI/CD vor dem Build auf unmaskierte <-Zeichen und rohe JSX-Tags.',
    ],
  },
  content: {
    en: `## 1. Decision Matrix: In-Memory Content Cache & Build Pipeline

When I built **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) solo with a Spec-Driven AI workflow, compiling **1,135+ MDX lessons** into **1,700+ static routes** across 4 locales initially pushed **Next.js 16.3** production builds to **21.6 minutes**.

| Evaluation Dimension | Chosen Architecture (In-Memory Cache + Tree Generators + MDX-RS) | Alternative (Per-Route Disk Reads + Runtime JS MDX) |
|---|---|---|
| **SSG Build Time** | **1.5 minutes** (under 90 seconds, 14x speedup) | **21.6 minutes** due to repeated disk I/O and AST parsing |
| **AST Reuse** | Single-parse memory cache in \`lib/content.ts\` across locales | Re-reading and re-parsing 1,135+ MDX files per language loop |
| **Navigation & Search** | Pre-build AST tree generators for URL maps and graphs | Expensive recursive filesystem walks on every route build |
| **Compiler Safety** | \`scripts/validate-content.mjs\` bound to native Rust \`mdxRs\` | Silent syntax traps failing mid-deployment on \`<\` or \`<html>\` |

---

## 2. Why Per-Route Filesystem Parsing Broke at 1,135+ MDX Files

In a standard small blog, calling \`fs.readFileSync\` and parsing frontmatter inside \`generateStaticParams\` or \`generateMetadata\` per page is barely noticeable. In **Fullstack AI Lab**, every lesson belongs to a structured spiral curriculum across **4 languages (EN/RU/UK/ES)** with **1,700+ static URLs** in the automated XML sitemap.

When Next.js iterated over every localized route during SSG prerendering, naive filesystem lookups triggered repeated disk reads and redundant AST parsing for the same underlying lessons, driving build duration to **21.6 minutes** on **Node.js 24 LTS**. Moving to an external headless database during static builds was not the right trade-off either, because I wanted the entire **1,135+ lesson** corpus versioned in Git and statically prerendered to **Vercel Edge CDN** for **98+ PageSpeed** and **<1s page load** without runtime origin queries.

---

## 3. How \`lib/content.ts\` & Automated Tree Generators Work

To eliminate redundant I/O while keeping file-based MDX authoring intact, I split the content layer into two deterministic stages inside the **CONTENT** pipeline (\`1,135+ MDX Files -> Rust MDX-RS / Turbopack -> In-Memory Content Cache -> Next.js SSG / RSC -> Vercel Edge CDN\`):

1. **Pre-Build Automated Tree Generators:** Before Next.js executes \`next build\`, pre-build AST scripts scan the MDX repository once and emit static module trees, pre-generated lesson URL maps, multilingual navigation graphs, and the localized search index powering the **Internal Content API**.
2. **Single-Parse In-Memory Content Cache (\`lib/content.ts\`):** Instead of touching disk on every route invocation, \`lib/content.ts\` parses each MDX document once, caches the AST and metadata in memory, and serves every subsequent SSG/RSC render and \`generateMetadata()\` call straight from RAM:

\`\`\`ts
// Simplified structure of the single-parse in-memory cache layer (lib/content.ts)
interface CachedLessonEntry {
  slug: string
  locale: 'en' | 'ru' | 'uk' | 'es'
  title: string
  ast: unknown
}

const lessonCache = new Map<string, CachedLessonEntry>()

export function getCachedLesson(
  key: string,
  parseOnce: () => CachedLessonEntry,
): CachedLessonEntry {
  const cached = lessonCache.get(key)
  if (cached) {
    return cached
  }
  const parsed = parseOnce()
  lessonCache.set(key, parsed)
  return parsed
}
\`\`\`

This single architectural shift cut production build time from **21.6 minutes down to 1.5 minutes** - a **14x speedup** - while preserving sub-second TTFB and **Core Web Vitals** budgets (\`INP < 200ms\`, \`LCP < 1.2s\`, \`CLS < 0.05\`).

---

## 4. Guarding Native Rust \`mdxRs\` with \`scripts/validate-content.mjs\`

Enabling **Next.js 16.3** with Turbopack and \`@next/mdx\` using the native Rust compiler (\`mdxRs: true\`) provides massive compilation throughput, but the Rust parser enforces much stricter JSX/Markdown character rules than legacy JavaScript parsers.

In technical engineering lessons containing performance benchmarks and HTML/React examples, two recurring patterns crashed \`mdxRs: true\` during builds:

- **Raw comparison operators in prose:** Metrics like \`< 50 ms\` triggered unexpected JSX tag-opening errors when left unescaped outside code fences.
- **Unquoted JSX-like tags in Markdown blocks:** Teaching snippets referencing \`<html>\` or \`<Link className="cursor-pointer">\` outside fenced blocks broke AST tokenization.

Instead of disabling \`mdxRs: true\` and reverting to slower JS compilation, I engineered **\`scripts/validate-content.mjs\`** as an automated pre-build validator binding directly to the Rust MDX compiler. Running inside **GitHub Actions CI/CD** alongside **TypeScript 5.8** typechecking (zero \`any\` tolerance) and **225/225 Vitest 4 TDD tests**, it validates every single file across all **1,135+ MDX lessons** before SSG build or deployment ever starts.`,

    ua: `## 1. Матриця вибору: In-Memory кеш і конвеєр збірки

Коли я створював **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) самостійно за Spec-Driven AI-воркфлоу, компіляція **1 135+ MDX-уроків** у **1 700+ статичних маршрутів** 4 мовами спочатку розтягнула продакшн-збірку **Next.js 16.3** до **21.6 хвилин**.

| Критерій оцінки | Обрана архітектура (In-Memory кеш + генератори дерев + MDX-RS) | Альтернатива (читання диска на кожен маршрут + JS MDX) |
|---|---|---|
| **Час SSG-збірки** | **1.5 хвилини** (менше 90 секунд, прискорення у 14 разів) | **21.6 хвилин** через повторний дисковий I/O та парсинг AST |
| **Повторне використання AST** | Одноразовий парсинг і кеш у пам'яті в \`lib/content.ts\` | Повторне читання та парсинг 1 135+ файлів на кожній мові |
| **Навігація та пошук** | Попередні AST-генератори дерев для мап URL і графів | Повторний рекурсивний обхід файлової системи під час збірки |
| **Безпека компілятора** | \`scripts/validate-content.mjs\` із прямим викликом Rust \`mdxRs\` | Приховані синтаксичні падіння на \`<\` чи \`<html>\` у деплої |

---

## 2. Чому посторінкове читання диска зламалося на 1 135+ MDX-файлах

У невеликому блозі виклик \`fs.readFileSync\` та парсинг frontmatter всередині \`generateStaticParams\` або \`generateMetadata\` для кожної сторінки майже непомітний. У **Fullstack AI Lab** кожен урок є частиною спіральної програми **4 мовами (EN/RU/UK/ES)** із **1 700+ статичними URL** в автоматизованій XML-карті сайту.

Коли Next.js обходив кожен локалізований маршрут під час SSG-пререндерингу, прямі звернення до файлової системи спричиняли багаторазове читання диска й повторний AST-парсинг тих самих уроків, доводячи час збірки на **Node.js 24 LTS** до **21.6 хвилин**. Перенесення уроків у зовнішню базу даних на етапі білду теж не підходило, адже мені потрібно було зберігати весь корпус із **1 135+ уроків** у Git і віддавати готову статику через **Vercel Edge CDN** із **98+ PageSpeed** та завантаженням **<1s**.

---

## 3. Як працюють \`lib/content.ts\` та Automated Tree Generators

Щоб усунути зайвий дисковий I/O і зберегти зручне редагування MDX-файлів, я розділив контентний шар на два детерміновані етапи в конвеєрі **CONTENT** (\`1 135+ MDX Files -> Rust MDX-RS / Turbopack -> In-Memory Content Cache -> Next.js SSG / RSC -> Vercel Edge CDN\`):

1. **Попередня генерація дерев (Automated Tree Generators):** до запуску \`next build\` AST-скрипти один раз проходять по репозиторію MDX і формують статичні дерева модулів, мапи URL уроків, багатомовні графи навігації та локалізований пошуковий індекс для **Internal Content API**.
2. **Однопрохідний In-Memory контентний кеш (\`lib/content.ts\`):** замість звернень до диска на кожному маршруті \`lib/content.ts\` парсить кожен MDX-документ лише один раз, зберігає AST і метадані в оперативній пам'яті та обслуговує всі подальші рендери SSG/RSC і \`generateMetadata()\` безпосередньо з RAM:

\`\`\`ts
// Спрощена структура однопрохідного кешу в пам'яті (lib/content.ts)
interface CachedLessonEntry {
  slug: string
  locale: 'en' | 'ru' | 'uk' | 'es'
  title: string
  ast: unknown
}

const lessonCache = new Map<string, CachedLessonEntry>()

export function getCachedLesson(
  key: string,
  parseOnce: () => CachedLessonEntry,
): CachedLessonEntry {
  const cached = lessonCache.get(key)
  if (cached) {
    return cached
  }
  const parsed = parseOnce()
  lessonCache.set(key, parsed)
  return parsed
}
\`\`\`

Це архітектурне рішення скоротило час продакшн-збірки з **21.6 хвилин до 1.5 хвилин** - прискорення у **14 разів** - зі збереженням субсекундного TTFB та бюджетів **Core Web Vitals** (\`INP < 200ms\`, \`LCP < 1.2s\`, \`CLS < 0.05\`).

---

## 4. Захист нативного Rust \`mdxRs\` через \`scripts/validate-content.mjs\`

Увімкнення **Next.js 16.3** із Turbopack та \`@next/mdx\` на базі нативного Rust-компілятора (\`mdxRs: true\`) дає високу швидкість компіляції, проте парсер Rust висуває значно суворіші вимоги до символів JSX і Markdown, ніж класичні JS-парсери.

В інженерних уроках із бенчмарками продуктивності та прикладами HTML/React дві типові ситуації зупиняли збірку під \`mdxRs: true\`:

- **Сирі оператори порівняння в тексті:** записи на кшталт \`< 50 ms\` викликали помилку відкриття JSX-тегу поза блоками коду.
- **Неекрановані JSX-подібні теги в Markdown:** фрагменти на зразок \`<html>\` або \`<Link className="cursor-pointer">\` поза кодовими блоками ламали токенізацію AST.

Замість вимкнення \`mdxRs: true\` та повернення до повільної JS-компіляції я розробив **\`scripts/validate-content.mjs\`** - автоматизований пре-валідатор, який безпосередньо взаємодіє з Rust MDX-компілятором. Запускаючись у **GitHub Actions CI/CD** поруч із перевіркою типів **TypeScript 5.8** (нульова толерантність до \`any\`) та **225/225 TDD-тестами Vitest 4**, він гарантує 100% сумісність усіх **1 135+ файлів** ще до старту SSG-білду та деплою.`,

    es: `## 1. Matriz de Decisión: Caché en Memoria y Pipeline de Build

Cuando construí **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) en solitario con un flujo Spec-Driven AI, compilar **1.135+ lecciones MDX** en **1.700+ rutas estáticas** en 4 idiomas disparó inicialmente el tiempo de build en **Next.js 16.3** hasta **21.6 minutos**.

| Dimensión de Evaluación | Arquitectura Elegida (Caché en Memoria + Generadores + MDX-RS) | Alternativa (Lectura de Disco por Ruta + MDX en JS) |
|---|---|---|
| **Tiempo de Build SSG** | **1.5 minutos** (menos de 90 segundos, 14x más rápido) | **21.6 minutos** por lecturas repetidas y parseo AST |
| **Reutilización de AST** | Caché en memoria de un solo parseo en \`lib/content.ts\` | Releer y reparsear 1.135+ archivos MDX en cada idioma |
| **Navegación y Búsqueda** | Generadores AST pre-build para mapas de URL y grafos | Recorridos recursivos de disco en cada compilación |
| **Seguridad del Compilador** | \`scripts/validate-content.mjs\` ligado al Rust \`mdxRs\` nativo | Fallos silenciosos en despliegue por \`<\` o \`<html>\` |

---

## 2. Por qué la Lectura por Ruta Falló al Superar 1.135+ Archivos MDX

En un blog pequeño, invocar \`fs.readFileSync\` y parsear frontmatter dentro de \`generateStaticParams\` o \`generateMetadata\` apenas impacta el tiempo total. En **Fullstack AI Lab**, cada lección pertenece a un currículo en espiral en **4 idiomas (EN/RU/UK/ES)** con **1.700+ URLs estáticas** en el sitemap XML automatizado.

Cuando Next.js iteraba sobre cada ruta localizada durante el prerenderizado SSG, las lecturas directas de disco repetían operaciones de I/O y parseo AST sobre las mismas lecciones, elevando el build en **Node.js 24 LTS** a **21.6 minutos**. Tampoco convenía consultar una base de datos externa en tiempo de compilación, porque necesitaba versionar todo el corpus de **1.135+ lecciones** en Git y servir páginas estáticas desde **Vercel Edge CDN** con **98+ en PageSpeed** y carga **<1s**.

---

## 3. Cómo Funcionan \`lib/content.ts\` y los Automated Tree Generators

Para eliminar el I/O redundante sin perder la autoría directa en archivos MDX, dividí la capa de contenido en dos fases deterministas dentro del flujo **CONTENT** (\`1.135+ MDX Files -> Rust MDX-RS / Turbopack -> In-Memory Content Cache -> Next.js SSG / RSC -> Vercel Edge CDN\`):

1. **Automated Tree Generators Pre-Build:** antes de ejecutar \`next build\`, scripts AST recorren una sola vez el repositorio MDX y generan árboles de módulos, mapas de URLs de lecciones, grafos de navegación multilingüe y el índice de búsqueda de la **Internal Content API**.
2. **Caché de Contenido en Memoria (\`lib/content.ts\`):** en lugar de leer el disco en cada ruta, \`lib/content.ts\` parsea cada documento MDX una única vez, almacena el AST y los metadatos en RAM y resuelve todos los renders SSG/RSC y \`generateMetadata()\` desde memoria:

\`\`\`ts
// Estructura simplificada de la caché de un solo parseo (lib/content.ts)
interface CachedLessonEntry {
  slug: string
  locale: 'en' | 'ru' | 'uk' | 'es'
  title: string
  ast: unknown
}

const lessonCache = new Map<string, CachedLessonEntry>()

export function getCachedLesson(
  key: string,
  parseOnce: () => CachedLessonEntry,
): CachedLessonEntry {
  const cached = lessonCache.get(key)
  if (cached) {
    return cached
  }
  const parsed = parseOnce()
  lessonCache.set(key, parsed)
  return parsed
}
\`\`\`

Este cambio redujo el tiempo de build en producción de **21.6 minutos a 1.5 minutos** - una aceleración de **14x** - manteniendo TTFB subsegundo y presupuestos estrictos de **Core Web Vitals** (\`INP < 200ms\`, \`LCP < 1.2s\`, \`CLS < 0.05\`).

---

## 4. Blindando Rust \`mdxRs\` con \`scripts/validate-content.mjs\`

Activar **Next.js 16.3** con Turbopack y \`@next/mdx\` mediante el compilador nativo en Rust (\`mdxRs: true\`) aporta un rendimiento altísimo, pero el parser en Rust aplica reglas sintácticas mucho más estrictas que los compiladores JavaScript tradicionales.

En lecciones de ingeniería con métricas de latencia y fragmentos HTML/React, dos patrones provocaban fallos bajo \`mdxRs: true\`:

- **Operadores de comparación sin escapar:** métricas como \`< 50 ms\` en texto plano disparaban errores de apertura inesperada de etiqueta JSX.
- **Etiquetas tipo JSX sin escapar en Markdown:** referencias como \`<html>\` o \`<Link className="cursor-pointer">\` fuera de bloques de código rompían la tokenización del AST.

En lugar de desactivar \`mdxRs: true\` y volver a compilación JS lenta, diseñé **\`scripts/validate-content.mjs\`**, un prevalidador automatizado conectado directamente al compilador Rust MDX. Ejecutado en **GitHub Actions CI/CD** junto al chequeo de **TypeScript 5.8** (cero tolerancia a \`any\`) y **225/225 pruebas TDD en Vitest 4**, verifica los **1.135+ archivos** antes de iniciar cualquier build o despliegue.`,

    de: `## 1. Entscheidungsmatrix: In-Memory-Content-Cache & Build-Pipeline

Als ich **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) solo mit einem Spec-Driven AI-Workflow aufgebaut habe, ließ das Kompilieren von **1.135+ MDX-Lektionen** in **1.700+ statische Routen** über 4 Sprachen die Produktions-Build-Zeit in **Next.js 16.3** anfangs auf **21,6 Minuten** ansteigen.

| Bewertungsdimension | Gewählte Architektur (In-Memory-Cache + Tree-Generatoren + MDX-RS) | Alternative (Dateisystem-Lesezugriff je Route + JS-MDX) |
|---|---|---|
| **SSG-Build-Zeit** | **1,5 Minuten** (unter 90 Sekunden, 14x Beschleunigung) | **21,6 Minuten** durch wiederholte Disk-I/O & AST-Parsing |
| **AST-Wiederverwendung** | Single-Parse-Cache im Speicher über \`lib/content.ts\` | Erneutes Lesen & Parsen von 1.135+ Dateien pro Sprache |
| **Navigation & Suche** | Vorgelagerte AST-Tree-Generatoren für URL-Maps & Graphen | Teure rekursive Dateisystem-Scans bei jedem Routen-Build |
| **Compiler-Sicherheit** | \`scripts/validate-content.mjs\` direkt auf nativem Rust \`mdxRs\` | Späte Build-Abbrüche bei unmaskierten \`<\` oder \`<html>\` |

---

## 2. Warum Dateisystem-Parsing pro Route bei 1.135+ MDX-Dateien scheiterte

Bei einem kleinen Blog fällt ein \`fs.readFileSync\` samt Frontmatter-Parsing innerhalb von \`generateStaticParams\` oder \`generateMetadata\` kaum ins Gewicht. In **Fullstack AI Lab** gehört jedoch jede Lektion zu einem strukturierten Spiralcurriculum in **4 Sprachen (EN/RU/UK/ES)** mit **1.700+ statischen URLs** in der automatisierten XML-Sitemap.

Während Next.js beim SSG-Prerendering jede lokalisierte Route durchlief, lösten direkte Dateisystem-Zugriffe wiederholte Lesevorgänge und redundantes AST-Parsing derselben Lektionen aus und trieben die Build-Dauer unter **Node.js 24 LTS** auf **21,6 Minuten**. Eine externe Datenbank zur Build-Zeit wäre der falsche Kompromiss gewesen, da ich alle **1.135+ Lektionen** direkt in Git versionieren und statisch über das **Vercel Edge CDN** mit **98+ PageSpeed** sowie **<1s** Ladezeit ausliefern wollte.

---

## 3. Zusammenspiel von \`lib/content.ts\` & Automated Tree Generators

Um redundante Festplatten-I/O ohne Verlust der dateibasierten MDX-Pflege zu beseitigen, habe ich die Content-Schicht in zwei deterministische Stufen innerhalb der **CONTENT**-Pipeline (\`1.135+ MDX Files -> Rust MDX-RS / Turbopack -> In-Memory Content Cache -> Next.js SSG / RSC -> Vercel Edge CDN\`) getrennt:

1. **Vorgelagerte Automated Tree Generators:** Noch vor \`next build\` scannen AST-Skripte das MDX-Repository genau einmal und erzeugen statische Modulbäume, vorab generierte Lektions-URL-Maps, mehrsprachige Navigationsgraphen und den lokalisierten Suchindex der **Internal Content API**.
2. **Single-Parse In-Memory-Content-Cache (\`lib/content.ts\`):** Statt bei jeder Route auf das Dateisystem zuzugreifen, parst \`lib/content.ts\` jedes MDX-Dokument genau einmal, hält AST und Metadaten im RAM und bedient alle weiteren SSG-/RSC-Renderings sowie \`generateMetadata()\`:

\`\`\`ts
// Vereinfachte Struktur des Single-Parse-In-Memory-Caches (lib/content.ts)
interface CachedLessonEntry {
  slug: string
  locale: 'en' | 'ru' | 'uk' | 'es'
  title: string
  ast: unknown
}

const lessonCache = new Map<string, CachedLessonEntry>()

export function getCachedLesson(
  key: string,
  parseOnce: () => CachedLessonEntry,
): CachedLessonEntry {
  const cached = lessonCache.get(key)
  if (cached) {
    return cached
  }
  const parsed = parseOnce()
  lessonCache.set(key, parsed)
  return parsed
}
\`\`\`

Dieser Eingriff verkürzte die Produktions-Build-Zeit von **21,6 Minuten auf 1,5 Minuten** - eine **14-fache Beschleunigung** - bei Sub-Sekunden-TTFB und Einhaltung aller **Core-Web-Vitals**-Budgets (\`INP < 200ms\`, \`LCP < 1.2s\`, \`CLS < 0.05\`).

---

## 4. Absicherung von nativem Rust \`mdxRs\` mit \`scripts/validate-content.mjs\`

Der Einsatz von **Next.js 16.3** mit Turbopack und \`@next/mdx\` samt nativem Rust-Compiler (\`mdxRs: true\`) liefert enormen Durchsatz, erzwingt jedoch deutlich striktere JSX- und Markdown-Regeln als klassische JavaScript-Parser.

In technischen Lektionen mit Performance-Benchmarks und HTML-/React-Beispielen führten zwei Muster regelmäßig zu Abbrüchen unter \`mdxRs: true\`:

- **Unmaskierte Vergleichsoperatoren im Fließtext:** Angaben wie \`< 50 ms\` außerhalb von Code-Blöcken lösten unerwartete JSX-Tag-Fehler aus.
- **Nicht maskierte JSX-ähnliche Tags in Markdown:** Beispiele wie \`<html>\` oder \`<Link className="cursor-pointer">\` außerhalb von Code-Fences störten die AST-Tokenisierung.

Statt \`mdxRs: true\` abzuschalten und auf langsame JS-Kompilierung zurückzufallen, habe ich **\`scripts/validate-content.mjs\`** entwickelt - einen automatisierten Pre-Validator mit direkter Anbindung an den Rust-MDX-Compiler. Innerhalb der **GitHub Actions CI/CD**-Pipeline prüft er gemeinsam mit striktem **TypeScript 5.8** (null \`any\`-Toleranz) und **225/225 Vitest-4-TDD-Tests** alle **1.135+ Dateien**, bevor Build oder Deployment starten.`,
  },
}
