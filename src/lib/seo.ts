import type { ServiceItem } from '../data/services/types'
import { Project, TechnologyItem } from '../components/projects/project-types'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.yusupovartur.com'

export function toBcp47Lang(locale = 'en'): string {
  return locale === 'ua' ? 'uk' : locale
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function toAbsoluteAssetUrl(imagePath: string): string {
  if (!imagePath) return `${baseUrl}/images/og-image.jpg`
  if (imagePath.startsWith('http')) return imagePath
  const cleaned = imagePath.replace(/^\/Portfolio(?=\/)/i, '')
  return `${baseUrl}${cleaned.startsWith('/') ? cleaned : `/${cleaned}`}`
}

export function toAbsoluteOgImageUrl(imagePath: string): string {
  const absoluteUrl = toAbsoluteAssetUrl(imagePath)
  const blogSvgMatch = absoluteUrl.match(
    /^(https?:\/\/[^/]+)\/images\/blog\/([^/?#]+)\.svg(\?.*)?$/i,
  )
  if (blogSvgMatch) {
    return `${blogSvgMatch[1]}/images/blog/og/${blogSvgMatch[2]}.png`
  }
  if (/\.svg(\?.*)?$/i.test(absoluteUrl)) {
    return `${baseUrl}/images/blog/cover-nextjs-vs-headless-wp.png`
  }
  return absoluteUrl
}

export function extractProjectKeywords(project: Project): string {
  const techSet = new Set<string>()
  if (project.category) {
    for (const cat of project.category) {
      if (cat && cat !== 'All Projects') techSet.add(cat)
    }
  }
  const techs = project.technologies
  if (Array.isArray(techs)) {
    for (const item of techs) {
      if (typeof item === 'string') techSet.add(item)
    }
  } else if (techs && typeof techs === 'object') {
    for (const group of Object.values(techs)) {
      if (Array.isArray(group)) {
        for (const item of group as TechnologyItem[]) {
          if (typeof item === 'string') {
            techSet.add(item)
          } else if (item && typeof item.short === 'string') {
            techSet.add(item.short)
          }
        }
      }
    }
  }
  return Array.from(techSet)
    .map((k) => k.replace(/[\u2014\u2013]/g, '-'))
    .join(', ')
}

export interface ProjectJsonLd {
  '@context': string
  '@type': string
  headline: string
  description: string
  image: string
  url: string
  datePublished?: string
  dateModified?: string
  inLanguage?: string
  keywords?: string
  subjectOf?: {
    '@type': string
    url: string
  }
  author: {
    '@type': string
    name: string
    url: string
  }
  about: {
    '@type': string
    name: string
    applicationCategory: string
    operatingSystem: string
    url?: string
    codeRepository?: string
  }
}

export interface BreadcrumbListJsonLd {
  '@context': string
  '@type': string
  itemListElement: {
    '@type': string
    position: number
    name: string
    item: string
  }[]
}

export function buildProjectJsonLd(
  project: Project,
  slug: string,
  locale = 'en',
): ProjectJsonLd {
  const desc =
    locale === 'ua' && project.descriptionUa
      ? project.descriptionUa
      : locale === 'es' && project.descriptionEs
        ? project.descriptionEs
        : locale === 'de' && project.descriptionDe
          ? project.descriptionDe
          : project.description

  const keywords = extractProjectKeywords(project)

  const about: ProjectJsonLd['about'] = {
    '@type': 'SoftwareApplication',
    name: project.title.replace(/[\u2014\u2013]/g, '-'),
    applicationCategory: project.category?.[0] || 'WebApplication',
    operatingSystem: 'All',
  }

  if (project.liveUrl && project.liveUrl.startsWith('http')) {
    about.url = project.liveUrl
  }
  if (project.githubUrl && project.githubUrl.startsWith('http')) {
    about.codeRepository = project.githubUrl
  }

  const jsonLd: ProjectJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: project.title.replace(/[\u2014\u2013]/g, '-'),
    description: desc.replace(/[\u2014\u2013]/g, '-'),
    image: toAbsoluteAssetUrl(project.image),
    url: `${baseUrl}/${locale}/projects/${slug}`,
    datePublished: '2026-01-15T00:00:00Z',
    dateModified: '2026-10-22T00:00:00Z',
    inLanguage: toBcp47Lang(locale),
    author: {
      '@type': 'Person',
      name: 'Artur Yusupov',
      url: baseUrl,
    },
    about,
  }

  if (keywords) {
    jsonLd.keywords = keywords
  }

  if (project.deepDiveBlogSlug) {
    jsonLd.subjectOf = {
      '@type': 'TechArticle',
      url: `${baseUrl}/${locale}/blog/${project.deepDiveBlogSlug}`,
    }
  }

  return jsonLd
}

export function buildProjectBreadcrumbsJsonLd(
  project: Project,
  slug: string,
  locale = 'en',
): BreadcrumbListJsonLd {
  const homeLabel =
    locale === 'ua' ? 'Головна' : locale === 'es' ? 'Inicio' : locale === 'de' ? 'Startseite' : 'Home'
  const projectsLabel =
    locale === 'ua' ? 'Проєкти' : locale === 'es' ? 'Proyectos' : locale === 'de' ? 'Projekte' : 'Projects'

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: projectsLabel,
        item: `${baseUrl}/${locale}#projects`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title.replace(/[\u2014\u2013]/g, '-'),
        item: `${baseUrl}/${locale}/projects/${slug}`,
      },
    ],
  }
}

export interface FaqPageJsonLd {
  '@context': string
  '@type': string
  mainEntity: {
    '@type': string
    name: string
    acceptedAnswer: {
      '@type': string
      text: string
    }
  }[]
}

export function buildWebsiteFaqJsonLd(locale = 'en'): FaqPageJsonLd {
  const faqItems = [
    {
      q:
        locale === 'ua'
          ? 'Хто такий Артур Юсупов?'
          : locale === 'es'
            ? '¿Quién es Artur Yusupov?'
            : locale === 'de'
              ? 'Wer ist Artur Yusupov?'
              : 'Who is Artur Yusupov?',
      a:
        locale === 'ua'
          ? 'Артур Юсупов - Fullstack WordPress-розробник та Next.js/React інженер із понад 5 роками комерційного досвіду, що спеціалізується на високопродуктивних веб-додатках, архітектурі Headless CMS та кастомних RAG AI-асистентах.'
          : locale === 'es'
            ? 'Artur Yusupov es un desarrollador Fullstack de WordPress e ingeniero Next.js/React con más de 5 años de experiencia comercial, especializado en aplicaciones web de alto rendimiento, Headless CMS y asistentes de IA con arquitectura RAG.'
            : locale === 'de'
              ? 'Artur Yusupov ist Fullstack-WordPress-Entwickler und Next.js/React-Ingenieur mit über 5 Jahren kommerzieller Erfahrung, spezialisiert auf hochperformante Webanwendungen, Headless-CMS-Architekturen und maßgeschneiderte RAG-KI-Assistenten.'
              : 'Artur Yusupov is a Fullstack WordPress Developer and Next.js / React Engineer with over 5+ years of commercial experience, specializing in high-performance web applications, Headless CMS architectures, and custom RAG AI assistants.',
    },
    {
      q:
        locale === 'ua'
          ? 'Які архітектурні стеки ви розробляєте?'
          : locale === 'es'
            ? '¿Qué arquitecturas y tecnologías desarrollas?'
            : locale === 'de'
              ? 'Welche Architekturen und Technologie-Stacks entwickeln Sie?'
              : 'What architectural stacks do you engineer?',
      a:
        locale === 'ua'
          ? 'Основний стек включає Next.js 16 (App Router + RSC), кастомні теми WordPress на PHP 8+ з ACF Pro, Headless WordPress (Next.js + WP REST API), TypeScript, Tailwind CSS та Shopify Liquid.'
          : locale === 'es'
            ? 'El stack principal incluye Next.js 16 (App Router + RSC), temas personalizados de WordPress en PHP 8+ con ACF Pro, Headless WordPress (Next.js + WP REST API), TypeScript, Tailwind CSS y Shopify Liquid.'
            : locale === 'de'
              ? 'Der Kern-Stack umfasst Next.js 16 (App Router + RSC), maßgeschneiderte WordPress-Themes auf PHP 8+ mit ACF Pro, Headless WordPress (Next.js + WP REST API), TypeScript, Tailwind CSS und Shopify Liquid.'
              : 'The core stack includes Next.js 16 (App Router + RSC), custom WordPress themes on PHP 8+ with ACF Pro, Headless WordPress (Next.js + WP REST API), TypeScript, Tailwind CSS, and Shopify Liquid.',
    },
    {
      q:
        locale === 'ua'
          ? 'Як ви гарантуєте показники Core Web Vitals?'
          : locale === 'es'
            ? '¿Cómo garantizas las métricas de Core Web Vitals?'
            : locale === 'de'
              ? 'Wie garantieren Sie optimale Core Web Vitals Werte?'
              : 'How do you guarantee Core Web Vitals performance?',
      a:
        locale === 'ua'
          ? 'Всі проєкти оптимізуються під оцінку 95+ у Lighthouse, субсекундний LCP (до 0.8с), нульовий CLS (0.00) та миттєвий відгук INP завдяки кодовому розділенню, WebP/AVIF пайплайнам та серверному рендерингу.'
          : locale === 'es'
            ? 'Todos los proyectos se optimizan para una puntuación de 95+ en Lighthouse, LCP subsegundo (menos de 0.8s), CLS cero (0.00) e INP inmediato mediante división de código, optimización WebP/AVIF y renderizado en servidor.'
            : locale === 'de'
              ? 'Alle Projekte werden auf Lighthouse-Werte von 95+, ein LCP unter 0.8s, null CLS (0.00) und reaktionsschnelles INP durch Code-Splitting, WebP/AVIF-Pipelines und Server-Side Rendering optimiert.'
              : 'All projects are strictly optimized for 95+ Lighthouse scores, sub-second LCP (<0.8s), zero CLS (0.00), and responsive INP via route code-splitting, WebP/AVIF image pipelines, and server-side rendering.',
    },
    {
      q:
        locale === 'ua'
          ? 'Чи доступні ви для віддаленої роботи та B2B проєктів?'
          : locale === 'es'
            ? '¿Estás disponible para contratos remotos y proyectos B2B?'
            : locale === 'de'
              ? 'Stehen Sie für Remote-Verträge und B2B-Projekte zur Verfügung?'
              : 'Are you available for remote contracts and B2B projects?',
      a:
        locale === 'ua'
          ? 'Так, відкритий до віддаленої співпраці, контрактних ролей та розробки під ключ з офіційною реєстрацією в Іспанії (ЄС).'
          : locale === 'es'
            ? 'Sí, disponible para colaboraciones remotas, contratos B2B y desarrollo llave en mano con sede en Sevilla, España (Unión Europea).'
            : locale === 'de'
              ? 'Ja, verfügbar für Remote-Zusammenarbeit, B2B-Verträge und schlüsselfertige Webentwicklung mit Standort in Sevilla, Spanien (Europäische Union).'
              : 'Yes, available for remote roles, contract engagements, and turnkey engineering projects with registered business operations in Seville, Spain (EU).',
    },
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export interface BlogCatalogJsonLdItem {
  title: string
  desc: string
  date: string
  coverImage: string
  slug: string
}

export function buildBlogCatalogJsonLd(
  posts: BlogCatalogJsonLdItem[],
  locale = 'en',
) {
  const isUa = locale === 'ua'
  const isEs = locale === 'es'
  const isDe = locale === 'de'

  const title = isUa
    ? 'Архітектура Next.js 16 та інженерний блог | Артур Юсупов'
    : isEs
      ? 'Arquitectura Web y Next.js 16 en Producción | Artur Yusupov'
      : isDe
        ? 'Webarchitektur & Next.js 16 Engineering | Artur Yusupov'
        : 'Web Architecture & Next.js 16 Engineering | Artur Yusupov'

  const description = isUa
    ? '47 практичних досліджень: міграція на Next.js 16, кешування HPOS, автономні AI-агенти та оптимізація швидкості до < 0.8s.'
    : isEs
      ? '47 artículos técnicos avanzados: Next.js 16, WordPress headless con HPOS, agentes IA autónomos y cumplimiento WCAG 2.2 AA.'
      : isDe
        ? '47 praxisnahe Architektur-Fallstudien: Next.js 16, Headless WordPress mit HPOS, autonome KI-Agenten und Sub-Sekunden-Performance.'
        : 'Explore 47 production-grade engineering guides on Next.js 16, Hybrid RAG, high-concurrency WordPress, and sub-second Core Web Vitals.'

  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${baseUrl}/${locale}/blog#blog`,
    name: title,
    description: description,
    url: `${baseUrl}/${locale}/blog`,
    inLanguage: toBcp47Lang(locale),
    author: {
      '@type': 'Person',
      name: 'Artur Yusupov',
      url: baseUrl,
      jobTitle: 'Senior Fullstack Web Engineer & AI Developer',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Seville',
        addressCountry: 'ES',
      },
    },
    publisher: {
      '@type': 'Person',
      name: 'Artur Yusupov',
      url: baseUrl,
    },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title.replace(/[\u2014\u2013]/g, '-'),
      description: post.desc.replace(/[\u2014\u2013]/g, '-'),
      url: `${baseUrl}/${locale}/blog/${post.slug}`,
      datePublished: `${post.date}T00:00:00Z`,
      dateModified: `${post.date}T00:00:00Z`,
      image: toAbsoluteAssetUrl(post.coverImage),
      author: {
        '@type': 'Person',
        name: 'Artur Yusupov',
        url: baseUrl,
      },
    })),
  }
}

export function buildBlogPostJsonLd(
  postTitle: string,
  postDesc: string,
  coverImage: string,
  date: string,
  slug: string,
  locale = 'en',
  options?: {
    tags?: string[]
    readTime?: string
    appliedProjects?: { slug: string; name: string }[]
  },
) {
  const digitsOnly = options?.readTime ? options.readTime.replace(/\D+/g, '') : ''
  const isoDuration = digitsOnly ? `PT${digitsOnly}M` : undefined

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: postTitle.replace(/[\u2014\u2013]/g, '-'),
    description: postDesc.replace(/[\u2014\u2013]/g, '-'),
    image: toAbsoluteAssetUrl(coverImage),
    url: `${baseUrl}/${locale}/blog/${slug}`,
    datePublished: `${date}T00:00:00Z`,
    dateModified: `${date}T00:00:00Z`,
    inLanguage: toBcp47Lang(locale),
    author: {
      '@type': 'Person',
      name: 'Artur Yusupov',
      url: baseUrl,
      jobTitle: 'Senior Fullstack Web Engineer & AI Developer',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Seville',
        addressCountry: 'ES',
      },
    },
    publisher: {
      '@type': 'Person',
      name: 'Artur Yusupov',
      url: baseUrl,
    },
    spatialCoverage: 'Spain, European Union',
  }

  if (options?.tags && options.tags.length > 0) {
    jsonLd.keywords = options.tags.join(', ')
  }
  if (isoDuration) {
    jsonLd.timeRequired = isoDuration
  }
  if (options?.appliedProjects && options.appliedProjects.length > 0) {
    jsonLd.about = options.appliedProjects.map((p) => ({
      '@type': 'SoftwareApplication',
      name: p.name,
      url: `${baseUrl}/${locale}/projects/${p.slug}`,
    }))
  }

  return jsonLd
}

export function buildBlogCatalogBreadcrumbsJsonLd(
  locale = 'en',
): BreadcrumbListJsonLd {
  const homeLabel =
    locale === 'ua' ? 'Головна' : locale === 'es' ? 'Inicio' : locale === 'de' ? 'Startseite' : 'Home'
  const blogLabel =
    locale === 'ua'
      ? 'Інженерний блог'
      : locale === 'es'
        ? 'Blog de Ingeniería'
        : locale === 'de'
          ? 'Engineering-Blog'
          : 'Engineering Blog'

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: blogLabel,
        item: `${baseUrl}/${locale}/blog`,
      },
    ],
  }
}

export function buildBlogBreadcrumbsJsonLd(
  postTitle: string,
  slug: string,
  locale = 'en',
): BreadcrumbListJsonLd {
  const homeLabel =
    locale === 'ua' ? 'Головна' : locale === 'es' ? 'Inicio' : locale === 'de' ? 'Startseite' : 'Home'
  const blogLabel = locale === 'ua' ? 'Блог' : 'Blog'

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: blogLabel,
        item: `${baseUrl}/${locale}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: postTitle.replace(/[\u2014\u2013]/g, '-'),
        item: `${baseUrl}/${locale}/blog/${slug}`,
      },
    ],
  }
}

export function buildPersonAndWebsiteJsonLd(locale = 'en') {
  const isUa = locale === 'ua'
  const isEs = locale === 'es'
  const isDe = locale === 'de'

  const jobTitle = isUa
    ? 'Senior Fullstack Web Engineer & AI Developer'
    : isEs
      ? 'Ingeniero Web Fullstack Senior y Desarrollador IA'
      : isDe
        ? 'Senior Fullstack Web-Ingenieur & KI-Entwickler'
        : 'Senior Fullstack Web Engineer & AI Developer'

  const description = isUa
    ? 'Портфоліо та інженерний хаб Артура Юсупова - Fullstack WordPress-розробника, React/Next.js інженера та спеціаліста з AI-інтеграцій та SEO.'
    : isEs
      ? 'Portafolio y centro de ingeniería de Artur Yusupov - Desarrollador Fullstack WordPress, ingeniero React/Next.js y especialista en IA y SEO.'
      : isDe
        ? 'Portfolio und Engineering-Hub von Artur Yusupov - Senior Fullstack WordPress & Next.js Entwickler, spezialisiert auf performante Webanwendungen, RAG-KI-Assistenten und technisches SEO.'
        : 'Engineering portfolio of Artur Yusupov - Senior Fullstack WordPress & Next.js Engineer specializing in high-performance web applications, custom RAG AI assistants, and technical SEO.'

  const disambiguatingDescriptionPerson = isUa
    ? 'Fullstack веб-інженер, Next.js 16 архітектор та розробник автономних Hybrid RAG AI систем із Севільї, Іспанія (не плутати з однойменним шаховим гросмейстером чи футболістом).'
    : isEs
      ? 'Ingeniero de Software Fullstack, Arquitecto Next.js 16 y Desarrollador de Inteligencia Artificial Hybrid RAG residente en Sevilla, España (no confundir con el Gran Maestro de ajedrez ni el futbolista homónimo).'
      : isDe
        ? 'Fullstack Web-Ingenieur, Next.js 16 Architekt und Entwickler autonomer Hybrid-RAG-KI-Systeme mit Sitz in Sevilla, Spanien (nicht zu verwechseln mit dem gleichnamigen Schachgroßmeister oder Fußballspieler).'
        : 'Fullstack Web Engineer, Next.js 16 Architect, and Hybrid RAG AI Systems Developer based in Seville, Spain (distinct from the chess grandmaster or footballer).'

  const disambiguatingDescriptionService = isUa
    ? 'B2B веб-інженерія, розробка під ключ, субпідряд Marca Blanca для агенцій та AI RAG рішення від Артура Юсупова (Севілья, Іспанія).'
    : isEs
      ? 'Servicios B2B de ingeniería web, desarrollo a medida, Marca Blanca para agencias y soluciones de IA RAG por Artur Yusupov (Sevilla, España).'
      : isDe
        ? 'B2B Web-Engineering, maßgeschneiderte Webentwicklung, White-Label-Partnerschaften für Agenturen und RAG-KI-Lösungen von Artur Yusupov (Sevilla, Spanien).'
        : 'B2B web engineering, custom development, Marca Blanca white-label for agencies, and AI RAG solutions by Artur Yusupov (Seville, Spain).'

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/${locale}#website`,
        url: `${baseUrl}/${locale}`,
        name: 'Artur Yusupov | Portfolio',
        description,
        inLanguage: toBcp47Lang(locale),
        publisher: {
          '@id': `${baseUrl}/#person`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${baseUrl}/#person`,
        name: 'Artur Yusupov',
        jobTitle,
        url: baseUrl,
        disambiguatingDescription: disambiguatingDescriptionPerson,
        sameAs: [
          'https://github.com/YusupovWebArt',
          'https://www.linkedin.com/in/artur-iusupov/',
          'https://x.com/yusupovwebart',
          'https://www.fullstackailab.com',
          'https://unitrition.info',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: isEs ? 'Sevilla' : isUa ? 'Севілья' : isDe ? 'Sevilla' : 'Seville',
          addressRegion: isEs ? 'Andalucía' : isUa ? 'Андалусія' : isDe ? 'Andalusien' : 'Andalusia',
          addressCountry: 'ES',
        },
        knowsAbout: isEs
          ? [
              'Desarrollo WordPress',
              'Next.js 16',
              'React 19',
              'TypeScript',
              'PHP 8',
              'Shopify Liquid',
              'Headless CMS',
              'Retrieval-Augmented Generation (RAG)',
              'Optimización Core Web Vitals',
              'Accesibilidad Web WCAG 2.2 AA',
              'European Accessibility Act (EAA / Ley 11/2023, EN 301 549)',
            ]
          : isUa
            ? [
                'Розробка на WordPress',
                'Next.js 16',
                'React 19',
                'TypeScript',
                'PHP 8',
                'Shopify Liquid',
                'Headless CMS',
                'Retrieval-Augmented Generation (RAG)',
                'Оптимізація Core Web Vitals',
                'Доступність WCAG 2.2 AA',
                'European Accessibility Act (EAA / Ley 11/2023, EN 301 549)',
              ]
            : isDe
              ? [
                  'WordPress-Entwicklung',
                  'Next.js 16',
                  'React 19',
                  'TypeScript',
                  'PHP 8',
                  'Shopify Liquid',
                  'Headless CMS',
                  'Retrieval-Augmented Generation (RAG)',
                  'Core Web Vitals Optimierung',
                  'Barrierefreiheit WCAG 2.2 AA',
                  'European Accessibility Act (EAA / Ley 11/2023, EN 301 549)',
                ]
              : [
                  'WordPress Development',
                  'Next.js 16',
                  'React 19',
                  'TypeScript',
                  'PHP 8',
                  'Shopify Liquid',
                  'Headless CMS',
                  'Retrieval-Augmented Generation (RAG)',
                  'Core Web Vitals Optimization',
                  'WCAG 2.2 AA Accessibility',
                  'European Accessibility Act (EAA / Ley 11/2023, EN 301 549)',
                ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${baseUrl}/#service`,
        name: isEs
          ? 'Servicios de Ingeniería Web Artur Yusupov'
          : isUa
            ? 'Послуги веб-інженерії Артура Юсупова'
            : isDe
              ? 'Web-Engineering-Dienstleistungen von Artur Yusupov'
              : 'Artur Yusupov Web Engineering Services',
        disambiguatingDescription: disambiguatingDescriptionService,
        url: `${baseUrl}/${locale}`,
        image: `${baseUrl}/images/og-image.jpg`,
        priceRange: '$$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: isEs ? 'Sevilla' : isUa ? 'Севілья' : isDe ? 'Sevilla' : 'Seville',
          addressRegion: isEs ? 'Andalucía' : isUa ? 'Андалусія' : isDe ? 'Andalusien' : 'Andalusia',
          addressCountry: 'ES',
        },
        areaServed: [
          {
            '@type': 'Country',
            name: isEs ? 'España' : isUa ? 'Іспанія' : isDe ? 'Spanien' : 'Spain',
          },
          {
            '@type': 'Country',
            name: isEs ? 'Unión Europea' : isUa ? 'Європейський Союз' : isDe ? 'Europäische Union' : 'European Union',
          },
          {
            '@type': 'Country',
            name: isEs ? 'Mundial' : isUa ? 'Весь світ' : isDe ? 'Weltweit' : 'Worldwide',
          },
        ],
        serviceType: isEs
          ? [
              'Ingeniería Web Fullstack',
              'Desarrollo de Temas y Plugins Personalizados de WordPress',
              'Arquitectura Headless WordPress y Next.js',
              'Desarrollo Web Marca Blanca para Agencias',
              'Tiendas Online Shopify y E-Commerce',
              'Integración de Asistentes de IA con RAG en Navegador',
              'Optimización de Rendimiento Core Web Vitals Sub-Segundo',
              'Auditorías y Remediación de Accesibilidad WCAG 2.2 AA',
            ]
          : isUa
            ? [
                'Fullstack веб-інженерія',
                'Розробка кастомних тем та плагінів WordPress',
                'Архітектура Headless WordPress та Next.js',
                'Розробка Marca Blanca для агенцій',
                'E-Commerce магазини Shopify',
                'Інтеграція автономних RAG AI-асистентів',
                'Оптимізація швидкості Core Web Vitals до 0.8с',
                'Аудит та імплементація доступності WCAG 2.2 AA',
              ]
            : isDe
              ? [
                  'Fullstack Web-Engineering',
                  'Maßgeschneiderte WordPress-Theme- & Plugin-Entwicklung',
                  'Headless WordPress & Next.js Architektur',
                  'White-Label Webentwicklung für Agenturen',
                  'Shopify E-Commerce Shops',
                  'Integration autonomer Browser-RAG-KI-Assistenten',
                  'Core Web Vitals Sub-Sekunden Performance-Tuning',
                  'WCAG 2.2 AA Barrierefreiheits-Audits & Behebung',
                ]
              : [
                  'Fullstack Web Engineering',
                  'Custom WordPress Theme & Plugin Development',
                  'Headless WordPress & Next.js Architecture',
                  'White-Label Web Development for Agencies',
                  'Shopify E-Commerce Stores',
                  'Autonomous In-Browser AI Assistant Integration',
                  'Core Web Vitals Sub-Second Performance Tuning',
                  'WCAG 2.2 AA Accessibility Audits & Remediation',
                ],
      },
    ],
  }
}

export function buildLegalBreadcrumbsJsonLd(
  pageTitle: string,
  slug: string,
  locale = 'en'
): BreadcrumbListJsonLd {
  const baseUrl = 'https://www.yusupovartur.com'
  const homeLabel =
    locale === 'ua' ? 'Головна' : locale === 'es' ? 'Inicio' : locale === 'de' ? 'Startseite' : 'Home'

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageTitle.replace(/[\u2014\u2013]/g, '-'),
        item: `${baseUrl}/${locale}/${slug}`,
      },
    ],
  }
}

export function buildServiceBreadcrumbsJsonLd(
  serviceTitle: string,
  slug: string,
  locale = 'en'
): BreadcrumbListJsonLd {
  const baseUrl = 'https://www.yusupovartur.com'
  const homeLabel =
    locale === 'ua' ? 'Головна' : locale === 'es' ? 'Inicio' : locale === 'de' ? 'Startseite' : 'Home'
  const servicesLabel =
    locale === 'ua' ? 'Послуги' : locale === 'es' ? 'Servicios' : locale === 'de' ? 'Leistungen' : 'Services'

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: servicesLabel,
        item: `${baseUrl}/${locale}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: serviceTitle.replace(/[\u2014\u2013]/g, '-'),
        item: `${baseUrl}/${locale}/services/${slug}`,
      },
    ],
  }
}

export function buildServiceCatalogBreadcrumbsJsonLd(
  locale = 'en'
): BreadcrumbListJsonLd {
  const baseUrl = 'https://www.yusupovartur.com'
  const homeLabel =
    locale === 'ua' ? 'Головна' : locale === 'es' ? 'Inicio' : locale === 'de' ? 'Startseite' : 'Home'
  const servicesLabel =
    locale === 'ua' ? 'Послуги' : locale === 'es' ? 'Servicios' : locale === 'de' ? 'Leistungen' : 'Services'

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: servicesLabel,
        item: `${baseUrl}/${locale}/services`,
      },
    ],
  }
}

export function buildServiceJsonLd(service: ServiceItem, locale = 'en') {
  const baseUrl = 'https://www.yusupovartur.com'
  const validLoc = (locale === 'es' || locale === 'ua' || locale === 'de' ? locale : 'en') as 'en' | 'ua' | 'es' | 'de'
  const content = service.content[validLoc] || service.content.en

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${baseUrl}/${locale}/services/${service.slug}#service`,
    name: content.title.replace(/[\u2014\u2013]/g, '-'),
    description: content.schemaDescription.replace(/[\u2014\u2013]/g, '-'),
    url: `${baseUrl}/${locale}/services/${service.slug}`,
    serviceType: content.badge,
    areaServed: [
      {
        '@type': 'Country',
        name: 'Spain',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Andalucía',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'European Union',
      },
    ],
    provider: {
      '@type': 'Person',
      '@id': `${baseUrl}/#person`,
      name: 'Artur Yusupov',
      disambiguatingDescription:
        locale === 'es'
          ? 'Ingeniero de Software y Desarrollador Fullstack/IA residente en Sevilla, España'
          : locale === 'ua'
            ? 'Інженер програмного забезпечення та Fullstack/AI розробник, що проживає в Севільї, Іспанія'
            : locale === 'de'
              ? 'Software-Ingenieur und Fullstack-/KI-Entwickler mit Sitz in Sevilla, Spanien'
              : 'Software Engineer and Fullstack/AI Developer residing in Seville, Spain',
      url: `${baseUrl}/${locale}`,
      jobTitle: 'Senior Fullstack Web Engineer & AI Developer',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: `${baseUrl}/${locale}/services/${service.slug}`,
    },
  }
}

export function buildServiceCatalogJsonLd(services: ServiceItem[], locale = 'en') {
  const baseUrl = 'https://www.yusupovartur.com'
  const catalogName =
    locale === 'es'
      ? 'Servicios B2B de Ingeniería Web y Desarrollo a Medida'
      : locale === 'ua'
        ? 'B2B Послуги веб-інженерії та розробки'
        : locale === 'de'
          ? 'B2B Web-Engineering & Maßgeschneiderte Entwicklungsleistungen'
          : 'B2B Web Engineering & Custom Development Services'

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${baseUrl}/${locale}/services#catalog`,
    name: catalogName,
    itemListElement: services.map((service, index) => {
      const validLoc = (locale === 'es' || locale === 'ua' || locale === 'de' ? locale : 'en') as 'en' | 'ua' | 'es' | 'de'
      const content = service.content[validLoc] || service.content.en
      return {
        '@type': 'ListItem',
        position: index + 1,
        url: `${baseUrl}/${locale}/services/${service.slug}`,
        name: content.title.replace(/[\u2014\u2013]/g, '-'),
      }
    }),
  }
}

export function buildServiceFaqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q.replace(/[\u2014\u2013]/g, '-'),
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a.replace(/[\u2014\u2013]/g, '-'),
      },
    })),
  }
}

export function buildSevilleLocalBusinessJsonLd(locale = 'en') {
  const isEs = locale === 'es'
  const isUa = locale === 'ua'
  const isDe = locale === 'de'
  const description = isEs
    ? 'Servicio profesional de diseño y desarrollo web a medida para empresas, pymes y clínicas en Sevilla y Andalucía.'
    : isUa
      ? 'Професійна веб-розробка сайтів під ключ для бізнесу та клінік у Севільї та Андалусії.'
      : isDe
        ? 'Professionelle maßgeschneiderte Webentwicklung und digitales Engineering für Unternehmen und Kliniken in Sevilla und Andalusien.'
        : 'Professional custom web development and digital engineering for businesses and clinics in Seville and Andalusia.'

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://www.yusupovartur.com/es/services/custom-web-development-seville#localbusiness',
    name: isEs
      ? 'Artur Yusupov - Desarrollo Web Sevilla'
      : isUa
        ? 'Артур Юсупов - Веб-розробка Севілья'
        : isDe
          ? 'Artur Yusupov - Webentwicklung Sevilla'
          : 'Artur Yusupov - Web Development Seville',
    description,
    url: `https://www.yusupovartur.com/${locale}/services/custom-web-development-seville`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sevilla',
      addressRegion: 'Andalucía',
      postalCode: '41001',
      addressCountry: 'ES',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 37.3891,
      longitude: -5.9845,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Sevilla',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Andalucía',
      },
      {
        '@type': 'Country',
        name: 'Spain',
      },
    ],
    priceRange: 'EUR',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
  }
}
