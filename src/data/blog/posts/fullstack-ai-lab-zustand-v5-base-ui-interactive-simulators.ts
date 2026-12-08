import type { BlogPost } from '../types'

export const fullstackAiLabZustandBaseUiSimulatorsPost: BlogPost = {
  slug: 'fullstack-ai-lab-zustand-v5-base-ui-interactive-simulators',
  title: {
    en: 'Zustand v5, Base UI & Tailwind CSS v4: Engineering Interactive Architecture Simulators in Fullstack AI Lab',
    ua: 'Zustand v5, Base UI та Tailwind CSS v4: розробка інтерактивних архітектурних симуляторів у Fullstack AI Lab',
    es: 'Zustand v5, Base UI y Tailwind CSS v4: Ingeniería de Simuladores Interactivos en Fullstack AI Lab',
    de: 'Zustand v5, Base UI & Tailwind CSS v4: Entwicklung interaktiver Architektur-Simulatoren in Fullstack AI Lab',
  },
  description: {
    en: 'Why I paired Zustand v5 with Base UI, Lucide React, Tailwind CSS v4, and React 19.2 instead of Redux Toolkit or heavy component suites for <ArchitectureFlow>, outage simulators, and Leitner flashcards in Fullstack AI Lab.',
    ua: 'Чому я поєднав Zustand v5 із Base UI, Lucide React, Tailwind CSS v4 та React 19.2 замість Redux Toolkit чи важких UI-бібліотек для <ArchitectureFlow>, симуляторів аварій та карток Лейтнера у Fullstack AI Lab.',
    es: 'Por qué combiné Zustand v5 con Base UI, Lucide React, Tailwind CSS v4 y React 19.2 en lugar de Redux Toolkit o suites UI pesadas para <ArchitectureFlow>, simuladores de caídas y tarjetas de Leitner en Fullstack AI Lab.',
    de: 'Warum ich Zustand v5 mit Base UI, Lucide React, Tailwind CSS v4 und React 19.2 statt Redux Toolkit oder schwergewichtiger UI-Suites für <ArchitectureFlow>, Outage-Simulatoren und Leitner-Karteikarten kombiniert habe.',
  },
  date: '2026-12-08',
  readTime: {
    en: '8 min read',
    ua: '8 хв читання',
    es: '8 min de lectura',
    de: '8 Min. Lesezeit',
  },
  category: 'frontend',
  categoryLabel: {
    en: 'Frontend Architecture & UI',
    ua: 'Frontend-архітектура та UI',
    es: 'Arquitectura Frontend y UI',
    de: 'Frontend-Architektur & UI',
  },
  tags: [
    'Zustand v5',
    'Base UI',
    'Tailwind CSS v4',
    'React 19.2',
    'Interactive Simulators',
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
  coverImage: '/Portfolio/images/blog/cover-fullstack-ai-lab-zustand-base-ui-simulators.svg',
  isProjectDeepDive: true,
  appliedProjects: [
    {
      projectId: 29100,
      slug: 'fullstack-ai-lab',
      name: 'Fullstack AI Lab',
      note: {
        en: 'Powers <ArchitectureFlow> (Pipeline & Inspector modes), WordPress hook and outage simulators (/lab), +15 XP checkpoints, and Leitner 5-box flashcards across 1,135+ MDX lessons at 98+ PageSpeed.',
        ua: 'Забезпечує <ArchitectureFlow> (режими Pipeline та Inspector), симулятори хуків і аварій WordPress (/lab), чекпоінти +15 XP та 5-рівневі картки Лейтнера у 1 135+ уроках за 98+ PageSpeed.',
        es: 'Impulsa <ArchitectureFlow> (modos Pipeline e Inspector), simuladores de hooks y caídas (/lab), puntos de control +15 XP y tarjetas de Leitner en 1.135+ lecciones con 98+ en PageSpeed.',
        de: 'Betreibt <ArchitectureFlow> (Pipeline- & Inspector-Modus), WordPress-Hook- und Outage-Simulatoren (/lab), +15-XP-Checkpoints sowie Leitner-Karteikarten über 1.135+ Lektionen bei 98+ PageSpeed.',
      },
    },
  ],
  tldr: {
    en: [
      'I built Fullstack AI Lab solo with a Spec-Driven AI workflow, pairing Zustand v5 with localStorage persistence and a two-pass useIsMounted() hydration guard to avoid React 19.2 hydration mismatches across 1,700+ static pages.',
      'Unstyled Base UI primitives, Lucide React icons, and Tailwind CSS v4 @theme design tokens replaced monolithic component suites, keeping interactive simulators inside strict Core Web Vitals budgets (INP < 200ms, LCP < 1.2s, CLS < 0.05).',
      'Explorable Explanations - including dual-mode <ArchitectureFlow>, WordPress hook and outage simulators (/lab), +15 XP checkpoints, and 5-box Leitner flashcards - apply Sweller\'s Cognitive Load Theory across 1,135+ MDX lessons.',
    ],
    ua: [
      'Я створив Fullstack AI Lab самостійно за Spec-Driven AI-воркфлоу, поєднавши Zustand v5 із збереженням у localStorage та двоетапним хуком гідратації useIsMounted() для 1 700+ статичних сторінок React 19.2 без зсувів макета.',
      'Примітиви Base UI без нав’язаних стилів, іконки Lucide React і токени @theme у Tailwind CSS v4 замінили важкі UI-фреймворки, втримавши інтерактивні симулятори в межах Core Web Vitals (INP < 200ms, LCP < 1.2s, CLS < 0.05).',
      'Дослідницькі симулятори - двомодальний <ArchitectureFlow>, симулятори хуків і аварій WordPress (/lab), чекпоінти +15 XP та картки Лейтнера - втілюють теорію когнітивного навантаження Свеллера у 1 135+ MDX-уроках.',
    ],
    es: [
      'Construí Fullstack AI Lab en solitario con un flujo Spec-Driven AI, combinando Zustand v5 con persistencia en localStorage y el guard useIsMounted() en dos fases para evitar discrepancias de hidratación en 1.700+ rutas estáticas de React 19.2.',
      'Las primitivas accesibles de Base UI, iconos Lucide React y tokens @theme de Tailwind CSS v4 sustituyeron suites UI pesadas, manteniendo los simuladores dentro de Core Web Vitals (INP < 200ms, LCP < 1.2s, CLS < 0.05).',
      'Las explicaciones explorables - <ArchitectureFlow> en modo Pipeline e Inspector, simuladores de hooks y caídas (/lab), hitos +15 XP y tarjetas de Leitner - aplican la Teoría de Carga Cognitiva en 1.135+ lecciones MDX.',
    ],
    de: [
      'Ich habe Fullstack AI Lab solo mit einem Spec-Driven AI-Workflow entwickelt und Zustand v5 mit localStorage-Persistenz sowie einem zweistufigen useIsMounted()-Hydration-Guard für 1.700+ statische React-19.2-Seiten kombiniert.',
      'Stilfreie Base-UI-Primitives, Lucide-React-Icons und Tailwind-CSS-v4-@theme-Tokens ersetzten monolithische UI-Suites und halten alle Simulatoren innerhalb strenger Core-Web-Vitals-Budgets (INP < 200ms, LCP < 1.2s, CLS < 0.05).',
      'Interaktive Explorable Explanations - darunter <ArchitectureFlow>, WordPress-Hook- und Outage-Simulatoren (/lab), +15-XP-Checkpoints sowie 5-Stufen-Leitner-Karten - setzen Swellers Cognitive Load Theory in 1.135+ Lektionen um.',
    ],
  },
  content: {
    en: `## 1. Decision Matrix: Why Zustand v5, Base UI & Tailwind CSS v4

When I built **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) solo with a Spec-Driven AI workflow, I needed an interactive client architecture across **1,135+ MDX lessons** and **1,700+ static routes** without violating **98+ PageSpeed** or **CLS < 0.05** budgets.

| Evaluation Dimension | Chosen Stack (Zustand v5 + Base UI + Tailwind CSS v4) | Alternative (Redux Toolkit + Heavy UI Suite + CSS-in-JS) |
|---|---|---|
| **State Boilerplate** | Atomic Zustand v5 store with \`localStorage\` sync and \`useIsMounted()\` | Slices, provider wrappers, and serialized action boilerplate |
| **UI Accessibility** | Unstyled Base UI primitives + Lucide React + bottom navigation | Opinionated component wrappers shipping unused runtime CSS |
| **Styling Engine** | Tailwind CSS v4 \`@theme\` tokens, CSS variables, zero JS runtime | Runtime style injection degrading \`INP < 200ms\` on simulator steps |
| **React 19.2 Fit** | Clean separation between RSC lessons, \`<ViewTransition>\`, and islands | Hydration friction across 1,700+ statically prerendered routes |

---

## 2. Why I Chose Zustand v5 Over Redux Toolkit

In an educational platform grounded in **Sweller's Cognitive Load Theory** and **Bruner's Spiral Curriculum**, learners interact constantly with client state: earning **+15 XP** on formative section checkpoints, advancing **5-box Leitner spaced repetition flashcards**, and tracking daily study streaks before ever signing in.

Using **Redux Toolkit** or nested React Context providers across **1,135+ statically compiled MDX pages** forces unnecessary provider trees around Server Components and increases bundle weight. Instead, I chose **Zustand v5** for three engineering reasons:

1. **Zero-Provider Island Architecture:** Interactive widgets inside **React 19.2** Server Component pages subscribe directly to granular Zustand selectors without wrapping the entire document tree in context providers.
2. **Local-First Persistence:** Lesson completions, **+15 XP** diagnostic awards, and Leitner box transitions persist immediately to \`localStorage\` and reconcile asynchronously with **Supabase PostgreSQL** once a learner connects Google OAuth.
3. **Hydration-Safe Two-Pass Rendering:** Reading \`localStorage\` synchronously on initial render breaks static HTML hydration. I isolated client reads behind a centralized \`useIsMounted()\` hook and skeleton fallback pattern:

\`\`\`ts
// Two-pass hydration guard keeping React 19.2 SSR/SSG layout-stable (CLS < 0.05)
import { useEffect, useState } from 'react'

export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
\`\`\`

During Pass 1, statically prerendered HTML displays deterministic skeletons. Once \`useIsMounted()\` flips to \`true\` in Pass 2, Zustand v5 hydrates XP totals, streak counts, and flashcard queues without layout flicker.

---

## 3. Base UI, Lucide React & Tailwind CSS v4 for Interactive Simulators

Passive Markdown explanations fail when teaching runtime execution order or failure recovery. To keep **Core Web Vitals** fast (\`INP < 200ms\`, \`LCP < 1.2s\`, \`<1s\` page load) while rendering rich interactive simulators, I combined **Base UI** primitives, **Lucide React** icons, and **Tailwind CSS v4**:

- **Zero-Runtime \`@theme\` Design Tokens:** **Tailwind CSS v4** compiles design tokens, CSS variables, dark-mode glassmorphism, and \`tw-animate-css\` transitions into static CSS at build time. Stepping through a multi-stage simulator never triggers runtime CSS-in-JS recalculations.
- **Accessible Unstyled Primitives:** **Base UI** supplies keyboard-navigable tabs, tooltips, and dialogs without imposing rigid design overrides, paired with responsive bottom navigation for mobile learners.
- **Native \`<ViewTransition>\` Support:** Built on **Next.js 16.3** and **React 19.2**, route and simulator transitions remain fluid without shipping heavy third-party animation engines.

---

## 4. Inside \`<ArchitectureFlow>\`, \`/lab\` Outage Simulators & Leitner Flashcards

The pedagogy follows a strict sequence - algorithm first (\`<StepFlow>\`), syntax second, and formative testing third - backed by **225/225 Vitest 4 TDD tests** and **TypeScript 5.8** with zero \`any\` tolerance:

1. **Dual-Mode \`<ArchitectureFlow>\` Visualizer:** Switches cleanly via Base UI controls between **Pipeline mode** (a continuous vertical data bus showing end-to-end execution) and **Inspector mode** (focused step-by-step state inspection with runtime badges, subsystem roles, and memory safety notes).
2. **WordPress Hook & Production Outage Simulators (\`/lab\`):** In-browser simulators allow engineers to trace WordPress core hook firing order (\`mu-plugins\`, \`plugins_loaded\`, \`init\`, \`template_redirect\`) and diagnose simulated production incidents (**OOM**, **Race Conditions**, **SQL Injection**) deterministically in browser state.
3. **Zero Unexplained Terms & Spaced Repetition:** Inline \`<Term>\` tooltips, \`<KeyPoint>\` callouts, **+15 XP** misconception checkpoints, and **5-box Leitner flashcards** all read and update atomic Zustand v5 slices, keeping cognitive load focused on engineering mechanics rather than UI latency.`,

    ua: `## 1. Матриця вибору: чому Zustand v5, Base UI та Tailwind CSS v4

Коли я створював **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) самостійно за Spec-Driven AI-воркфлоу, мені потрібна була швидка інтерактивна клієнтська архітектура для **1 135+ MDX-уроків** і **1 700+ статичних маршрутів** зі збереженням **98+ PageSpeed** та **CLS < 0.05**.

| Критерій оцінки | Обраний стек (Zustand v5 + Base UI + Tailwind CSS v4) | Альтернатива (Redux Toolkit + важкі UI-бібліотеки + CSS-in-JS) |
|---|---|---|
| **Керування станом** | Атомарне сховище Zustand v5 із \`localStorage\` та \`useIsMounted()\` | Слайси, обгортки-провайдери та шаблонний код екшенів |
| **Доступність UI** | Стильово незалежні примітиви Base UI + Lucide React + нижня навігація | Монолітні компоненти із зайвим клієнтським CSS-рантаймом |
| **Движок стилів** | Токени \`@theme\` у Tailwind CSS v4, CSS-змінні, нуль JS у рантаймі | Рантайм-ін’єкція стилів, що погіршує \`INP < 200ms\` у симуляторах |
| **Сумісність з React 19.2** | Чіткий поділ між RSC-уроками, \`<ViewTransition>\` та клієнтськими островами | Конфлікти гідратації на 1 700+ статично зібраних сторінках |

---

## 2. Чому я обрав Zustand v5 замість Redux Toolkit

На освітній платформі, спроєктованій за **теорією когнітивного навантаження Свеллера** та **спіральною дидактикою Брунера**, користувачі постійно змінюють клієнтський стан: отримують **+15 XP** за формувальні чекпоінти, переміщують **5-рівневі картки Лейтнера** та накопичують щоденні серії ще до авторизації.

Використання **Redux Toolkit** або вкладених React Context провайдерів навколо **1 135+ статично скомпільованих MDX-уроків** змушує тримати зайві дерева клієнтських обгорток і збільшує розмір бандлу. Я обрав **Zustand v5** із трьох інженерних причин:

1. **Архітектура без глобальних провайдерів:** інтерактивні віджети всередині серверних компонентів **React 19.2** підписуються безпосередньо на потрібні селектори Zustand без обгортання всього дерева сторінки.
2. **Local-First збереження прогресу:** завершені уроки, бали **+15 XP** та черги карток Лейтнера миттєво записуються в \`localStorage\`, а після входу через Google OAuth синхронізуються з **Supabase PostgreSQL**.
3. **Двоетапна безпечна гідратація:** синхронне читання \`localStorage\` під час першого рендеру руйнує гідратацію статичного HTML. Я ізолював клієнтські дані за допомогою централізованого хука \`useIsMounted()\` та патерну скелетонів:

\`\`\`ts
// Двоетапний захист гідратації для стабільного макета в React 19.2 (CLS < 0.05)
import { useEffect, useState } from 'react'

export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
\`\`\`

На першому проході статичний HTML показує стабільні скелетони. Щойно \`useIsMounted()\` повертає \`true\`, Zustand v5 без мерехтіння гідратує XP, серії днів та стан карток.

---

## 3. Base UI, Lucide React і Tailwind CSS v4 для симуляторів

Пасивний Markdown погано пояснює порядок виконання рантайму або діагностику аварій. Щоб зберегти високі **Core Web Vitals** (\`INP < 200ms\`, \`LCP < 1.2s\`, завантаження \`<1s\`), я поєднав **Base UI**, **Lucide React** і **Tailwind CSS v4**:

- **Токени \`@theme\` без рантайм-витрат:** **Tailwind CSS v4** компілює дизайн-токени, CSS-змінні, темний глассморфізм та анімації \`tw-animate-css\` у статичний CSS під час збірки, тому перемикання кроків у симуляторі не створює навантаження на JS-потік.
- **Доступні примітиви без зайвої ваги:** **Base UI** забезпечує навігацію з клавіатури для вкладок, підказок і діалогів без нав’язаних стилів у парі з адаптивною нижньою навігацією для мобільних пристроїв.
- **Нативні \`<ViewTransition>\`:** зв’язка **Next.js 16.3** і **React 19.2** забезпечує плавні переходи без підключення важких бібліотек анімації.

---

## 4. Реалізація \`<ArchitectureFlow>\`, симуляторів \`/lab\` і карток Лейтнера

Дидактика платформи слідує чіткому порядку - спочатку алгоритм (\`<StepFlow>\`), потім синтаксис і формувальна перевірка - під захистом **225/225 тестів Vitest 4** та суворого **TypeScript 5.8** без жодного \`any\`:

1. **Двомодальний візуалізатор \`<ArchitectureFlow>\`:** перемикається через контролери Base UI між режимом **Pipeline** (безперервна вертикальна шина даних) і режимом **Inspector** (покроковий аналіз стану з бейджами рантайму, ролями підсистем і примітками щодо пам’яті).
2. **Симулятори хуків WordPress і виробничих аварій (\`/lab\`):** інтерактивні середовища дозволяють простежити порядок хуків (\`mu-plugins\`, \`plugins_loaded\`, \`init\`, \`template_redirect\`) та діагностувати типові інциденти (**OOM**, **Race Conditions**, **SQL Injection**) безпосередньо в стані браузера.
3. **Нуль непояснених термінів та інтервальне повторення:** спливаючі підказки \`<Term>\`, акценти \`<KeyPoint>\`, чекпоінти **+15 XP** і **5-рівневі картки Лейтнера** працюють поверх атомарних слайсів Zustand v5, усуваючи візуальні затримки під час навчання.`,

    es: `## 1. Matriz de Decisión: Por qué Zustand v5, Base UI y Tailwind CSS v4

Cuando construí **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) en solitario con un flujo Spec-Driven AI, necesitaba una arquitectura cliente interactiva para **1.135+ lecciones MDX** y **1.700+ rutas estáticas** sin sacrificar **98+ en PageSpeed** ni **CLS < 0.05**.

| Dimensión de Evaluación | Stack Elegido (Zustand v5 + Base UI + Tailwind CSS v4) | Alternativa (Redux Toolkit + Suite UI Pesada + CSS-in-JS) |
|---|---|---|
| **Gestión de Estado** | Store atómico Zustand v5 con \`localStorage\` y \`useIsMounted()\` | Slices, wrappers de providers y boilerplate de acciones |
| **Accesibilidad UI** | Primitivas Base UI sin estilos + Lucide React + navegación inferior | Componentes monolíticos con CSS en runtime innecesario |
| **Motor de Estilos** | Tokens \`@theme\` de Tailwind CSS v4, variables CSS, cero JS runtime | Inyección dinámica penalizando \`INP < 200ms\` en simuladores |
| **Encaje con React 19.2** | Separación limpia entre lecciones RSC, \`<ViewTransition>\` e islas | Fricción de hidratación en 1.700+ páginas prerenderizadas |

---

## 2. Por qué Elegí Zustand v5 Frente a Redux Toolkit

En una plataforma educativa basada en la **Teoría de Carga Cognitiva de Sweller** y el **currículo en espiral de Bruner**, el estudiante interactúa continuamente con el estado local: suma **+15 XP** en puntos de control formativos, avanza **tarjetas de repetición espaciada de 5 cajas de Leitner** y mantiene rachas diarias sin registro previo obligatorio.

Usar **Redux Toolkit** o múltiples proveedores de React Context sobre **1.135+ páginas MDX estáticas** obliga a envolver árboles de Server Components y engorda el bundle inicial. Elegí **Zustand v5** por tres razones técnicas:

1. **Arquitectura de Islas sin Providers:** los widgets interactivos dentro de páginas RSC en **React 19.2** se suscriben a selectores atómicos de Zustand sin envolver todo el árbol DOM.
2. **Persistencia Local-First:** las lecciones completadas, los **+15 XP** y el progreso de Leitner se guardan al instante en \`localStorage\` y se sincronizan de forma asíncrona con **Supabase PostgreSQL** al vincular Google OAuth.
3. **Hidratación Segura en Dos Fases:** leer \`localStorage\` de forma síncrona durante el primer render provoca errores de hidratación en HTML estático. Aislé el acceso cliente tras un hook centralizado \`useIsMounted()\` con esqueletos deterministas:

\`\`\`ts
// Guard de hidratación en dos fases para mantener CLS < 0.05 en React 19.2
import { useEffect, useState } from 'react'

export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
\`\`\`

En la Fase 1, el HTML estático renderiza esqueletos estables. Cuando \`useIsMounted()\` pasa a \`true\` en la Fase 2, Zustand v5 hidrata XP, rachas y colas de tarjetas sin parpadeos visuales.

---

## 3. Base UI, Lucide React y Tailwind CSS v4 en Simuladores Interactivos

El Markdown estático no basta para enseñar orden de ejecución ni diagnóstico de fallos. Para respetar presupuestos estrictos de **Core Web Vitals** (\`INP < 200ms\`, \`LCP < 1.2s\`, carga \`<1s\`), combiné primitivas **Base UI**, iconos **Lucide React** y **Tailwind CSS v4**:

- **Tokens \`@theme\` sin Coste en Runtime:** **Tailwind CSS v4** compila tokens de diseño, variables CSS, glassmorfismo oscuro y \`tw-animate-css\` en CSS estático durante el build, evitando recálculos CSS-in-JS al avanzar pasos en un simulador.
- **Primitivas Accesibles sin Estilos Impuestos:** **Base UI** aporta pestañas, tooltips y diálogos navegables por teclado sin sobrecarga visual, complementados con una barra de navegación inferior responsive.
- **Transiciones Nativas \`<ViewTransition>\`:** sobre **Next.js 16.3** y **React 19.2**, las transiciones entre vistas y estados se ejecutan de forma fluida sin librerías pesadas de animación.

---

## 4. Arquitectura de \`<ArchitectureFlow>\`, Simuladores \`/lab\` y Tarjetas de Leitner

La secuencia didáctica prioriza el algoritmo primero (\`<StepFlow>\`), la sintaxis después y la evaluación formativa al cierre, verificada por **225/225 pruebas TDD en Vitest 4** y **TypeScript 5.8** sin uso de \`any\`:

1. **Visualizador Bimodo \`<ArchitectureFlow>\`:** alterna mediante controles Base UI entre el modo **Pipeline** (bus de datos vertical continuo) y el modo **Inspector** (análisis paso a paso con insignias de ejecución, roles de subsistema y notas de seguridad de memoria).
2. **Simuladores de Hooks de WordPress y Caídas (\`/lab\`):** entornos interactivos en el navegador para rastrear el ciclo de hooks (\`mu-plugins\`, \`plugins_loaded\`, \`init\`, \`template_redirect\`) y diagnosticar incidentes simulados (**OOM**, **Race Conditions**, **SQL Injection**) de forma determinista.
3. **Cero Términos sin Explicar y Repetición Espaciada:** los tooltips \`<Term>\`, destacados \`<KeyPoint>\`, hitos de **+15 XP** y **tarjetas de Leitner de 5 cajas** comparten slices ligeros en Zustand v5, manteniendo la atención del desarrollador en la arquitectura y no en la latencia de la interfaz.`,

    de: `## 1. Entscheidungsmatrix: Warum Zustand v5, Base UI & Tailwind CSS v4

Als ich **Fullstack AI Lab** ([fullstackailab.com](https://www.fullstackailab.com)) solo mit einem Spec-Driven AI-Workflow aufgebaut habe, brauchte ich eine reaktive Client-Architektur für **1.135+ MDX-Lektionen** und **1.700+ statische Routen**, ohne Budgets von **98+ PageSpeed** und **CLS < 0.05** zu verletzen.

| Bewertungsdimension | Gewählter Stack (Zustand v5 + Base UI + Tailwind CSS v4) | Alternative (Redux Toolkit + Große UI-Suite + CSS-in-JS) |
|---|---|---|
| **State-Management** | Atomarer Zustand-v5-Store mit \`localStorage\`-Sync & \`useIsMounted()\` | Slices, Provider-Wrapper und Action-Boilerplate |
| **UI-Barrierefreiheit** | Stilfreie Base-UI-Primitives + Lucide React + Bottom-Navigation | Monolithische Komponenten mit ungenutztem Runtime-CSS |
| **Styling-Engine** | Tailwind CSS v4 \`@theme\`-Tokens, CSS-Variablen, null JS-Runtime | Runtime-Style-Injection, die \`INP < 200ms\` in Simulatoren bremst |
| **React-19.2-Integration** | Saubere Trennung zwischen RSC-Lektionen, \`<ViewTransition>\` & Islands | Hydrationskonflikte auf 1.700+ statisch vorgerenderten Seiten |

---

## 2. Warum ich Zustand v5 gegenüber Redux Toolkit bevorzugt habe

In einer Lernplattform auf Basis von **Swellers Cognitive Load Theory** und **Bruners Spiralcurriculum** interagieren Lernende laufend mit lokalem Zustand: Sie sammeln **+15 XP** in formativen Checkpoints, bearbeiten **5-Stufen-Leitner-Karteikarten** und bauen tägliche Streaks auf, noch bevor ein Konto verknüpft ist.

**Redux Toolkit** oder verschachtelte React-Context-Provider rund um **1.135+ statisch kompilierte MDX-Seiten** erzwingen unnötige Client-Wrapper um Server Components und vergrößern das Bundle. Ich habe mich aus drei Gründen für **Zustand v5** entschieden:

1. **Provider-freie Island-Architektur:** Interaktive Widgets innerhalb von **React-19.2**-Server-Component-Seiten abonnieren gezielt atomare Zustand-Selektoren ohne globale Context-Wrapper.
2. **Local-First-Persistenz:** Abgeschlossene Lektionen, **+15 XP** und Leitner-Übergänge landen sofort im \`localStorage\` und werden asynchron mit **Supabase PostgreSQL** abgeglichen, sobald Google OAuth verbunden wird.
3. **Zweistufige sichere Hydration:** Synchrones Lesen von \`localStorage\` im ersten Renderpass verursacht Hydration-Mismatches. Ich habe Client-Daten hinter einem zentralen \`useIsMounted()\`-Hook und deterministischen Skeletons gekapselt:

\`\`\`ts
// Zweistufiger Hydration-Guard für stabiles React-19.2-Layout (CLS < 0.05)
import { useEffect, useState } from 'react'

export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
\`\`\`

In Phase 1 liefert das statische HTML stabile Skeletons. Sobald \`useIsMounted()\` in Phase 2 \`true\` zurückgibt, hydratisiert Zustand v5 XP-Werte, Streaks und Karteikarten ohne Layout-Sprünge.

---

## 3. Base UI, Lucide React & Tailwind CSS v4 für interaktive Simulatoren

Statisches Markdown vermittelt weder Ausführungsreihenfolgen noch Störungsdiagnosen effektiv. Um **Core Web Vitals** (\`INP < 200ms\`, \`LCP < 1.2s\`, \`<1s\` Ladezeit) einzuhalten, habe ich **Base UI**, **Lucide React** und **Tailwind CSS v4** kombiniert:

- **Zero-Runtime-\`@theme\`-Design-Tokens:** **Tailwind CSS v4** kompiliert Design-Tokens, CSS-Variablen, Dark-Mode-Glassmorphismus und \`tw-animate-css\` zur Build-Zeit in statisches CSS, sodass Simulator-Schritte ohne CSS-in-JS-Overhead ablaufen.
- **Barrierefreie stilfreie Primitives:** **Base UI** liefert tastaturbedienbare Tabs, Tooltips und Dialoge ohne starre Stilvorgaben, ergänzt um eine responsive Bottom-Navigation für mobile Lernende.
- **Native \`<ViewTransition>\`-Übergänge:** Auf Basis von **Next.js 16.3** und **React 19.2** laufen Ansichts- und Zustandswechsel flüssig ohne schwere Animations-Bibliotheken.

---

## 4. Aufbau von \`<ArchitectureFlow>\`, \`/lab\`-Outage-Simulatoren & Leitner-Karten

Die Didaktik folgt einer klaren Reihenfolge - Algorithmus zuerst (\`<StepFlow>\`), Syntax danach und formative Prüfung am Ende - abgesichert durch **225/225 Vitest-4-TDD-Tests** und striktes **TypeScript 5.8** ohne \`any\`:

1. **Dual-Mode-\`<ArchitectureFlow>\`-Visualisierer:** Schaltet über Base-UI-Controls nahtlos zwischen **Pipeline-Modus** (durchgehender vertikaler Datenbus) und **Inspector-Modus** (schrittweise Zustandsanalyse mit Runtime-Badges, Subsystem-Rollen und Hinweisen zur Speichersicherheit) um.
2. **WordPress-Hook- & Produktionsausfall-Simulatoren (\`/lab\`):** Browserbasierte Simulatoren machen die Hook-Reihenfolge (\`mu-plugins\`, \`plugins_loaded\`, \`init\`, \`template_redirect\`) nachvollziehbar und trainieren die Diagnose simulierter Ausfälle (**OOM**, **Race Conditions**, **SQL Injection**) direkt im Client-State.
3. **Keine unerklärten Fachbegriffe & Spaced Repetition:** Inline-Tooltips (\`<Term>\`), \`<KeyPoint>\`-Hinweise, **+15-XP**-Checkpoints und **5-Stufen-Leitner-Karteikarten** greifen auf schlanke Zustand-v5-Slices zu und halten den Fokus auf der Systemarchitektur statt auf UI-Latenz.`,
  },
}
