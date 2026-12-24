import type { BlogPost } from '../types'

export const unitritionHeadlessWordpressWpRestApiNextjs16Post: BlogPost = {
  slug: 'unitrition-headless-wordpress-wp-rest-api-nextjs-16',
  title: {
    en: 'Headless WordPress + WP REST API & Next.js 16 RSC: Why I Kept WP as CMS in Unitrition',
    ua: 'Headless WordPress + WP REST API та Next.js 16 RSC: чому я залишив WP як CMS в Unitrition',
    es: 'WordPress Headless + WP REST API y Next.js 16 RSC: por qué mantuve WP como CMS en Unitrition',
    de: 'Headless WordPress + WP REST API & Next.js 16 RSC: Warum ich WP als CMS in Unitrition behalten habe',
  },
  description: {
    en: 'Why I kept Headless WordPress and the WP REST API for bilingual food-science publishing in Unitrition while moving calculators, the meal builder, and the EU/FDA label studio to Next.js 16 React Server Components.',
    ua: 'Чому я залишив Headless WordPress і WP REST API для двомовних нутриціологічних гайдів в Unitrition, а калькулятори, конструктор страв і студію етикеток EU/FDA переніс на Next.js 16 React Server Components.',
    es: 'Por qué mantuve WordPress Headless y la WP REST API para guías bilingües en Unitrition mientras trasladé las calculadoras, el constructor de comidas y el estudio de etiquetas UE/FDA a Next.js 16 React Server Components.',
    de: 'Warum ich für Unitrition Headless WordPress und die WP REST API für zweisprachige Fachartikel behalten habe, während Nährwertrechner, Mahlzeiten-Konfigurator und EU-/FDA-Etiketten-Studio in Next.js 16 RSC laufen.',
  },
  date: '2026-12-24',
  readTime: {
    en: '7 min read',
    ua: '7 хв читання',
    es: '7 min de lectura',
    de: '7 Min. Lesezeit',
  },
  category: 'architecture-tco',
  categoryLabel: {
    en: 'Architecture & TCO',
    ua: 'Архітектура та TCO',
    es: 'Arquitectura y TCO',
    de: 'Architektur & TCO',
  },
  tags: [
    'Headless WordPress',
    'WP REST API',
    'Next.js 16',
    'React 19',
    'TypeScript 5.9',
    'Unitrition',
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
  coverImage: '/Portfolio/images/blog/cover-unitrition-headless-wordpress-wp-rest-api-nextjs-16.svg',
  isProjectDeepDive: true,
  appliedProjects: [
    {
      projectId: 29000,
      slug: 'unitrition',
      name: 'Unitrition',
      note: {
        en: 'Decouples bilingual EN/ES food-composition guides in Headless WordPress via WP REST API from interactive Next.js 16 RSC calculators, meal builder, and EU 1169/2011 / US FDA label studio at 95+ PageSpeed and <1s load.',
        ua: 'Відокремлює двомовні EN/ES гайди про харчовий склад у Headless WordPress через WP REST API від інтерактивних калькуляторів, конструктора страв та студії етикеток EU 1169/2011 / US FDA на Next.js 16 RSC зі швидкістю 95+ PageSpeed та <1s.',
        es: 'Desacopla guías bilingües EN/ES sobre composición alimentaria en WordPress Headless vía WP REST API de calculadoras interactivas, constructor de comidas y estudio de etiquetas UE 1169/2011 / US FDA en Next.js 16 RSC con 95+ PageSpeed.',
        de: 'Entkoppelt zweisprachige EN/ES-Fachartikel in Headless WordPress per WP REST API von interaktiven Next.js-16-RSC-Rechnern, Mahlzeiten-Konfigurator und EU-1169/2011-/US-FDA-Etiketten-Studio bei 95+ PageSpeed und <1s Ladezeit.',
      },
    },
  ],
  tldr: {
    en: [
      'I built Unitrition solo with a Spec-Driven AI workflow, keeping Headless WordPress as the editorial CMS via WP REST API instead of rewriting a custom admin dashboard or abandoning WordPress completely for raw Markdown.',
      'Moving the 11-framework food composition explorer, Bread Units calculator, meal builder, and EU 1169/2011 / US FDA label studio into Next.js 16 (React 19 Server Components + TypeScript 5.9) keeps interactive rendering at 95+ PageSpeed and <1s page loads.',
      'Two clean data streams converge in Next.js SSR: WordPress editorial guides (sanitized against OWASP rules) and open nutrition datasets (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) served via Node.js + Express.',
    ],
    ua: [
      'Я створив Unitrition самостійно за Spec-Driven AI-воркфлоу, залишивши Headless WordPress у ролі редакційної CMS через WP REST API замість розробки власної адмін-панелі або повної відмови від WordPress на користь сирого Markdown.',
      'Перенесення каталогу для 11 дієтичних фреймворків, калькулятора Хлібних Одиниць, конструктора страв та студії етикеток EU 1169/2011 / US FDA у Next.js 16 (React 19 RSC + TypeScript 5.9) утримує 95+ PageSpeed і завантаження <1s.',
      'У Next.js SSR сходяться два незалежні потоки: редакційні гайди з WordPress (після ітеративної OWASP-санітизації HTML) та відкриті бази нутрієнтів (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) через Node.js + Express API.',
    ],
    es: [
      'Desarrollé Unitrition en solitario con un flujo Spec-Driven AI, manteniendo WordPress Headless como CMS editorial vía WP REST API en lugar de programar un panel propio o migrar todo a archivos Markdown.',
      'Trasladar el explorador de 11 marcos dietéticos, la calculadora de Raciones de Hidratos, el constructor de comidas y el estudio de etiquetas UE 1169/2011 / US FDA a Next.js 16 (React 19 RSC + TypeScript 5.9) sostiene 95+ PageSpeed y cargas <1s.',
      'En Next.js SSR convergen dos flujos desacoplados: guías editoriales de WordPress (con sanitización HTML iterativa OWASP) y datos abiertos (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) servidos desde Node.js + Express.',
    ],
    de: [
      'Ich habe Unitrition solo mit einem Spec-Driven AI-Workflow entwickelt und Headless WordPress über die WP REST API als redaktionelles CMS behalten, statt ein eigenes Admin-Backend zu bauen oder auf rohes Markdown umzustellen.',
      'Die Verlagerung des 11-Modelle-Nährwert-Explorers, des Broteinheiten-Rechners, des Mahlzeiten-Konfigurators und des EU-1169/2011- / US-FDA-Etiketten-Studios in Next.js 16 (React 19 RSC + TypeScript 5.9) sichert 95+ PageSpeed und <1s Ladezeit.',
      'Zwei getrennte Datenströme laufen im Next.js-SSR zusammen: redaktionelle Leitfäden aus WordPress (mit iterativer OWASP-HTML-Sanitierung) und offene Nährwertdaten (USDA FoodData Central, ANSES CIQUAL, Open Food Facts) über Node.js + Express.',
    ],
  },
  content: {
    en: `## 1. Decision Matrix: Headless WordPress + Next.js 16 RSC vs. Alternatives

When I engineered **Unitrition** ([unitrition.info](https://unitrition.info)) solo with a Spec-Driven AI workflow, I faced a classic architectural split: the platform needed rich bilingual (**EN/ES**) food-science guides alongside strict deterministic math for **11 dietary frameworks**, **Bread Units**, and **EU 1169/2011 / US FDA** label exports.

| Architecture Dimension | Chosen Stack (Headless WP + WP REST API + Next.js 16 RSC) | Alternative A (Monolithic WordPress Theme) | Alternative B (Custom CMS / Raw Git MDX) |
|---|---|---|---|
| **Editorial Workflow** | Mature **WordPress CMS** for bilingual **EN/ES** guides, categories, and media | Coupled PHP templates slow down UI iterations | Requires building or maintaining custom editorial UI |
| **Interactive Calculators** | **Next.js 16 App Router** + **React 19 RSC** + **TypeScript 5.9** | Fragile jQuery/AJAX scripts mixed into PHP hooks | Same frontend effort, minus editorial CMS tooling |
| **Performance & Rendering** | **95+ PageSpeed**, **<1s** load, SSR/RSC + Vercel CDN | Heavy theme CSS/JS payloads and plugin overhead | Fast static loads, harder non-technical editing |
| **Security & Sanitization** | Iterative HTML sanitization + **Cloudflare WAF** + **Vercel Edge** | Direct PHP surface exposed to every public visitor | Smaller attack surface, higher CMS build cost |

---

## 2. Why I Kept WordPress as a Headless Editorial Backend via WP REST API

Replacing WordPress completely with Git-based Markdown or building a custom CMS from scratch creates unnecessary overhead when managing bilingual (**EN/ES**) food-chemistry guides, open-database citations (**USDA FoodData Central**, **ANSES CIQUAL**, **EFSA**, **FDA**), taxonomies, and editorial media.

At the same time, running a monolithic WordPress theme for interactive nutrition calculators creates technical debt:

1. **No PHP Plugin Coupling:** WordPress excels at structured content authoring, category taxonomies, and media management, not at complex jurisdiction-aware carbohydrate math or SVG/PNG nutrition label rendering.
2. **Clean API Boundary:** By consuming WordPress strictly through the **WP REST API**, the CMS acts as an isolated editorial store rather than the public presentation layer.
3. **Hardened Surface Area:** Public user traffic hits **Cloudflare WAF / SSL** and **Vercel Edge** in front of Next.js, never touching live WordPress PHP templates directly.

To keep editorial HTML safe when rendered inside Next.js React Server Components with **Tailwind CSS 3.4** and \`@tailwindcss/typography\`, every fetched payload passes through strict TypeScript mapping and **OWASP-aligned iterative HTML sanitization** before entering the page tree:

\`\`\`typescript
export interface WpGuidePayload {
  slug: string
  locale: 'en' | 'es'
  title: string
  sanitizedHtml: string
  modifiedGmt: string
}

export async function fetchSanitizedGuide(
  slug: string,
  locale: 'en' | 'es',
): Promise<WpGuidePayload | null> {
  const endpoint = \`\${process.env.WP_REST_BASE_URL}/wp/v2/posts?slug=\${encodeURIComponent(slug)}&lang=\${locale}\`
  const res = await fetch(endpoint, { next: { revalidate: 3600, tags: [\`wp-guide-\${slug}\`] } })
  if (!res.ok) return null

  const items = (await res.json()) as Array<{
    slug: string
    modified_gmt: string
    title: { rendered: string }
    content: { rendered: string }
  }>
  const post = items[0]
  if (!post) return null

  return {
    slug: post.slug,
    locale,
    title: stripControlChars(post.title.rendered),
    sanitizedHtml: sanitizeHtmlIteratively(post.content.rendered),
    modifiedGmt: post.modified_gmt,
  }
}
\`\`\`

---

## 3. Moving Calculators & the Label Studio to Next.js 16 RSC & React 19

While **WordPress CMS** feeds the **CONTENT** stream (\`WordPress CMS -> WP REST API -> Next.js SSR / RSC -> Vercel CDN\`), every interactive tool runs natively in **Next.js 16 App Router** with **React 19**, **TypeScript 5.9**, and **Node.js 24 LTS**:

1. **11-Framework Food Composition Explorer:** Profiles **Ketogenic**, **Low-Fat**, **High-Fiber**, **Gluten-Free**, **Lactose-Free**, **DASH**, **Mediterranean**, **Paleo**, **Vegan**, **Low-FODMAP**, and **General** patterns with mineral null-safety badges.
2. **Bread Units & Available Carbs Calculator:** Separates **EU 1169/2011** (fiber already excluded) from **US FDA** panels (fiber included in total carbohydrates) and converts grams into **10g**, **12g**, or **15g** Bread Units.
3. **Meal Builder & Label Studio:** Applies baking, roasting, and boiling cooking yield factors, renders non-clinical **Recharts 3** relative glycemic load visualizations, and exports format-ready **SVG** / high-DPI **PNG** nutrition labels alongside **A4 PDF** summaries.

Route-based code splitting and **React Server Components** strip unnecessary JavaScript from editorial pages, keeping **Lighthouse at 95+** and **LCP under 1 second**, while internal Next.js routes (\`/api/blog/views\`, \`/api/auth\`, \`/api/calculator\`) handle lightweight app orchestration.

---

## 4. Converging Two Streams Without Polluting Editorial State

The second major stream in Unitrition is **DATA**: \`USDA / CIQUAL / OFF -> Node / Express API -> Next.js SSR\`. A dedicated **Node.js + Express** service normalizes **USDA FoodData Central**, French **ANSES CIQUAL**, and **Open Food Facts** payloads, enforces rate limits, and protects upstream quotas.

Meanwhile, **PRIVACY & AUTH** stays separated from both streams: meal logs remain **local-first** inside browser **IndexedDB** with zero signup required, while optional **Supabase Auth** and **PostgreSQL** handle cross-device sync and Pro entitlements. Keeping WordPress focused exclusively on **WP REST API** editorial delivery lets each layer evolve independently under one **GitHub CI/CD** pipeline with automated **Vitest**, lint, and typecheck gates.`,

    ua: `## 1. Матриця вибору: Headless WordPress + Next.js 16 RSC проти альтернатив

Коли я розробляв **Unitrition** ([unitrition.info](https://unitrition.info)) самостійно за Spec-Driven AI-воркфлоу, переді мною стояло чітке архітектурне завдання: поєднати двомовні (**EN/ES**) нутриціологічні гайди з детермінованими розрахунками для **11 дієтичних фреймворків**, **Хлібних Одиниць** і макетів етикеток **EU 1169/2011 / US FDA**.

| Критерій архітектури | Обраний стек (Headless WP + WP REST API + Next.js 16 RSC) | Альтернатива A (Монолітна тема WordPress) | Альтернатива B (Власна CMS / сирий Git MDX) |
|---|---|---|---|
| **Редакційний процес** | Зріла **WordPress CMS** для двомовних **EN/ES**-гайдів, категорій і медіа | Жорстка прив'язка до PHP-шаблонів гальмує UI-релізи | Потребує розробки та підтримки власної адмінки |
| **Інтерактивні модулі** | **Next.js 16 App Router** + **React 19 RSC** + **TypeScript 5.9** | Крихкі jQuery/AJAX-скрипти поверх PHP-хуків | Той самий фронтенд без готових інструментів CMS |
| **Швидкодія та рендеринг** | **95+ PageSpeed**, завантаження **<1s**, SSR/RSC + Vercel CDN | Важкі скрипти тем і конфлікти плагінів | Швидка статика, але складніше редагування |
| **Безпека та санітизація** | Ітеративна санітизація HTML + **Cloudflare WAF** + **Vercel Edge** | Прямий PHP-контур відкритий кожному відвідувачу | Менша поверхня атаки, вищі витрати на CMS |

---

## 2. Чому я залишив WordPress як Headless-бекенд через WP REST API

Повна відмова від WordPress на користь Markdown-файлів у Git або написання кастомної CMS створює зайву роботу там, де потрібно зручно вести двомовні (**EN/ES**) статті про хімію продуктів, бібліографічні посилання на **USDA FoodData Central**, **ANSES CIQUAL**, **EFSA** та **FDA**, категорії й зображення.

Водночас побудова складних калькуляторів усередині монолітної теми WordPress призводить до технічного боргу:

1. **Жодної залежності від PHP-плагінів:** WordPress чудово керує структурованим контентом, таксономіями та медіа, але не підходить для суворо типізованого обліку вуглеводів і генерації SVG/PNG-етикеток.
2. **Чітка межа API:** Через **WP REST API** WordPress працює виключно як ізольоване сховище редакційних матеріалів, а не публічний шар рендерингу.
3. **Зменшена поверхня атаки:** Весь публічний трафік проходить через **Cloudflare WAF / SSL** та **Vercel Edge** перед Next.js і не звертається безпосередньо до PHP-шаблонів WordPress.

Щоб безпечно рендерити редакційний HTML у React Server Components із **Tailwind CSS 3.4** і \`@tailwindcss/typography\`, кожна відповідь проходить суворе типізування в TypeScript та **ітеративну OWASP-санітизацію HTML**:

\`\`\`typescript
export interface WpGuidePayload {
  slug: string
  locale: 'en' | 'es'
  title: string
  sanitizedHtml: string
  modifiedGmt: string
}

export async function fetchSanitizedGuide(
  slug: string,
  locale: 'en' | 'es',
): Promise<WpGuidePayload | null> {
  const endpoint = \`\${process.env.WP_REST_BASE_URL}/wp/v2/posts?slug=\${encodeURIComponent(slug)}&lang=\${locale}\`
  const res = await fetch(endpoint, { next: { revalidate: 3600, tags: [\`wp-guide-\${slug}\`] } })
  if (!res.ok) return null

  const items = (await res.json()) as Array<{
    slug: string
    modified_gmt: string
    title: { rendered: string }
    content: { rendered: string }
  }>
  const post = items[0]
  if (!post) return null

  return {
    slug: post.slug,
    locale,
    title: stripControlChars(post.title.rendered),
    sanitizedHtml: sanitizeHtmlIteratively(post.content.rendered),
    modifiedGmt: post.modified_gmt,
  }
}
\`\`\`

---

## 3. Перенесення калькуляторів і студії етикеток у Next.js 16 RSC та React 19

Поки **WordPress CMS** живить потік **CONTENT** (\`WordPress CMS -> WP REST API -> Next.js SSR / RSC -> Vercel CDN\`), уся інтерактивна логіка працює нативно в **Next.js 16 App Router** на **React 19**, **TypeScript 5.9** та **Node.js 24 LTS**:

1. **Каталог для 11 дієтичних фреймворків:** Профілює **Кето**, **Низькожирову**, **Високу клітковину**, **Безглютенову**, **Безлактозну**, **DASH**, **Середземноморську**, **Палео**, **Веганську**, **Low-FODMAP** та **Загальний** патерн із індикаторами повноти мінеральних даних.
2. **Калькулятор Хлібних Одиниць і доступних вуглеводів:** Розрізняє стандарти **EU 1169/2011** (клітковина вже виключена) та **US FDA** (клітковина входить до загальних вуглеводів) і конвертує грами у **10г**, **12г** або **15г** Хлібні Одиниці.
3. **Конструктор страв та студія етикеток:** Враховує коефіцієнти кулінарного виходу під час випікання, запікання й варіння, будує неклінічні графіки відносного глікемічного навантаження на **Recharts 3** та експортує **SVG**, **PNG** високої роздільності й **PDF A4**.

Розділення коду за маршрутами та **React Server Components** прибирають зайвий клієнтський JavaScript зі статей, утримуючи **95+ Lighthouse** і **LCP до 1 секунди**, а внутрішні Next.js API (\`/api/blog/views\`, \`/api/auth\`, \`/api/calculator\`) обслуговують серверну логіку застосунку.

---

## 4. Об'єднання двох потоків даних без змішування стану CMS

Другий основний потік в Unitrition - **DATA**: \`USDA / CIQUAL / OFF -> Node / Express API -> Next.js SSR\`. Окремий сервіс на **Node.js + Express** уніфікує схеми **USDA FoodData Central**, французької **ANSES CIQUAL** та **Open Food Facts**, контролює ліміти запитів і кешує результати пошуку.

Контур **PRIVACY & AUTH** також ізольований: щоденники харчування за замовчуванням зберігаються локально в **IndexedDB** браузера без реєстрації, а **Supabase Auth** із **PostgreSQL** вмикається лише за бажанням користувача. Залишивши WordPress виключно для доставки контенту через **WP REST API**, я отримав чисту модульну систему під єдиним **GitHub CI/CD** із перевірками **Vitest**, лінтера й TypeScript.`,

    es: `## 1. Matriz de Decisión: WordPress Headless + Next.js 16 RSC frente a Alternativas

Cuando desarrollé **Unitrition** ([unitrition.info](https://unitrition.info)) en solitario con un flujo Spec-Driven AI, necesité resolver dos requisitos distintos: publicar guías bilingües (**EN/ES**) sobre composición alimentaria y ejecutar cálculos deterministas para **11 marcos dietéticos**, **Raciones de Hidratos** y etiquetas **UE 1169/2011 / US FDA**.

| Dimensión de Arquitectura | Stack Elegido (WordPress Headless + WP REST API + Next.js 16 RSC) | Alternativa A (Tema WordPress Monolítico) | Alternativa B (CMS Propio / MDX en Git) |
|---|---|---|---|
| **Flujo Editorial** | **WordPress CMS** maduro para guías **EN/ES**, categorías y medios | Plantillas PHP acopladas que frenan cambios de UI | Exige crear y mantener un panel editorial propio |
| **Calculadoras Interactivas** | **Next.js 16 App Router** + **React 19 RSC** + **TypeScript 5.9** | Scripts jQuery/AJAX frágiles sobre hooks PHP | Mismo frontend sin herramientas editoriales listas |
| **Rendimiento y Renderizado** | **95+ PageSpeed**, carga **<1s**, SSR/RSC + Vercel CDN | CSS/JS pesado de temas y plugins | Carga estática rápida, edición menos ágil |
| **Seguridad y Sanitización** | Sanitización HTML iterativa + **Cloudflare WAF** + **Vercel Edge** | Superficie PHP expuesta a todo el tráfico público | Menor exposición, mayor coste de desarrollo CMS |

---

## 2. Por qué Mantuve WordPress como Backend Editorial vía WP REST API

Sustituir WordPress por completo con archivos Markdown en Git o programar un CMS desde cero añade fricción innecesaria al gestionar artículos bilingües (**EN/ES**), citas de bases públicas (**USDA FoodData Central**, **ANSES CIQUAL**, **EFSA**, **FDA**), taxonomías y recursos multimedia.

Al mismo tiempo, implementar herramientas nutricionales complejas dentro de un tema monolítico de WordPress genera deuda técnica:

1. **Cero acoplamiento a plugins PHP:** WordPress destaca en edición estructurada y gestión multimedia, no en cálculos normativos de carbohidratos ni generación vectorial de etiquetas SVG/PNG.
2. **Frontera limpia vía API:** Al consumir el contenido únicamente por **WP REST API**, WordPress funciona como repositorio editorial desacoplado y no como capa de presentación.
3. **Superficie reducida:** El tráfico público pasa por **Cloudflare WAF / SSL** y **Vercel Edge** hacia Next.js, sin tocar plantillas PHP en producción.

Para renderizar el HTML editorial dentro de React Server Components con **Tailwind CSS 3.4** y \`@tailwindcss/typography\`, cada respuesta pasa por tipado estricto en TypeScript y **sanitización HTML iterativa alineada con OWASP**:

\`\`\`typescript
export interface WpGuidePayload {
  slug: string
  locale: 'en' | 'es'
  title: string
  sanitizedHtml: string
  modifiedGmt: string
}

export async function fetchSanitizedGuide(
  slug: string,
  locale: 'en' | 'es',
): Promise<WpGuidePayload | null> {
  const endpoint = \`\${process.env.WP_REST_BASE_URL}/wp/v2/posts?slug=\${encodeURIComponent(slug)}&lang=\${locale}\`
  const res = await fetch(endpoint, { next: { revalidate: 3600, tags: [\`wp-guide-\${slug}\`] } })
  if (!res.ok) return null

  const items = (await res.json()) as Array<{
    slug: string
    modified_gmt: string
    title: { rendered: string }
    content: { rendered: string }
  }>
  const post = items[0]
  if (!post) return null

  return {
    slug: post.slug,
    locale,
    title: stripControlChars(post.title.rendered),
    sanitizedHtml: sanitizeHtmlIteratively(post.content.rendered),
    modifiedGmt: post.modified_gmt,
  }
}
\`\`\`

---

## 3. Calculadoras y Estudio de Etiquetas en Next.js 16 RSC y React 19

Mientras **WordPress CMS** alimenta el flujo **CONTENT** (\`WordPress CMS -> WP REST API -> Next.js SSR / RSC -> Vercel CDN\`), toda la lógica interactiva se ejecuta en **Next.js 16 App Router** con **React 19**, **TypeScript 5.9** y **Node.js 24 LTS**:

1. **Explorador de 11 Marcos Dietéticos:** Perfila patrones **Cetogénica**, **Baja en grasas**, **Alta en fibra**, **Sin gluten**, **Sin lactosa**, **DASH**, **Mediterránea**, **Paleo**, **Vegana**, **Baja en FODMAP** y **General** con indicadores de integridad mineral.
2. **Calculadora de Raciones e Hidratos Disponibles:** Distingue **UE 1169/2011** (fibra ya descontada) de **US FDA** (fibra incluida en totales) y convierte los gramos en Raciones de **10g**, **12g** o **15g**.
3. **Constructor de Comidas y Estudio de Etiquetas:** Aplica factores de rendimiento culinario al hornear, asar o cocer, dibuja curvas educativas con **Recharts 3** de carga glucémica relativa y exporta etiquetas **SVG**, **PNG** de alta resolución y resúmenes **PDF A4**.

La división de código por rutas y los **React Server Components** eliminan JavaScript innecesario en las guías, manteniendo **95+ en Lighthouse** y **LCP subsegundo**, mientras las rutas internas (\`/api/blog/views\`, \`/api/auth\`, \`/api/calculator\`) coordinan la aplicación.

---

## 4. Convergencia de Dos Flujos sin Mezclar el Estado Editorial

El segundo flujo principal en Unitrition es **DATA**: \`USDA / CIQUAL / OFF -> Node / Express API -> Next.js SSR\`. Un servicio dedicado en **Node.js + Express** normaliza **USDA FoodData Central**, **ANSES CIQUAL** y **Open Food Facts**, aplicando limitación de tasa y protección de credenciales.

Por su parte, **PRIVACY & AUTH** queda separado de ambos flujos: los registros de comidas permanecen en **IndexedDB** del navegador sin registro obligatorio, con **Supabase Auth** y **PostgreSQL** opcionales para sincronización. Mantener WordPress dedicado exclusivamente a la entrega editorial vía **WP REST API** permite evolucionar cada capa de forma independiente bajo un único pipeline **GitHub CI/CD** con pruebas **Vitest**, lint y typecheck.`,

    de: `## 1. Entscheidungsmatrix: Headless WordPress + Next.js 16 RSC vs. Alternativen

Als ich **Unitrition** ([unitrition.info](https://unitrition.info)) solo mit einem Spec-Driven AI-Workflow entwickelt habe, musste ich zwei unterschiedliche Anforderungen sauber trennen: zweisprachige (**EN/ES**) Fachartikel zur Lebensmittelkunde und deterministische Berechnungen für **11 Ernährungsmodelle**, **Broteinheiten** sowie **EU-1169/2011- / US-FDA**-Etiketten.

| Architekturdimension | Gewählter Stack (Headless WP + WP REST API + Next.js 16 RSC) | Alternative A (Monolithisches WordPress-Theme) | Alternative B (Eigenes CMS / Rohes Git-MDX) |
|---|---|---|---|
| **Redaktions-Workflow** | Ausgereiftes **WordPress CMS** für **EN/ES**-Artikel, Kategorien und Medien | Gekoppelte PHP-Templates bremsen UI-Iterationen | Erfordert Eigenbau und Pflege eines Admin-Backends |
| **Interaktive Rechner** | **Next.js 16 App Router** + **React 19 RSC** + **TypeScript 5.9** | Fragile jQuery-/AJAX-Skripte in PHP-Hooks | Gleicher Frontend-Aufwand ohne fertiges CMS |
| **Performance & Rendering** | **95+ PageSpeed**, **<1s** Ladezeit, SSR/RSC + Vercel CDN | Schweres Theme-CSS/JS und Plugin-Overhead | Schnelle Statik, umständlichere Redaktion |
| **Sicherheit & Sanitizing** | Iteratives HTML-Sanitizing + **Cloudflare WAF** + **Vercel Edge** | Öffentliche PHP-Angriffsfläche für alle Besucher | Geringere Angriffsfläche, höhere CMS-Baukosten |

---

## 2. Warum ich WordPress als Headless-CMS über die WP REST API behalten habe

WordPress komplett durch Git-basiertes Markdown zu ersetzen oder ein eigenes Redaktionssystem zu bauen, erzeugt unnötigen Aufwand bei der Pflege zweisprachiger (**EN/ES**) Fachbeiträge, offener Datenbank-Quellenangaben (**USDA FoodData Central**, **ANSES CIQUAL**, **EFSA**, **FDA**), Kategorien und Medien.

Gleichzeitig führt ein klassisches monolithisches WordPress-Theme bei interaktiven Nährwert-Tools schnell zu technischen Altlasten:

1. **Keine Kopplung an PHP-Plugins:** WordPress ist stark bei redaktionellen Inhalten, Taxonomien und Medienverwaltung, aber nicht bei rechtsraumkonformer Kohlenhydrat-Mathematik oder SVG-/PNG-Etikettenexporten.
2. **Klare API-Grenze:** Über die **WP REST API** fungiert WordPress ausschließlich als entkoppelter Content-Speicher statt als öffentliche Auslieferungsschicht.
3. **Reduzierte Angriffsfläche:** Öffentlicher Traffic läuft über **Cloudflare WAF / SSL** und **Vercel Edge** direkt auf Next.js, ohne Produktivzugriff auf WordPress-PHP-Templates.

Um redaktionelles HTML sicher in React Server Components mit **Tailwind CSS 3.4** und \`@tailwindcss/typography\` darzustellen, durchläuft jede Antwort eine strikte TypeScript-Prüfung und ein **OWASP-konformes iteratives HTML-Sanitizing**:

\`\`\`typescript
export interface WpGuidePayload {
  slug: string
  locale: 'en' | 'es'
  title: string
  sanitizedHtml: string
  modifiedGmt: string
}

export async function fetchSanitizedGuide(
  slug: string,
  locale: 'en' | 'es',
): Promise<WpGuidePayload | null> {
  const endpoint = \`\${process.env.WP_REST_BASE_URL}/wp/v2/posts?slug=\${encodeURIComponent(slug)}&lang=\${locale}\`
  const res = await fetch(endpoint, { next: { revalidate: 3600, tags: [\`wp-guide-\${slug}\`] } })
  if (!res.ok) return null

  const items = (await res.json()) as Array<{
    slug: string
    modified_gmt: string
    title: { rendered: string }
    content: { rendered: string }
  }>
  const post = items[0]
  if (!post) return null

  return {
    slug: post.slug,
    locale,
    title: stripControlChars(post.title.rendered),
    sanitizedHtml: sanitizeHtmlIteratively(post.content.rendered),
    modifiedGmt: post.modified_gmt,
  }
}
\`\`\`

---

## 3. Verlagerung von Rechnern & Etiketten-Studio in Next.js 16 RSC & React 19

Während **WordPress CMS** den **CONTENT**-Datenstrom speist (\`WordPress CMS -> WP REST API -> Next.js SSR / RSC -> Vercel CDN\`), laufen sämtliche interaktiven Werkzeuge nativ im **Next.js 16 App Router** mit **React 19**, **TypeScript 5.9** und **Node.js 24 LTS**:

1. **11-Modelle-Nährwert-Explorer:** Analysiert **Ketogen**, **Fettarm**, **Ballaststoffreich**, **Glutenfrei**, **Laktosefrei**, **DASH**, **Mediterran**, **Paleo**, **Vegan**, **Low-FODMAP** und **Allgemein** mit Transparenzhinweisen zu fehlenden Mineralwerten.
2. **Broteinheiten- & Kohlenhydrat-Rechner:** Trennt **EU 1169/2011** (Ballaststoffe bereits abgezogen) von **US FDA** (Ballaststoffe in Gesamtkohlenhydraten enthalten) und rechnet Gramm in **10g**-, **12g**- oder **15g**-Broteinheiten um.
3. **Mahlzeiten-Konfigurator & Etiketten-Studio:** Berücksichtigt Gar- und Ausbeutefaktoren beim Backen, Braten oder Kochen, visualisiert die relative glykämische Last edukativ mit **Recharts 3** und exportiert druckfertige **SVG**- / **PNG**-Etiketten sowie **A4-PDF**-Berichte.

Routenbasiertes Code-Splitting und **React Server Components** halten unnötiges Client-JavaScript aus den Fachartikeln heraus, sichern **95+ Lighthouse** sowie **LCP unter 1 Sekunde** und überlassen interne Routen (\`/api/blog/views\`, \`/api/auth\`, \`/api/calculator\`) der App-Orchestrierung.

---

## 4. Zusammenführung zweier Datenströme ohne Vermischung des CMS-Status

Der zweite zentrale Datenstrom in Unitrition ist **DATA**: \`USDA / CIQUAL / OFF -> Node / Express API -> Next.js SSR\`. Ein dedizierter **Node.js + Express**-Dienst normalisiert **USDA FoodData Central**, das französische **ANSES CIQUAL** sowie **Open Food Facts** und schützt API-Quotas durch Rate-Limiting.

Der Bereich **PRIVACY & AUTH** bleibt ebenfalls getrennt: Mahlzeitenprotokolle verbleiben **Local-First** im **IndexedDB**-Speicher des Browsers ohne Registrierungszwang, während **Supabase Auth** und **PostgreSQL** optional für Geräte-Sync bereitstehen. Indem WordPress ausschließlich Inhalte per **WP REST API** liefert, lässt sich jede Schicht sauber in einer gemeinsamen **GitHub-CI/CD**-Pipeline mit **Vitest**, Lint und Typecheck weiterentwickeln.`,
  },
}
