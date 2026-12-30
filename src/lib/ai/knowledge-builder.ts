import type { Project, TechnologyItem } from '../../components/projects/project-types'
import { projectRegistry } from '../projectRegistry'
import { foldForSearch, stripEmDashes, tokenize } from './text'
import { allBlogPosts } from '../../data/blog'
import type { BlogPost } from '../../data/blog/types'
import { allServices } from '../../data/services'
import type {
  BlogPostSummary,
  KnowledgeChunk,
  PrebuiltKnowledgeData,
} from './knowledge-types'

const extractTechList = (project: Project): string[] => {
  if (Array.isArray(project.technologies)) {
    return project.technologies.map((t) => (typeof t === 'string' ? t : t.short))
  }
  const techObj = project.technologies
  const list: string[] = []
  const addItems = (items?: TechnologyItem[]) => {
    if (!items) return
    items.forEach((item) => {
      const name = typeof item === 'string' ? item : item.short
      if (name && !list.includes(name)) list.push(name)
    })
  }
  addItems(techObj.frontend)
  addItems(techObj.backend)
  addItems(techObj.contentManagement)
  addItems(techObj.api)
  addItems(techObj.devopsSecurity)
  addItems(techObj.aiTools)
  addItems(techObj.technicalOptimization)
  addItems(techObj.analytics)
  addItems(techObj.seo)
  return list
}

const buildProjectOverviewChunks = (): KnowledgeChunk[] => {
  const chunks: KnowledgeChunk[] = []

  for (const { slug, project } of projectRegistry) {
    if (!project || !project.title) continue

    const techList = extractTechList(project)
    const metricsMap: Record<string, string> = {}
    if (project.detailMetrics) {
      project.detailMetrics.forEach((m) => {
        metricsMap[m.label] = m.value
      })
    }

    const featuresText = Array.isArray(project.features)
      ? project.features
          .map((f) => {
            if (typeof f === 'string') return f
            if (f && typeof f === 'object' && 'title' in f) return `${f.title}: ${f.description}`
            return ''
          })
          .filter(Boolean)
          .join('; ')
      : ''

    const challengesText = project.challenges ? project.challenges.join('; ') : ''
    const solutionsText = project.solutions ? project.solutions.join('; ') : ''

    const content = stripEmDashes(
      `Project Title: ${project.title}
Category: ${project.category?.join(', ') || 'web'}
Technologies: ${techList.join(', ')}
Summary: ${project.description}
Details: ${project.fullDescription}
${project.detailHeroLine ? `Hero Line: ${project.detailHeroLine}` : ''}
${featuresText ? `Key Features: ${featuresText}` : ''}
${challengesText ? `Challenges: ${challengesText}` : ''}
${solutionsText ? `Solutions: ${solutionsText}` : ''}`,
    )

    const contentUa = project.descriptionUa
      ? stripEmDashes(
          `Назва проєкту: ${project.title}
Категорія: ${project.category?.join(', ') || 'web'}
Технології: ${techList.join(', ')}
Опис: ${project.descriptionUa}
Деталі: ${project.fullDescriptionUa || project.descriptionUa}`,
        )
      : undefined

    const contentEs = project.descriptionEs
      ? stripEmDashes(
          `Título del proyecto: ${project.title}
Categoría: ${project.category?.join(', ') || 'web'}
Tecnologías: ${techList.join(', ')}
Resumen: ${project.descriptionEs}
Detalles: ${project.fullDescriptionEs || project.descriptionEs}`,
        )
      : undefined

    const contentDe = project.descriptionDe
      ? stripEmDashes(
          `Projekttitel: ${project.title}
Kategorie: ${project.category?.join(', ') || 'web'}
Technologien: ${techList.join(', ')}
Zusammenfassung: ${project.descriptionDe}
Details: ${project.fullDescriptionDe || project.descriptionDe}`,
        )
      : undefined

    chunks.push({
      id: `project-${project.id}`,
      type: 'project',
      facet: 'overview',
      title: stripEmDashes(project.title),
      slug,
      category: project.category?.[0] || 'general',
      technologies: techList,
      content,
      contentUa,
      contentEs,
      contentDe,
      metadata: {
        projectId: project.id,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        metrics: metricsMap,
        keywords: [slug, ...(project.category || []), ...techList],
      },
    })
  }

  return chunks.sort((a, b) => (b.metadata?.projectId ?? 0) - (a.metadata?.projectId ?? 0))
}

const buildProjectFacetedSubchunks = (overviewChunks: KnowledgeChunk[]): KnowledgeChunk[] => {
  const facets: KnowledgeChunk[] = []
  const bySlug = new Map(projectRegistry.map((p) => [p.slug, p]))

  for (const overview of overviewChunks) {
    if (!overview.slug) continue
    const found = bySlug.get(overview.slug)
    if (!found) continue
    const project = found.project

    // 1. Stack Facet
    if (overview.technologies && overview.technologies.length > 0) {
      facets.push({
        id: `${overview.id}-stack`,
        type: 'project',
        facet: 'stack',
        parentId: overview.id,
        title: stripEmDashes(`${project.title} - Tech Stack`),
        slug: overview.slug,
        category: overview.category,
        technologies: overview.technologies,
        content: stripEmDashes(
          `Technologies and stack used in ${project.title}: ${overview.technologies.join(', ')}. Category: ${project.category?.join(', ') || 'web'}.`,
        ),
        contentUa: stripEmDashes(
          `Технологічний стек проєкту ${project.title}: ${overview.technologies.join(', ')}.`,
        ),
        contentEs: stripEmDashes(
          `Stack tecnológico utilizado en ${project.title}: ${overview.technologies.join(', ')}.`,
        ),
        contentDe: stripEmDashes(
          `Verwendeter Technologie-Stack in ${project.title}: ${overview.technologies.join(', ')}.`,
        ),
        metadata: {
          projectId: project.id,
          keywords: ['stack', 'technologies', ...overview.technologies],
        },
      })
    }

    // 2. Features Facet
    if (Array.isArray(project.features) && project.features.length > 0) {
      const featStr = project.features
        .map((f) => (typeof f === 'string' ? f : `${f.title}: ${f.description}`))
        .join('; ')
      const featStrUa = project.features
        .map((f) =>
          typeof f === 'string' ? f : `${f.titleUa || f.title}: ${f.descriptionUa || f.description}`,
        )
        .join('; ')
      const featStrEs = project.features
        .map((f) =>
          typeof f === 'string' ? f : `${f.titleEs || f.title}: ${f.descriptionEs || f.description}`,
        )
        .join('; ')
      const featStrDe = project.features
        .map((f) =>
          typeof f === 'string' ? f : `${f.titleDe || f.title}: ${f.descriptionDe || f.description}`,
        )
        .join('; ')
      facets.push({
        id: `${overview.id}-features`,
        type: 'project',
        facet: 'features',
        parentId: overview.id,
        title: stripEmDashes(`${project.title} - Key Features`),
        slug: overview.slug,
        category: overview.category,
        content: stripEmDashes(`Core features of ${project.title}: ${featStr}`),
        contentUa: stripEmDashes(`Основні функції проєкту ${project.title}: ${featStrUa}`),
        contentEs: stripEmDashes(`Funciones principales de ${project.title}: ${featStrEs}`),
        contentDe: stripEmDashes(`Kernfunktionen von ${project.title}: ${featStrDe}`),
        metadata: {
          projectId: project.id,
          keywords: ['features', 'functionality', overview.slug || ''],
        },
      })
    }

    // 3. Architecture & Engineering Facet
    if (project.architecture || project.challenges || project.solutions) {
      const archParts: string[] = []
      const archPartsUa: string[] = []
      const archPartsEs: string[] = []
      const archPartsDe: string[] = []
      if (project.architecture?.description) archParts.push(project.architecture.description)
      if (project.architecture?.descriptionUa || project.architecture?.description) {
        archPartsUa.push(project.architecture?.descriptionUa || project.architecture?.description || '')
      }
      if (project.architecture?.descriptionEs || project.architecture?.description) {
        archPartsEs.push(project.architecture?.descriptionEs || project.architecture?.description || '')
      }
      if (project.architecture?.descriptionDe || project.architecture?.description) {
        archPartsDe.push(project.architecture?.descriptionDe || project.architecture?.description || '')
      }
      if (project.architecture?.rows) {
        const flowSummary = project.architecture.rows
          .map((r) => `${r.rowLabel}: ${r.steps.map((s) => s.label).join(' -> ')}`)
          .join('; ')
        archParts.push(flowSummary)
        archPartsUa.push(flowSummary)
        archPartsEs.push(flowSummary)
        archPartsDe.push(flowSummary)
      }
      if (project.challenges) archParts.push(`Challenges: ${project.challenges.join('; ')}`)
      if (project.solutions) archParts.push(`Solutions: ${project.solutions.join('; ')}`)
      if (project.challengesUa || project.challenges) {
        archPartsUa.push(`Виклики: ${(project.challengesUa || project.challenges || []).join('; ')}`)
      }
      if (project.solutionsUa || project.solutions) {
        archPartsUa.push(`Рішення: ${(project.solutionsUa || project.solutions || []).join('; ')}`)
      }
      if (project.challengesEs || project.challenges) {
        archPartsEs.push(`Desafíos: ${(project.challengesEs || project.challenges || []).join('; ')}`)
      }
      if (project.solutionsEs || project.solutions) {
        archPartsEs.push(`Soluciones: ${(project.solutionsEs || project.solutions || []).join('; ')}`)
      }
      if (project.challengesDe || project.challenges) {
        archPartsDe.push(
          `Herausforderungen: ${(project.challengesDe || project.challenges || []).join('; ')}`,
        )
      }
      if (project.solutionsDe || project.solutions) {
        archPartsDe.push(`Lösungen: ${(project.solutionsDe || project.solutions || []).join('; ')}`)
      }

      facets.push({
        id: `${overview.id}-architecture`,
        type: 'project',
        facet: 'architecture',
        parentId: overview.id,
        title: stripEmDashes(`${project.title} - Architecture & Engineering`),
        slug: overview.slug,
        category: overview.category,
        content: stripEmDashes(
          `Architecture, engineering, challenges and solutions for ${project.title}: ${archParts.join('. ')}`,
        ),
        contentUa: stripEmDashes(
          `Архітектура, інженерія, виклики та рішення проєкту ${project.title}: ${archPartsUa.join('. ')}`,
        ),
        contentEs: stripEmDashes(
          `Arquitectura, ingeniería, desafíos y soluciones de ${project.title}: ${archPartsEs.join('. ')}`,
        ),
        contentDe: stripEmDashes(
          `Architektur, Engineering, Herausforderungen und Lösungen für ${project.title}: ${archPartsDe.join('. ')}`,
        ),
        metadata: {
          projectId: project.id,
          keywords: ['architecture', 'engineering', 'challenges', 'solutions', overview.slug || ''],
        },
      })
    }
  }

  return facets
}

const KB_PROJECTS_COUNT = projectRegistry.length
const KB_BLOG_POSTS_COUNT = allBlogPosts.length
const KB_SERVICES_COUNT = allServices.length
const KB_LOCALIZED_URLS_COUNT =
  4 * (1 + KB_PROJECTS_COUNT + 1 + KB_BLOG_POSTS_COUNT + 1 + KB_SERVICES_COUNT + 3)
const KB_STATIC_PAGES_COUNT = KB_LOCALIZED_URLS_COUNT + 8

const buildProfileChunks = (): KnowledgeChunk[] => [
  {
    id: 'profile-bio',
    type: 'profile',
    title: 'Artur Yusupov - Professional Profile',
    slug: 'artur-yusupov',
    content: stripEmDashes(
      `Artur Yusupov is a Fullstack WordPress Developer and Next.js / React Engineer with over 5+ years of commercial web development experience and ${KB_PROJECTS_COUNT}+ delivered projects. Based in Seville, Spain, he specializes in modern enterprise web architecture, Headless CMS, custom plugin/theme development, high-performance UI engineering, autonomous Hybrid RAG AI assistants, and Spec-Driven AI development. He is also the creator and architect of Personal Flagship Products including Next.js 16 & Hybrid RAG Portfolio Platform (yusupovartur.com), Unitrition (unitrition.info), LaboralCV España (laboralcv.com), and Fullstack AI Lab (fullstackailab.com).`,
    ),
    contentUa: stripEmDashes(
      `Артур Юсупов - Fullstack WordPress-розробник та Next.js / React інженер із понад 5 роками комерційного досвіду та ${KB_PROJECTS_COUNT}+ реалізованими проєктами. Проживає в Севільї (Іспанія), спеціалізується на сучасній веб-архітектурі, Headless CMS, розробці кастомних плагінів/тем, високій продуктивності, автономних Hybrid RAG AI-асистентах та SDD-розробці. Є автором та архітектором власних флагманських продуктів: Next.js 16 & Hybrid RAG Portfolio Platform (yusupovartur.com), Unitrition (unitrition.info), LaboralCV España (laboralcv.com) та Fullstack AI Lab (fullstackailab.com).`,
    ),
    contentEs: stripEmDashes(
      `Artur Yusupov es un desarrollador Fullstack WordPress e ingeniero Next.js / React con más de 5 años de experiencia comercial y ${KB_PROJECTS_COUNT}+ proyectos entregados. Reside en Sevilla, España, y se especializa en arquitectura web moderna, Headless CMS, temas y plugins personalizados, asistentes IA con arquitectura Hybrid RAG y desarrollo guiado por especificaciones (SDD). Además, es el creador y arquitecto de productos propios destacados como Next.js 16 & Hybrid RAG Portfolio Platform (yusupovartur.com), Unitrition (unitrition.info), LaboralCV España (laboralcv.com) y Fullstack AI Lab (fullstackailab.com).`,
    ),
    contentDe: stripEmDashes(
      `Artur Yusupov ist Fullstack-WordPress-Entwickler und Next.js / React Engineer mit über 5 Jahren kommerzieller Erfahrung und ${KB_PROJECTS_COUNT}+ realisierten Projekten. Mit Sitz in Sevilla (Spanien) spezialisiert er sich auf moderne Enterprise-Webarchitekturen, Headless CMS, individuelle Plugin-/Theme-Entwicklung, autonome Hybrid-RAG-KI-Assistenten und Spec-Driven AI Development. Zudem ist er Architekt eigener Flagship-Produkte wie der Next.js 16 & Hybrid RAG Portfolio Platform (yusupovartur.com), Unitrition (unitrition.info), LaboralCV España (laboralcv.com) und Fullstack AI Lab (fullstackailab.com).`,
    ),
    metadata: {
      keywords: [
        'artur',
        'yusupov',
        'bio',
        'experience',
        'seville',
        'spain',
        'fullstack',
        'personal',
        'flagship',
      ],
    },
  },
  {
    id: 'profile-tech-stack',
    type: 'profile',
    title: 'Artur Yusupov - Core Technology Stack & Personal Flagship Projects',
    slug: 'artur-tech-stack',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript 5.9',
      'Tailwind CSS v4',
      'Rust MDX-RS',
      'WebAssembly (WASM)',
      'Hybrid RAG',
      'Vercel AI SDK v7',
      'Google NotebookLM',
      'Supabase RLS',
      'Headless WordPress',
      'PHP 8+',
      'WooCommerce',
      'Shopify Liquid',
      'AWS Cloud',
      'WCAG 2.2 AA',
    ],
    content: stripEmDashes(
      `Core Technology Specialization: 1. Modern Frontend & Full-Stack: Next.js 16 (App Router, React Server Components, Turbopack, SSG/ISR), React 19, TypeScript (strict zero-any), Tailwind CSS v4, View Transitions API. 2. AI Engineering, Hybrid RAG & Native Runtimes: Custom Hybrid RAG engines (Okapi BM25 + Damerau-Levenshtein fuzzy search + TF-IDF cosine vector similarity), Vercel AI SDK v7 (streaming & Generative UI tool calling), native Rust MDX-RS compilation, in-browser WebAssembly (WASM) sandboxes, Google NotebookLM audio prompt synthesis, and Spec-Driven AI Development (SDD + TDD) with Claude Code, Cursor, and Google Antigravity. 3. Backend, Cloud & Data: Supabase (PostgreSQL, Row-Level Security / RLS, OAuth, real-time gamification), Node.js, REST & GraphQL APIs, USDA FoodData Central / ANSES CIQUAL / Open Food Facts APIs, AWS Cloud (EC2, S3, CloudFront, Route 53). 4. Enterprise WordPress & E-Commerce: Decoupled Headless WordPress with HMAC-SHA256 webhook revalidation (revalidateTag), PHP 8+, custom themes/plugins, ACF Pro, Gutenberg, WooCommerce, Shopify Liquid. 5. Applied in Personal Flagship Products: Next.js 16 & Hybrid RAG Portfolio Platform (${KB_STATIC_PAGES_COUNT} static pages / ${KB_LOCALIZED_URLS_COUNT} localized URLs across EN/UA/ES/DE, ${KB_PROJECTS_COUNT} projects & ${KB_BLOG_POSTS_COUNT} articles, autonomous Hybrid RAG, Generative UI, HSTS & 7 OWASP headers, WCAG 2.2 AA), Unitrition (Headless WordPress + Next.js 16 App Router, React 19, Supabase, local-first IndexedDB, Express API integrating USDA FoodData Central, ANSES CIQUAL, and Open Food Facts for 11 dietary frameworks & EU 1169/2011 / US FDA nutrition labels), LaboralCV España (Zero-Knowledge local-first HRTech/LegalTech & ATS CV studio for Spain on Next.js 16.5, React 19, TypeScript 6, client PII pseudonymizer + Google Gemini 2.5 Flash, 6 server-side linear React-PDF templates + DOCX/Europass, fail-closed Upstash Redis Lua + Stripe MoR, 9 Spain 2026/2027 calculators, 320 SSG pages across 5 locales, 15 KB Chrome Extension MV3 v1.0.3, 397 tests, 0 prod vulnerabilities), Fullstack AI Lab (Next.js 16, React 19, Rust MDX-RS compiling 1,135+ lessons in 90s, WASM WordPress playground, AI interview & outage simulators, NotebookLM audio prompts, Supabase RLS), and My React Portfolio Website (React 19, TypeScript, Tailwind CSS v4, View Transitions API, Vitest TDD).`,
    ),
    contentUa: stripEmDashes(
      `Технологічна спеціалізація: 1. Сучасний Frontend та Full-Stack: Next.js 16 (App Router, React Server Components, Turbopack, SSG/ISR), React 19, TypeScript (strict zero-any), Tailwind CSS v4, View Transitions API. 2. AI-інженерія, Hybrid RAG та нативні рантайми: Кастомні пайплайни Hybrid RAG (Okapi BM25 + Дамерау-Левенштейн + TF-IDF косинусна подібність), Vercel AI SDK v7 (стримінг та Generative UI), нативний компілятор Rust MDX-RS, браузерні WebAssembly (WASM) пісочниці, Google NotebookLM, SDD + TDD із Claude Code, Cursor та Google Antigravity. 3. Backend, Cloud та дані: Supabase (PostgreSQL, RLS, OAuth, гейміфікація), Node.js, REST/GraphQL API, USDA FoodData Central / ANSES CIQUAL / Open Food Facts APIs, AWS Cloud (EC2, S3, CloudFront, Route 53). 4. Enterprise WordPress та E-Commerce: Headless WordPress із HMAC-SHA256 вебхуками (revalidateTag), PHP 8+, кастомні теми/плагіни, ACF Pro, Gutenberg, WooCommerce, Shopify Liquid. 5. Втілено у власних флагманських проєктах (Personal Projects): Next.js 16 & Hybrid RAG Portfolio Platform (${KB_STATIC_PAGES_COUNT} статичних сторінок / ${KB_LOCALIZED_URLS_COUNT} локалізованих URL EN/UA/ES/DE, ${KB_PROJECTS_COUNT} проєктів і ${KB_BLOG_POSTS_COUNT} статей, автономний Hybrid RAG, Generative UI, HSTS і 7 OWASP-заголовків, WCAG 2.2 AA), Unitrition (Headless WordPress + Next.js 16 App Router, React 19, Supabase, локальний IndexedDB, Express API з інтеграцією USDA FoodData Central, ANSES CIQUAL і Open Food Facts для 11 дієтичних фреймворків та етикеток EU 1169/2011 і US FDA), LaboralCV España (Zero-Knowledge local-first HRTech/LegalTech і ATS-студія CV для Іспанії на Next.js 16.5, React 19, TypeScript 6, клієнтська псевдонімізація PII + Google Gemini 2.5 Flash, 6 серверних лінійних React-PDF + DOCX/Europass, fail-closed Upstash Redis Lua + Stripe MoR, 9 калькуляторів Іспанії 2026/2027, 320 SSG-сторінок на 5 мовах, 15 KB Chrome MV3 v1.0.3, 397 тестів, 0 вразливостей), Fullstack AI Lab (Next.js 16, React 19, Rust MDX-RS на 1 135+ уроків, WASM-пісочниця, AI-симулятори, NotebookLM, Supabase RLS) та My React Portfolio Website (React 19, TypeScript, Tailwind CSS v4, Vitest TDD).`,
    ),
    contentEs: stripEmDashes(
      `Especialización Tecnológica: 1. Frontend y Full-Stack Moderno: Next.js 16 (App Router, React Server Components, Turbopack, SSG/ISR), React 19, TypeScript (strict zero-any), Tailwind CSS v4, View Transitions API. 2. Ingeniería de IA, Hybrid RAG y Runtimes Nativos: Pipelines propios de Hybrid RAG (Okapi BM25 + Damerau-Levenshtein + similitud de coseno TF-IDF), Vercel AI SDK v7 (streaming y Generative UI), compilación nativa en Rust MDX-RS, sandboxes WebAssembly (WASM) en navegador, Google NotebookLM y SDD + TDD con Claude Code, Cursor y Google Antigravity. 3. Backend, Cloud y Datos: Supabase (PostgreSQL, RLS, OAuth, gamificación), Node.js, APIs REST/GraphQL, APIs USDA FoodData Central / ANSES CIQUAL / Open Food Facts, AWS Cloud (EC2, S3, CloudFront, Route 53). 4. WordPress Enterprise y E-Commerce: Headless WordPress con webhooks HMAC-SHA256 (revalidateTag), PHP 8+, temas/plugins a medida, ACF Pro, Gutenberg, WooCommerce, Shopify Liquid. 5. Aplicado en Proyectos Propios (Personal Projects): Next.js 16 & Hybrid RAG Portfolio Platform (${KB_STATIC_PAGES_COUNT} páginas estáticas / ${KB_LOCALIZED_URLS_COUNT} URLs localizadas EN/UA/ES/DE, ${KB_PROJECTS_COUNT} proyectos y ${KB_BLOG_POSTS_COUNT} artículos, Hybrid RAG autónomo, Generative UI, HSTS y 7 cabeceras OWASP, WCAG 2.2 AA), Unitrition (Headless WordPress + Next.js 16 App Router, React 19, Supabase, IndexedDB local-first, API Express conectada a USDA FoodData Central, ANSES CIQUAL y Open Food Facts para 11 marcos dietéticos y etiquetas UE 1169/2011 / FDA), LaboralCV España (ecosistema HRTech/LegalTech Zero-Knowledge local-first y estudio CV ATS para España en Next.js 16.5, React 19, TypeScript 6, seudonimización PII + Google Gemini 2.5 Flash, 6 plantillas PDF monocolumna en servidor + DOCX/Europass, Upstash Redis Lua fail-closed + Stripe MoR, 9 calculadoras España 2026/2027, 320 páginas SSG en 5 idiomas, extensión Chrome MV3 v1.0.3 de 15 KB, 397 tests, 0 vulnerabilidades), Fullstack AI Lab (Next.js 16, React 19, Rust MDX-RS con 1.135+ lecciones, sandbox WASM, simuladores IA, NotebookLM, Supabase RLS) y My React Portfolio Website (React 19, TypeScript, Tailwind CSS v4, Vitest TDD).`,
    ),
    contentDe: stripEmDashes(
      `Technologische Spezialisierung: 1. Moderner Frontend- & Full-Stack-Kern: Next.js 16 (App Router, React Server Components, Turbopack, SSG/ISR), React 19, TypeScript (strict zero-any), Tailwind CSS v4, View Transitions API. 2. KI-Engineering, Hybrid RAG & Native Runtimes: Eigene Hybrid-RAG-Pipelines (Okapi BM25 + Damerau-Levenshtein + TF-IDF-Kosinus-Vektorähnlichkeit), Vercel AI SDK v7 (Streaming & Generative UI), native Rust MDX-RS-Kompilierung, In-Browser WebAssembly (WASM)-Sandboxes, Google NotebookLM sowie SDD + TDD mit Claude Code, Cursor und Google Antigravity. 3. Backend, Cloud & Daten: Supabase (PostgreSQL, RLS, OAuth, Gamification), Node.js, REST-/GraphQL-APIs, USDA FoodData Central / ANSES CIQUAL / Open Food Facts APIs, AWS Cloud (EC2, S3, CloudFront, Route 53). 4. Enterprise WordPress & E-Commerce: Entkoppeltes Headless WordPress mit HMAC-SHA256-Webhooks (revalidateTag), PHP 8+, individuelle Themes/Plugins, ACF Pro, Gutenberg, WooCommerce, Shopify Liquid. 5. Eingesetzt in eigenen Flagship-Projekten (Personal Projects): Next.js 16 & Hybrid RAG Portfolio Platform (${KB_STATIC_PAGES_COUNT} statische Seiten / ${KB_LOCALIZED_URLS_COUNT} lokalisierte URLs EN/UA/ES/DE, ${KB_PROJECTS_COUNT} Projekte & ${KB_BLOG_POSTS_COUNT} Artikel, autonomer Hybrid RAG, Generative UI, HSTS & 7 OWASP-Header, WCAG 2.2 AA), Unitrition (Headless WordPress + Next.js 16 App Router, React 19, Supabase, Local-First-IndexedDB, Express-API mit Anbindung an USDA FoodData Central, ANSES CIQUAL und Open Food Facts für 11 Ernährungsmodelle & EU-1169/2011-/US-FDA-Etiketten), LaboralCV España (Zero-Knowledge-, Local-First-HRTech/LegalTech- & ATS-CV-Studio für Spanien auf Next.js 16.5, React 19, TypeScript 6, Client-PII-Pseudonymisierung + Google Gemini 2.5 Flash, 6 serverseitige lineare React-PDF-Vorlagen + DOCX/Europass, Fail-Closed-Upstash-Redis-Lua + Stripe MoR, 9 Spanien-Rechner 2026/2027, 320 SSG-Seiten in 5 Sprachen, 15-KB-Chrome-MV3 v1.0.3, 397 Tests, 0 Schwachstellen), Fullstack AI Lab (Next.js 16, React 19, Rust MDX-RS mit 1.135+ Lektionen, WASM-Sandbox, KI-Simulatoren, NotebookLM, Supabase RLS) und My React Portfolio Website (React 19, TypeScript, Tailwind CSS v4, Vitest TDD).`,
    ),
    metadata: {
      keywords: [
        'technologies',
        'stack',
        'specialize',
        'skills',
        'tools',
        'frontend',
        'backend',
        'personal',
        'flagship',
        'fullstack-ai-lab',
        'unitrition',
        'rust',
        'wasm',
        'supabase',
        'nextjs',
        'react',
        'wordpress',
      ],
    },
  },
]

const buildServiceChunks = (): KnowledgeChunk[] => {
  const chunks: KnowledgeChunk[] = [
    {
      id: 'services-b2b',
      type: 'service',
      title: 'B2B Services, Pricing & Engineering Capabilities',
      slug: 'services',
      content: stripEmDashes(
        'Key engineering services provided by Artur Yusupov: 1. White-label web engineering for digital agencies under strict NDA. 2. Headless WordPress and monolith migrations to Next.js 16. 3. Web performance & Core Web Vitals optimization (PageSpeed 95+). 4. Custom web development for businesses and clinics in Seville & Spain. 5. Custom RAG AI Assistants & 24/7 business automation. Flexible cooperation formats including fixed-price milestone delivery, dedicated retainers, and transparent sprint billing.',
      ),
      contentUa: stripEmDashes(
        'Ключові послуги Артура Юсупова: 1. White-label розробка Marca Blanca для digital-агенцій під NDA. 2. Міграція з WordPress на Next.js 16 Headless. 3. Оптимізація Core Web Vitals (PageSpeed 95+). 4. Розробка сайтів під ключ у Севільї та Іспанії. 5. Корпоративні RAG AI-асистенти 24/7.',
      ),
      contentEs: stripEmDashes(
        'Servicios B2B de ingeniería web de Artur Yusupov: 1. Desarrollo web marca blanca para agencias digitales bajo NDA. 2. Migración de WordPress a Next.js 16 Headless. 3. Optimización Core Web Vitals y Google Ads (PageSpeed 95+). 4. Desarrollo web a medida en Sevilla y España para Pymes. 5. Asistentes virtuales de IA con RAG 24/7.',
      ),
      contentDe: stripEmDashes(
        'B2B-Web-Engineering-Leistungen von Artur Yusupov: 1. White-Label-Webentwicklung für Digitalagenturen unter strenger NDA. 2. Headless-WordPress- und Monolith-Migrationen auf Next.js 16. 3. Web-Performance- & Core-Web-Vitals-Optimierung (PageSpeed 95+). 4. Maßgeschneiderte Webentwicklung für Unternehmen und Kliniken in Sevilla, Spanien & DACH. 5. Individuelle RAG-AI-Assistenten & 24/7 Business-Automatisierung.',
      ),
      metadata: {
        keywords: [
          'services',
          'wordpress',
          'nextjs',
          'react',
          'woocommerce',
          'aws',
          'pricing',
          'price',
          'rates',
          'contract',
          'hire',
          'cost',
          'b2b',
        ],
      },
    },
  ]

  for (const service of allServices) {
    const en = service.content.en
    const es = service.content.es
    const ua = service.content.ua
    const de = service.content.de

    const metricsStr = en.metrics.map((m) => `${m.label}: ${m.value}`).join('; ')
    const probsStr = en.problemsSolved.map((p) => `${p.title}: ${p.desc}`).join('; ')
    const delivStr = en.deliverables.map((d) => `${d.title}: ${d.items.join(', ')}`).join('; ')
    const faqsStr = en.faqs.map((f) => `Q: ${f.q} A: ${f.a}`).join(' | ')

    const metricsStrEs = es.metrics.map((m) => `${m.label}: ${m.value}`).join('; ')
    const probsStrEs = es.problemsSolved.map((p) => `${p.title}: ${p.desc}`).join('; ')
    const delivStrEs = es.deliverables.map((d) => `${d.title}: ${d.items.join(', ')}`).join('; ')
    const faqsStrEs = es.faqs.map((f) => `Q: ${f.q} A: ${f.a}`).join(' | ')

    const metricsStrUa = ua.metrics.map((m) => `${m.label}: ${m.value}`).join('; ')
    const probsStrUa = ua.problemsSolved.map((p) => `${p.title}: ${p.desc}`).join('; ')
    const delivStrUa = ua.deliverables.map((d) => `${d.title}: ${d.items.join(', ')}`).join('; ')
    const faqsStrUa = ua.faqs.map((f) => `Q: ${f.q} A: ${f.a}`).join(' | ')

    const metricsStrDe = de.metrics.map((m) => `${m.label}: ${m.value}`).join('; ')
    const probsStrDe = de.problemsSolved.map((p) => `${p.title}: ${p.desc}`).join('; ')
    const delivStrDe = de.deliverables.map((d) => `${d.title}: ${d.items.join(', ')}`).join('; ')
    const faqsStrDe = de.faqs.map((f) => `F: ${f.q} A: ${f.a}`).join(' | ')

    chunks.push({
      id: `service-${service.slug}`,
      type: 'service',
      title: stripEmDashes(en.title),
      slug: service.slug,
      category: service.audience,
      content: stripEmDashes(
        `${en.title}. ${en.shortDesc} ${en.heroLead} Metrics: ${metricsStr}. Problems Solved: ${probsStr}. Deliverables: ${delivStr}. FAQs: ${faqsStr}.`,
      ),
      contentEs: stripEmDashes(
        `${es.title}. ${es.shortDesc} ${es.heroLead} Métricas: ${metricsStrEs}. Problemas que Resuelve: ${probsStrEs}. Entregables: ${delivStrEs}. Preguntas Frecuentes: ${faqsStrEs}.`,
      ),
      contentUa: stripEmDashes(
        `${ua.title}. ${ua.shortDesc} ${ua.heroLead} Метрики: ${metricsStrUa}. Проблеми, які вирішує: ${probsStrUa}. Результати: ${delivStrUa}. Часті питання: ${faqsStrUa}.`,
      ),
      contentDe: stripEmDashes(
        `${de.title}. ${de.shortDesc} ${de.heroLead} Kennzahlen: ${metricsStrDe}. Gelöste Probleme: ${probsStrDe}. Leistungen: ${delivStrDe}. Häufige Fragen: ${faqsStrDe}.`,
      ),
      metadata: {
        keywords: [
          'service',
          service.slug,
          service.audience,
          ...en.badge.toLowerCase().split(/\s+/),
          ...service.relevantProjectSlugs,
        ],
      },
    })
  }

  return chunks
}

const buildMethodologyChunks = (): KnowledgeChunk[] => [
  {
    id: 'methodology-harness',
    type: 'methodology',
    title: 'AI-Harness, Spec-Driven Development (SDD), TDD, and Quality Standards',
    slug: 'methodology',
    content: stripEmDashes(
      'Artur Yusupov adheres to the 2026 AI-Harness engineering methodology across 4 phases: 1. Spec Engineering & EARS: Low-level codebase audit and translating requirements into EARS (Easy Approach to Requirements Syntax) inside specs/<feature>/ (spec.md, plan.md, tasks.md, analysis.md) before coding to prevent AI hallucinations. 2. Agentic Execution & MCP: Orchestrating Claude Code, Google Antigravity, Cursor, and Devin (Windsurf) via Model Context Protocol (MCP) and repository guardrails (constitution.md, AGENTS.md, DESIGN_SYSTEM.md, SECURITY.md) with Human-in-the-Loop review and characterization tests for legacy migrations, achieving +35% team velocity and up to 3x refactoring speed. 3. Hybrid Verification & TDD: Strict Red-Green-Refactor cycle using Vitest (270 tests across 49 suites), React Testing Library, Playwright E2E + axe-core WCAG 2.2 AA / EAA (Ley 11/2023, EN 301 549) compliance, tsc --noEmit (strict zero-any), ESLint/WPCS, and pnpm audit. 4. CWV Optimization, GEO & CI/CD: Sub-second Core Web Vitals (LCP < 1.2s, INP < 50ms), Generative Engine Optimization (llms.txt, AI.json, JSON-LD @graph), Server-Side Tracking (sGTM), HSTS + 7 OWASP headers, and automated GitHub Actions / Cloudflare Workers Edge deployments.',
    ),
    contentUa: stripEmDashes(
      'Артур Юсупов дотримується інженерної методології AI-Harness 2026 у 4 фази: 1. Spec Engineering та EARS: аудит кодової бази та написання специфікацій у specs/<feature>/ (spec.md, plan.md, tasks.md, analysis.md) за синтаксисом EARS перед генерацією коду для усунення галюцинацій. 2. Agentic Execution та MCP: оркестрація Claude Code, Google Antigravity, Cursor та Devin (Windsurf) через Model Context Protocol (MCP) і правила воркспейсу (constitution.md, AGENTS.md, DESIGN_SYSTEM.md, SECURITY.md) із контролем Human-in-the-Loop (+35% швидкості фіч у команді та 3x прискорення рефакторингу). 3. Гібридна верифікація та TDD: цикл Red-Green-Refactor на Vitest (270 тестів у 49 наборах), React Testing Library, Playwright E2E + axe-core WCAG 2.2 AA / EAA (Ley 11/2023, EN 301 549), tsc --noEmit (strict zero-any), ESLint/WPCS та pnpm audit. 4. Оптимізація CWV, GEO та CI/CD: субсекундні Core Web Vitals (LCP < 1.2s, INP < 50ms), GEO (llms.txt, AI.json, JSON-LD @graph), sGTM, HSTS і 7 OWASP-заголовків та автодеплой у GitHub Actions / Cloudflare Workers Edge.',
    ),
    contentEs: stripEmDashes(
      'Artur Yusupov aplica la metodología de ingeniería AI-Harness 2026 en 4 fases: 1. Spec Engineering y EARS: auditoría de código y redacción de especificaciones bajo specs/<feature>/ (spec.md, plan.md, tasks.md, analysis.md) con sintaxis EARS antes de programar para evitar alucinaciones. 2. Ejecución Agéntica y MCP: orquestación de Claude Code, Google Antigravity, Cursor y Devin (Windsurf) mediante Model Context Protocol (MCP) y reglas de repositorio (constitution.md, AGENTS.md, DESIGN_SYSTEM.md, SECURITY.md) con supervisión Human-in-the-Loop (+35% de velocidad de entrega y hasta 3x en refactorización). 3. Verificación Híbrida y TDD: ciclo Red-Green-Refactor con Vitest (270 tests en 49 suites), React Testing Library, Playwright E2E + axe-core WCAG 2.2 AA / EAA (Ley 11/2023, EN 301 549), tsc --noEmit (zero-any), ESLint/WPCS y pnpm audit. 4. Optimización CWV, GEO y CI/CD: Core Web Vitals subsegundo (LCP < 1.2s, INP < 50ms), GEO (llms.txt, AI.json, JSON-LD @graph), sGTM, HSTS + 7 cabeceras OWASP y CI/CD en GitHub Actions / Cloudflare Workers Edge.',
    ),
    contentDe: stripEmDashes(
      'Artur Yusupov folgt der AI-Harness-Engineering-Methodik 2026 in 4 Phasen: 1. Spec Engineering & EARS: Low-Level-Code-Audit und Spezifikation unter specs/<feature>/ (spec.md, plan.md, tasks.md, analysis.md) im EARS-Format vor dem Coding gegen KI-Halluzinationen. 2. Agentic Execution & MCP: Orchestrierung von Claude Code, Google Antigravity, Cursor und Devin (Windsurf) über das Model Context Protocol (MCP) und Repository-Regeln (constitution.md, AGENTS.md, DESIGN_SYSTEM.md, SECURITY.md) mit Human-in-the-Loop-Kontrolle (+35% Team-Velocity und bis zu 3x schnelleres Refactoring). 3. Hybride Verifikation & TDD: Strikter Red-Green-Refactor-Zyklus mit Vitest (270 Specs in 49 Suites), React Testing Library, Playwright E2E + axe-core WCAG 2.2 AA / EAA (Ley 11/2023, EN 301 549), tsc --noEmit (zero-any), ESLint/WPCS und pnpm audit. 4. CWV-Optimierung, GEO & CI/CD: Sub-Sekunden Core Web Vitals (LCP < 1.2s, INP < 50ms), GEO (llms.txt, AI.json, JSON-LD @graph), sGTM, HSTS & 7 OWASP-Header und GitHub Actions / Cloudflare Workers Edge CI/CD.',
    ),
    metadata: {
      keywords: [
        'methodology',
        'sdd',
        'tdd',
        'ears',
        'mcp',
        'claude',
        'antigravity',
        'cursor',
        'vitest',
        'playwright',
        'wcag',
        'eaa',
        'devsecops',
        'quality',
        'ai-harness',
      ],
    },
  },
]

const extractBlogSectionOutline = (markdown?: string): string => {
  if (!markdown) return ''
  const headings = Array.from(markdown.matchAll(/^#{2,3}\s+(.+)$/gm)).map((m) =>
    m[1].replace(/[*_`[\]()]/g, '').trim(),
  )
  return headings.length > 0 ? ` Sections: ${headings.slice(0, 14).join('; ')}.` : ''
}

const buildBlogChunks = (): KnowledgeChunk[] => {
  return allBlogPosts.map((post) => {
    const titleDe = (post.title as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>).de
    const categoryDe = (post.categoryLabel as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>).de
    const tldrDe = (post.tldr as Partial<Record<'en' | 'ua' | 'es' | 'de', string[]>>).de
    const descDe = (post.description as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>).de
    const contentDeBody = (post.content as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>).de

    const outlineEn = extractBlogSectionOutline(post.content.en)
    const outlineUa = extractBlogSectionOutline(post.content.ua)
    const outlineEs = extractBlogSectionOutline(post.content.es)
    const outlineDe = extractBlogSectionOutline(contentDeBody || post.content.en)

    return {
      id: `blog-${post.slug}`,
      type: 'blog' as const,
      title: post.title.en,
      slug: post.slug,
      category: post.category,
      technologies: post.tags,
      content: stripEmDashes(
        `Engineering Article: ${post.title.en}. Category: ${post.categoryLabel.en}. Key Takeaways: ${post.tldr.en.join(' ')}. Summary: ${post.description.en}.${outlineEn} Article link: /en/blog/${post.slug}`,
      ),
      contentUa: stripEmDashes(
        `Інженерна стаття: ${post.title.ua}. Категорія: ${post.categoryLabel.ua}. Ключові тези: ${post.tldr.ua.join(' ')}. Опис: ${post.description.ua}.${outlineUa} Посилання на статтю: /ua/blog/${post.slug}`,
      ),
      contentEs: stripEmDashes(
        `Artículo técnico: ${post.title.es}. Categoría: ${post.categoryLabel.es}. Conclusiones: ${post.tldr.es.join(' ')}. Resumen: ${post.description.es}.${outlineEs} Enlace al artículo: /es/blog/${post.slug}`,
      ),
      contentDe: titleDe
        ? stripEmDashes(
            `Technischer Fachartikel: ${titleDe}. Kategorie: ${categoryDe || post.categoryLabel.en}. Kernaussagen: ${(tldrDe || post.tldr.en).join(' ')}. Zusammenfassung: ${descDe || post.description.en}.${outlineDe} Artikellink: /de/blog/${post.slug}`,
          )
        : undefined,
      metadata: {
        keywords: [
          'blog',
          'article',
          post.category.toLowerCase(),
          ...post.slug.split('-'),
          ...post.tags.map((t) => t.toLowerCase()),
        ],
      },
    }
  })
}

const buildBlogSummaries = (posts: BlogPost[]): BlogPostSummary[] =>
  posts.map((post) => {
    const titleDe =
      (post.title as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>).de || post.title.en
    return {
      slug: post.slug,
      date: post.date,
      category: post.category,
      tags: post.tags,
      image: post.image,
      title: post.title,
      description: post.description,
      categoryLabel: post.categoryLabel,
      readTime: post.readTime,
      tldr: post.tldr,
      appliedProjects: post.appliedProjects,
      foldedTitles: {
        en: foldForSearch(post.title.en),
        ua: foldForSearch(post.title.ua),
        es: foldForSearch(post.title.es),
        de: foldForSearch(titleDe),
      },
    }
  })

/**
 * Builds the complete precomputed knowledge base, chunk search metadata,
 * flat inverted BM25 index, and lightweight blog summaries at build time.
 */
export function buildPrebuiltKnowledgeData(): PrebuiltKnowledgeData {
  const projects = buildProjectOverviewChunks()
  const projectFacets = buildProjectFacetedSubchunks(projects)
  const profile = buildProfileChunks()
  const services = buildServiceChunks()
  const methodology = buildMethodologyChunks()
  const blog = buildBlogChunks()

  const chunks: KnowledgeChunk[] = [
    ...projects,
    ...projectFacets,
    ...profile,
    ...services,
    ...methodology,
    ...blog,
  ]

  const lowerTitles: string[] = []
  const lowerSlugs: Array<string | null> = []
  const lowerTechnologies: Array<string[] | null> = []
  const docLengths: number[] = []
  const postingsMap = new Map<string, number[]>()

  let totalLength = 0

  for (let docIdx = 0; docIdx < chunks.length; docIdx++) {
    const chunk = chunks[docIdx]
    lowerTitles.push(foldForSearch(chunk.title))
    lowerSlugs.push(chunk.slug ? chunk.slug.toLowerCase() : null)
    lowerTechnologies.push(
      chunk.technologies && chunk.technologies.length > 0
        ? chunk.technologies.map((tech) => foldForSearch(tech))
        : null,
    )

    const combinedText = [
      chunk.title,
      chunk.content,
      chunk.contentUa || '',
      chunk.contentEs || '',
      chunk.contentDe || '',
      chunk.technologies?.join(' ') || '',
      chunk.category || '',
      chunk.metadata?.keywords?.join(' ') || '',
    ].join(' ')

    const tokens = tokenize(combinedText)
    const termFrequencies = new Map<string, number>()

    for (const token of tokens) {
      termFrequencies.set(token, (termFrequencies.get(token) || 0) + 1)
    }

    for (const [token, tf] of termFrequencies) {
      let list = postingsMap.get(token)
      if (!list) {
        list = []
        postingsMap.set(token, list)
      }
      list.push(docIdx, tf)
    }

    const docLength = tokens.length
    docLengths.push(docLength)
    totalLength += docLength
  }

  const totalDocs = chunks.length
  const avgDocLength = totalDocs > 0 ? Math.round((totalLength / totalDocs) * 10000) / 10000 : 1

  const postings: Record<string, number[]> = {}

  const sortedTokens = Array.from(postingsMap.keys()).sort()
  for (const token of sortedTokens) {
    postings[token] = postingsMap.get(token)!
  }

  return {
    version: '2026.3.0',
    counts: {
      projects: projects.length,
      projectFacets: projectFacets.length,
      profile: profile.length,
      services: services.length,
      methodology: methodology.length,
      blog: blog.length,
      totalChunks: chunks.length,
    },
    chunks,
    chunkSearchMeta: {
      lowerTitles,
      lowerSlugs,
      lowerTechnologies,
    },
    bm25: {
      totalDocs,
      avgDocLength,
      docLengths,
      postings,
    },
    blogSummaries: buildBlogSummaries(allBlogPosts),
  }
}
