import { getServiceBySlug } from '../../data/services'
import type { ServiceItem } from '../../data/services/types'
import {
  getAllBlogSummaries,
  getBlogSummaryBySlug,
  getBlogSummaryCategoryLabel,
  getBlogSummaryDescription,
  getBlogSummaryReadTime,
  getBlogSummaryTitle,
  getBlogSummaryTldr,
  getPrebuiltKnowledgeData,
  type BlogPostSummary,
  type KnowledgeChunk,
} from './knowledge'
import { projectRegistry, type ProjectRegistryItem } from '../projectRegistry'
import { SITE_STATS } from './generated/site-stats.generated'
import { FAQ, getBotAnswer, matchesFaqKeyword } from '../../data/chatFaq'
import type { Project, TechnologyItem } from '../../components/projects/project-types'
import {
  tokenize,
  expandTokens,
  detectLanguage,
  foldForSearch,
  stripEmDashes,
} from './text'

export interface RetrievalOptions {
  topK?: number
  currentProjectSlug?: string
  minScore?: number
}

export interface RetrievalResult {
  chunk: KnowledgeChunk
  score: number
  matchReasons: string[]
}

export interface ChatHistoryEntry {
  role?: string
  from?: string
  content?: string
  text?: string
}

export interface LocalSynthesisOptions {
  projectSlug?: string
  projectTitle?: string
  locale?: 'en' | 'ua' | 'es' | 'de'
  history?: ChatHistoryEntry[]
  answeredQuestions?: string[]
}

export type QueryIntent =
  | 'service'
  | 'profile'
  | 'contact'
  | 'methodology'
  | 'project-aspect'
  | 'blog'
  | 'general'

/**
 * Calculates cosine similarity between two dense numeric vectors.
 */
export function calculateCosineSimilarity(vecA: number[], vecB: number[]): number {
  if (vecA.length === 0 || vecB.length === 0 || vecA.length !== vecB.length) return 0

  let dotProduct = 0
  let normA = 0
  let normB = 0

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i]
    normA += vecA[i] * vecA[i]
    normB += vecB[i] * vecB[i]
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB)
  if (denominator === 0) return 0

  return dotProduct / denominator
}

/**
 * Classifies high-level user intent to prevent project context hijacking.
 */
export function detectQueryIntent(query: string): QueryIntent {
  const lower = foldForSearch(query)

  if (
    /(blog|article|articles|writeup|read\s+about|статт|стат|блог|допис|дописи|articulo|articulos|artikel|blogartikel|fachartikel|beitrag|beitrage|beitraege)/i.test(
      lower,
    )
  ) {
    return 'blog'
  }

  if (
    /(service|services|pricing|price|rates|cost|hire|b2b|offer|послуг|цін|вартіст|цена|стоимост|servicios|servicio|precio|contratar|tarifas|leistungen|dienstleistung|dienstleistungen|preise|preis|kosten|honorar|beauftragen|angebot)/i.test(
      lower,
    )
  ) {
    return 'service'
  }

  if (
    /(who\s+is|who\s+are\s+you|about\s+artur|about\s+yourself|bio|developer|engineer|experience|years\s+of|location|spain|seville|хто|про\s+себе|досвід|опыт|quien|sobre\s+ti|experiencia|donde|wer\s+ist|wer\s+bist|ueber\s+dich|uber\s+dich|ueber\s+artur|uber\s+artur|entwickler|erfahrung|jahre|standort|spanien)/i.test(
      lower,
    )
  ) {
    return 'profile'
  }

  if (
    /(contact|email|phone|whatsapp|telegram|linkedin|reach|call|контакт|зв'язат|написат|contacto|escribir|kontakt|telefon|schreiben|erreich)/i.test(
      lower,
    )
  ) {
    return 'contact'
  }

  if (
    /(methodology|sdd|tdd|vitest|playwright|wcag|eaa|accessibility|devsecops|quality|ai-harness|методолог|тест|methodik|barrierefreiheit|qualitat|qualitaet)/i.test(
      lower,
    )
  ) {
    return 'methodology'
  }

  if (
    /(tech\s*stack|\bstack\b|technologies|features|architecture|challenges|solutions|case\s*study|стек|функці|архітектур|funciones|arquitectura|technologien|funktionen|funktion|architektur|herausforderung|losung|loesung|fallstudie)/i.test(
      lower,
    )
  ) {
    return 'project-aspect'
  }

  return 'general'
}

const FLAGSHIP_PERSONAL_SLUGS: ReadonlySet<string> = new Set([
  'yusupovartur-nextjs-portfolio',
  'unitrition',
  'laboralcv-espana',
  'fullstack-ai-lab',
  'webart-react-portfolio',
])

const BASIC_LEARNING_SLUGS: ReadonlySet<string> = new Set([
  'js-vanilla-simple-todolist',
  'react-simple-todo-list',
  'react-simple-calculator',
  'react-simple-cost-accounting',
  'simple-javascript-calculator',
  'simple-javascript-date-time',
  'simple-javascript-list-users',
  'simple-javascript-quiz',
  'simple-vanilla-calculator',
])

const PROJECT_BY_SLUG: ReadonlyMap<string, ProjectRegistryItem> = new Map(
  projectRegistry.map((entry) => [entry.slug.toLowerCase(), entry]),
)

interface ProjectMatchEntry {
  entry: ProjectRegistryItem
  slugLower: string
  slugCompact: string
  titleFolded: string
  slugParts: string[]
}

let cachedProjectMatchIndex: ProjectMatchEntry[] | null = null
let cachedFaqFoldedQuestions: ReadonlySet<string> | null = null

const QUERY_CACHE_LIMIT = 32
const resolveProjectCache = new Map<string, ProjectRegistryItem | undefined>()
const resolveBlogCache = new Map<string, BlogPostSummary | undefined>()

function getProjectMatchIndex(): ProjectMatchEntry[] {
  if (!cachedProjectMatchIndex) {
    cachedProjectMatchIndex = projectRegistry.map((entry) => {
      const slugLower = entry.slug.toLowerCase()
      const slugCompact = slugLower.replace(/[^a-z0-9]/g, '')
      const slugParts = slugLower
        .split('-')
        .filter((part) => part.length >= 5 && !GENERIC_QUERY_WORDS.has(part))
      return {
        entry,
        slugLower,
        slugCompact,
        titleFolded: foldForSearch(entry.project.title),
        slugParts,
      }
    })
  }
  return cachedProjectMatchIndex
}

function getFaqFoldedQuestions(): ReadonlySet<string> {
  if (!cachedFaqFoldedQuestions) {
    const folded = new Set<string>()
    for (const item of FAQ) {
      folded.add(foldForSearch(item.question))
      folded.add(foldForSearch(item.questionUa))
      folded.add(foldForSearch(item.questionEs))
      if (item.questionDe) folded.add(foldForSearch(item.questionDe))
    }
    cachedFaqFoldedQuestions = folded
  }
  return cachedFaqFoldedQuestions
}

function setBoundedCache<T>(cache: Map<string, T>, key: string, value: T): void {
  if (cache.size >= QUERY_CACHE_LIMIT) {
    const oldestKey = cache.keys().next().value
    if (oldestKey !== undefined) {
      cache.delete(oldestKey)
    }
  }
  cache.set(key, value)
}

/**
 * Resets runtime query caches (useful during test teardown).
 */
export function resetBM25Index(): void {
  resolveProjectCache.clear()
  resolveBlogCache.clear()
}

/**
 * Legitimate BM25 information retrieval pipeline backed by a build-time
 * precomputed inverted index for sub-millisecond edge execution:
 * - Precomputed Robertson-Sparck Jones IDF
 * - Document length normalization (k1=1.2, b=0.75)
 * - Multilingual query expansion across EN/UA/ES/DE
 * - Hybrid TF-IDF cosine vector similarity across query subspace
 * - Intent-gated active project context boosting
 */
export function retrieveKnowledge(
  query: string,
  options: RetrievalOptions = {},
): RetrievalResult[] {
  const trimmed = query ? query.trim() : ''
  if (!trimmed) {
    return []
  }

  const { topK = 4, currentProjectSlug, minScore = 0.1 } = options
  const prebuilt = getPrebuiltKnowledgeData()
  const { chunks, chunkSearchMeta, bm25 } = prebuilt
  const totalDocs = bm25.totalDocs
  const intent = detectQueryIntent(trimmed)

  // 1. Multilingual tokenization and synonym expansion
  const baseTokens = tokenize(trimmed)
  if (baseTokens.length === 0) {
    return []
  }
  const baseTokenSet = new Set(baseTokens)
  const queryTokens = expandTokens(baseTokens)
  const lowerQuery = foldForSearch(trimmed)
  const currentProjectSlugLower = currentProjectSlug ? currentProjectSlug.toLowerCase() : ''

  // BM25 parameters
  const k1 = 1.2
  const b = 0.75
  const avgDocLength = bm25.avgDocLength
  const docLengths = bm25.docLengths
  const defaultMissingIdf = Math.log((totalDocs - 1 + 0.5) / 1.5 + 1)

  // 2. Inverted-index BM25 + TF-IDF Cosine accumulation (O(matched postings))
  const bm25Scores = new Float64Array(totalDocs)
  const cosineDot = new Float64Array(totalDocs)
  const docNormSq = new Float64Array(totalDocs)
  const matchedReasons = new Map<number, string[]>()

  let queryNormSq = 0

  for (const token of queryTokens) {
    const posting = bm25.postings[token]
    const df = posting ? posting.length >> 1 : 1
    const idf = posting
      ? Math.log((totalDocs - df + 0.5) / (df + 0.5) + 1)
      : defaultMissingIdf
    const tokenWeight = baseTokenSet.has(token) ? 1.0 : 0.4
    const qWeight = tokenWeight * idf
    queryNormSq += qWeight * qWeight

    if (!posting) continue

    for (let p = 0; p < posting.length; p += 2) {
      const docIdx = posting[p]
      const tf = posting[p + 1]
      const lengthNorm = 1 - b + b * (docLengths[docIdx] / avgDocLength)
      bm25Scores[docIdx] += tokenWeight * idf * ((tf * (k1 + 1)) / (tf + k1 * lengthNorm))

      const dWeight = (1 + Math.log(tf)) * idf
      cosineDot[docIdx] += qWeight * dWeight
      docNormSq[docIdx] += dWeight * dWeight

      let reasons = matchedReasons.get(docIdx)
      if (!reasons) {
        reasons = []
        matchedReasons.set(docIdx, reasons)
      }
      reasons.push(`bm25-match:${token}`)
    }
  }

  const queryNorm = Math.sqrt(queryNormSq)

  // Check if query explicitly mentions the current project or other project titles
  const isQuerySpecificallyAboutCurrentProject =
    Boolean(currentProjectSlugLower) &&
    (lowerQuery.includes(currentProjectSlugLower) || intent === 'project-aspect')

  // Check if query is an intent that should NOT be hijacked by active project
  const isGeneralIntentQuery =
    intent === 'service' ||
    intent === 'profile' ||
    intent === 'contact' ||
    intent === 'methodology' ||
    intent === 'blog'

  const isBasicLearningQuery =
    /(todo|to-do|calculator|quiz|cost accounting|date|list users)/i.test(lowerQuery)

  const queryPrefix11 = lowerQuery.length >= 10 ? lowerQuery.slice(0, 11) : ''
  const lowerTitles = chunkSearchMeta.lowerTitles
  const lowerSlugs = chunkSearchMeta.lowerSlugs
  const lowerTechnologies = chunkSearchMeta.lowerTechnologies

  const results: RetrievalResult[] = []

  for (let docIdx = 0; docIdx < totalDocs; docIdx++) {
    const chunk = chunks[docIdx]
    let score = bm25Scores[docIdx]
    let matchReasons = matchedReasons.get(docIdx)

    // 2b. Hybrid TF-IDF Cosine Vector Similarity across query subspace
    if (score > 0 && queryNorm > 0 && docNormSq[docIdx] > 0) {
      const cosineScore = cosineDot[docIdx] / (queryNorm * Math.sqrt(docNormSq[docIdx]))
      if (cosineScore > 0) {
        score += cosineScore * 1.5
        if (!matchReasons) matchReasons = []
        matchReasons.push('cosine-similarity')
      }
    }

    // 3. Intent-Gated Active Project Boost (resolves Finding C)
    const chunkSlugLower = lowerSlugs[docIdx]
    if (currentProjectSlugLower && chunkSlugLower === currentProjectSlugLower) {
      if (!isGeneralIntentQuery || isQuerySpecificallyAboutCurrentProject) {
        const boost = isQuerySpecificallyAboutCurrentProject ? 6.0 : 3.0
        score += boost
        if (!matchReasons) matchReasons = []
        matchReasons.push('active-project-context')
      }
    }

    // 4. Exact Title Match & Title Token Overlap (pre-folded titles)
    const lowerTitle = lowerTitles[docIdx]
    if (lowerTitle.includes(lowerQuery)) {
      score += 3.5
      if (!matchReasons) matchReasons = []
      matchReasons.push('title-match')
    } else {
      if (queryPrefix11 && lowerTitle.includes(queryPrefix11)) {
        score += 4.5
        if (!matchReasons) matchReasons = []
        matchReasons.push('title-prefix-match')
      }
      let titleTokenHits = 0
      for (const bt of baseTokens) {
        if (bt.length >= 2 && lowerTitle.includes(bt)) {
          titleTokenHits++
        }
      }
      if (titleTokenHits >= 2) {
        score += titleTokenHits * 0.85
        if (!matchReasons) matchReasons = []
        matchReasons.push('title-token-overlap')
      }
    }

    // 5. Technology Match (pre-folded technologies, capped bonus)
    const chunkLowerTechs = lowerTechnologies[docIdx]
    if (chunkLowerTechs && chunkLowerTechs.length > 0) {
      let matchedTechCount = 0
      for (let tIdx = 0; tIdx < chunkLowerTechs.length; tIdx++) {
        const lowerTech = chunkLowerTechs[tIdx]
        if (lowerTech.length >= 2 && lowerQuery.includes(lowerTech)) {
          matchedTechCount++
          if (matchedTechCount <= 2) {
            score += 1.5
            if (!matchReasons) matchReasons = []
            matchReasons.push(`tech-match:${chunk.technologies![tIdx]}`)
          }
        }
      }
    }

    // 6-9. Explicit Intent Matches
    if (chunk.type === 'profile' && intent === 'profile') {
      score += 6.0
      if (!matchReasons) matchReasons = []
      matchReasons.push('profile-intent')
    } else if (chunk.type === 'service' && intent === 'service') {
      score += 6.0
      if (!matchReasons) matchReasons = []
      matchReasons.push('service-intent')
    } else if (chunk.type === 'methodology' && intent === 'methodology') {
      score += 6.0
      if (!matchReasons) matchReasons = []
      matchReasons.push('methodology-intent')
    } else if (chunk.type === 'blog' && intent === 'blog') {
      score += 6.0
      if (!matchReasons) matchReasons = []
      matchReasons.push('blog-intent')
    }

    // 10. Flagship Personal Products Authority Boost & Basic Learning Exercise Damping
    if (score > 0 && chunk.type === 'project' && chunk.slug) {
      if (FLAGSHIP_PERSONAL_SLUGS.has(chunk.slug)) {
        score += 1.8
        if (!matchReasons) matchReasons = []
        matchReasons.push('flagship-personal-boost')
      } else if (BASIC_LEARNING_SLUGS.has(chunk.slug) && !isBasicLearningQuery) {
        score *= 0.35
      }
    }

    if (score >= minScore) {
      results.push({
        chunk,
        score: Math.round(score * 100) / 100,
        matchReasons: matchReasons || [],
      })
    }
  }

  // Sort descending by relevance score
  results.sort((a, b) => b.score - a.score)

  // Deduplicate faceted chunks if parent is already included
  const finalResults: RetrievalResult[] = []
  const seenSlugsOrIds = new Set<string>()

  for (const item of results) {
    const key = item.chunk.parentId || item.chunk.id
    if (!seenSlugsOrIds.has(key) || finalResults.length < 2) {
      finalResults.push(item)
      seenSlugsOrIds.add(key)
    }
    if (finalResults.length >= topK) break
  }

  return finalResults
}

/**
 * Formats retrieved knowledge chunks into clean, injection-safe markdown
 * for LLM system prompts with strict token budgets and zero em dashes.
 */
export function formatContextForLLM(
  results: RetrievalResult[],
  maxChars = 3500,
  locale?: 'en' | 'ua' | 'es' | 'de',
): string {
  if (results.length === 0) return ''

  const lines: string[] = ['### Relevant Knowledge Base Chunks:']
  let currentLength = lines[0].length

  for (const item of results) {
    const facetInfo = item.chunk.facet ? ` · ${item.chunk.facet.toUpperCase()}` : ''
    const chunkBlock = `
#### [${item.chunk.type.toUpperCase()}${facetInfo}] ${item.chunk.title} (Relevance Score: ${item.score})
${(locale === 'de' && item.chunk.contentDe) || (locale === 'es' && item.chunk.contentEs) || (locale === 'ua' && item.chunk.contentUa) || item.chunk.content}
`
    if (currentLength + chunkBlock.length > maxChars) {
      break
    }
    lines.push(chunkBlock)
    currentLength += chunkBlock.length
  }

  return stripEmDashes(lines.join('\n'))
}

function formatTechItems(items?: TechnologyItem[]): string {
  if (!items || items.length === 0) return ''
  return items.map((t) => (typeof t === 'string' ? t : t.full || t.short)).join(', ')
}

function formatProjectStack(project: Project, lang: 'en' | 'ua' | 'es' | 'de'): string {
  if (Array.isArray(project.technologies)) {
    const list = formatTechItems(project.technologies)
    if (lang === 'de') return `Technologie-Stack von ${project.title}: ${list}`
    if (lang === 'es') return `Stack tecnológico de ${project.title}: ${list}`
    if (lang === 'ua') return `Технологічний стек проєкту ${project.title}: ${list}`
    return `Technology stack used in ${project.title}: ${list}`
  }

  const t = project.technologies
  const sections: string[] = []

  const addSection = (label: string, items?: TechnologyItem[]) => {
    const formatted = formatTechItems(items)
    if (formatted) sections.push(`- ${label}: ${formatted}`)
  }

  addSection('Frontend', t.frontend)
  addSection('Backend', t.backend)
  addSection('CMS', t.contentManagement)
  addSection('API & Integrations', t.api)
  addSection('DevOps & Security', t.devopsSecurity)
  addSection('Optimization', t.technicalOptimization)
  addSection('SEO', t.seo)
  addSection('Analytics', t.analytics)
  addSection('AI Tools', t.aiTools)

  const header =
    lang === 'de'
      ? `Verwendeter Technologie-Stack in ${project.title}:`
      : lang === 'es'
        ? `Stack tecnológico utilizado en ${project.title}:`
        : lang === 'ua'
          ? `Технологічний стек проєкту ${project.title}:`
          : `Technology stack used in ${project.title}:`

  return `${header}\n${sections.join('\n')}`
}

function formatProjectFeatures(project: Project, lang: 'en' | 'ua' | 'es' | 'de'): string {
  const lines: string[] = []
  if (Array.isArray(project.features)) {
    for (const f of project.features.slice(0, 6)) {
      if (typeof f === 'string') {
        lines.push(`- ${f}`)
      } else if (f && typeof f === 'object' && 'title' in f) {
        const feat = f as {
          title: string
          titleUa?: string
          titleEs?: string
          titleDe?: string
          description: string
          descriptionUa?: string
          descriptionEs?: string
          descriptionDe?: string
        }
        const fTitle =
          lang === 'de' && feat.titleDe
            ? feat.titleDe
            : lang === 'es' && feat.titleEs
              ? feat.titleEs
              : lang === 'ua' && feat.titleUa
                ? feat.titleUa
                : feat.title
        const fDesc =
          lang === 'de' && feat.descriptionDe
            ? feat.descriptionDe
            : lang === 'es' && feat.descriptionEs
              ? feat.descriptionEs
              : lang === 'ua' && feat.descriptionUa
                ? feat.descriptionUa
                : feat.description
        lines.push(`- ${fTitle}: ${fDesc}`)
      }
    }
  }

  const header =
    lang === 'de'
      ? `Hauptfunktionen von ${project.title}:`
      : lang === 'es'
        ? `Funciones principales de ${project.title}:`
        : lang === 'ua'
          ? `Основні функції проєкту ${project.title}:`
          : `Key features of ${project.title}:`

  if (lines.length === 0) {
    const desc =
      lang === 'de' && project.descriptionDe
        ? project.descriptionDe
        : lang === 'es' && project.descriptionEs
          ? project.descriptionEs
          : lang === 'ua' && project.descriptionUa
            ? project.descriptionUa
            : project.description
    return `${header}\n${desc}`
  }

  return `${header}\n${lines.join('\n')}`
}

function formatProjectArchitecture(project: Project, lang: 'en' | 'ua' | 'es' | 'de'): string {
  const parts: string[] = []
  const header =
    lang === 'de'
      ? `Architektur & Engineering von ${project.title}:`
      : lang === 'es'
        ? `Arquitectura e ingeniería de ${project.title}:`
        : lang === 'ua'
          ? `Архітектура та інженерія проєкту ${project.title}:`
          : `Architecture and engineering of ${project.title}:`

  parts.push(header)

  if (project.architecture) {
    const archDesc =
      lang === 'de' && project.architecture.descriptionDe
        ? project.architecture.descriptionDe
        : lang === 'es' && project.architecture.descriptionEs
          ? project.architecture.descriptionEs
          : lang === 'ua' && project.architecture.descriptionUa
            ? project.architecture.descriptionUa
            : project.architecture.description
    if (archDesc) {
      parts.push(archDesc)
    }
    if (project.architecture.rows && project.architecture.rows.length > 0) {
      const flows = project.architecture.rows.map(
        (r) => `- ${r.rowLabel}: ${r.steps.map((s) => s.label).join(' -> ')}`,
      )
      parts.push(flows.join('\n'))
    }
  }

  const localizedChallenges =
    lang === 'de' && project.challengesDe?.length
      ? project.challengesDe
      : lang === 'es' && project.challengesEs?.length
        ? project.challengesEs
        : lang === 'ua' && project.challengesUa?.length
          ? project.challengesUa
          : project.challenges

  if (localizedChallenges && localizedChallenges.length > 0) {
    const chLabel =
      lang === 'de'
        ? 'Zentrale Herausforderungen:'
        : lang === 'es'
          ? 'Desafíos clave:'
          : lang === 'ua'
            ? 'Ключові виклики:'
            : 'Key challenges:'
    parts.push(
      `${chLabel}\n${localizedChallenges
        .slice(0, 3)
        .map((c) => `- ${c}`)
        .join('\n')}`,
    )
  }

  const localizedSolutions =
    lang === 'de' && project.solutionsDe?.length
      ? project.solutionsDe
      : lang === 'es' && project.solutionsEs?.length
        ? project.solutionsEs
        : lang === 'ua' && project.solutionsUa?.length
          ? project.solutionsUa
          : project.solutions

  if (localizedSolutions && localizedSolutions.length > 0) {
    const solLabel =
      lang === 'de'
        ? 'Umgesetzte Lösungen:'
        : lang === 'es'
          ? 'Soluciones implementadas:'
          : lang === 'ua'
            ? 'Реалізовані рішення:'
            : 'Solutions implemented:'
    parts.push(
      `${solLabel}\n${localizedSolutions
        .slice(0, 3)
        .map((s) => `- ${s}`)
        .join('\n')}`,
    )
  }

  return parts.join('\n\n')
}

function formatProjectOverview(project: Project, lang: 'en' | 'ua' | 'es' | 'de'): string {
  const desc =
    lang === 'de' && (project.fullDescriptionDe || project.descriptionDe)
      ? project.fullDescriptionDe || project.descriptionDe
      : lang === 'es' && (project.fullDescriptionEs || project.descriptionEs)
        ? project.fullDescriptionEs || project.descriptionEs
        : lang === 'ua' && (project.fullDescriptionUa || project.descriptionUa)
          ? project.fullDescriptionUa || project.descriptionUa
          : project.fullDescription || project.description

  const parts: string[] = [`${project.title} - ${desc}`]

  if (project.detailMetrics && project.detailMetrics.length > 0) {
    const metricsStr = project.detailMetrics.map((m) => `${m.label}: ${m.value}`).join(' | ')
    const mLabel =
      lang === 'de'
        ? 'Kennzahlen'
        : lang === 'es'
          ? 'Métricas'
          : lang === 'ua'
            ? 'Метрики'
            : 'Metrics'
    parts.push(`${mLabel}: ${metricsStr}`)
  }

  if (project.liveUrl && project.liveUrl !== '#') {
    parts.push(`Live URL: ${project.liveUrl}`)
  }

  return parts.join('\n\n')
}

const GENERIC_QUERY_WORDS: ReadonlySet<string> = new Set([
  'project',
  'projects',
  'portfolio',
  'website',
  'websites',
  'simple',
  'react',
  'nextjs',
  'wordpress',
  'shopify',
  'javascript',
  'vanilla',
  'custom',
  'design',
  'online',
  'service',
  'services',
  'system',
  'solution',
  'solutions',
  'cloud',
  'security',
  'migration',
  'ecommerce',
  'retail',
  'architecture',
  'feature',
  'features',
  'stack',
  'technology',
  'technologies',
  'experience',
  'contact',
  'about',
  'artur',
  'yusupov',
  'built',
  'using',
  'which',
  'where',
  'there',
  'what',
  'have',
  'your',
  'work',
  'best',
  'tell',
])

/**
 * Optimal string alignment (Damerau-Levenshtein) distance supporting
 * insertions, deletions, substitutions, and adjacent character transpositions.
 */
const DL_SCRATCH_MAX = 64
const dlBuf0 = new Int32Array(DL_SCRATCH_MAX)
const dlBuf1 = new Int32Array(DL_SCRATCH_MAX)
const dlBuf2 = new Int32Array(DL_SCRATCH_MAX)

export function damerauLevenshteinDistance(a: string, b: string): number {
  const lenA = a.length
  const lenB = b.length
  if (lenA === 0) return lenB
  if (lenB === 0) return lenA

  let prevPrev = lenB < DL_SCRATCH_MAX ? dlBuf0 : new Int32Array(lenB + 1)
  let prev = lenB < DL_SCRATCH_MAX ? dlBuf1 : new Int32Array(lenB + 1)
  let curr = lenB < DL_SCRATCH_MAX ? dlBuf2 : new Int32Array(lenB + 1)

  for (let j = 0; j <= lenB; j++) prev[j] = j

  for (let i = 1; i <= lenA; i++) {
    curr[0] = i
    const charA = a.charCodeAt(i - 1)
    const prevCharA = i > 1 ? a.charCodeAt(i - 2) : -1

    for (let j = 1; j <= lenB; j++) {
      const charB = b.charCodeAt(j - 1)
      const cost = charA === charB ? 0 : 1
      let best = prev[j] + 1
      const ins = curr[j - 1] + 1
      if (ins < best) best = ins
      const sub = prev[j - 1] + cost
      if (sub < best) best = sub

      if (i > 1 && j > 1 && charA === b.charCodeAt(j - 2) && prevCharA === charB) {
        const trans = prevPrev[j - 2] + 1
        if (trans < best) best = trans
      }
      curr[j] = best
    }

    const tmp = prevPrev
    prevPrev = prev
    prev = curr
    curr = tmp
  }

  return prev[lenB]
}

/**
 * Resolves a project from query text using exact title/slug matching,
 * compact hyphenless matching (e.g. "itmagic"), and typo-tolerant fuzzy matching (e.g. "untirition").
 */
export function resolveProjectFromQuery(
  query: string,
): { slug: string; project: Project } | undefined {
  const trimmed = query ? query.trim() : ''
  if (!trimmed) return undefined

  if (resolveProjectCache.has(trimmed)) {
    return resolveProjectCache.get(trimmed)
  }

  const lower = foldForSearch(trimmed)
  const matchIndex = getProjectMatchIndex()

  // 1. Exact title or slug substring match (pre-folded titles)
  for (let i = 0; i < matchIndex.length; i++) {
    const item = matchIndex[i]
    if (lower.includes(item.titleFolded) || (item.slugLower.length > 3 && lower.includes(item.slugLower))) {
      setBoundedCache(resolveProjectCache, trimmed, item.entry)
      return item.entry
    }
  }

  // 2. Compact alphanumeric match for multi-word slugs (e.g. "itmagic" -> "it-magic")
  const tokens = lower
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 5 && !GENERIC_QUERY_WORDS.has(t))

  if (tokens.length === 0) {
    setBoundedCache(resolveProjectCache, trimmed, undefined)
    return undefined
  }

  for (const token of tokens) {
    for (let i = 0; i < matchIndex.length; i++) {
      const item = matchIndex[i]
      if (
        item.slugCompact.length >= 6 &&
        (token === item.slugCompact || (token.length >= 7 && item.slugCompact.startsWith(token)))
      ) {
        setBoundedCache(resolveProjectCache, trimmed, item.entry)
        return item.entry
      }
    }
  }

  // 3. Typo-tolerant Damerau-Levenshtein matching against distinct project slugs/tokens
  let bestEntry: { slug: string; project: Project } | undefined
  let bestDist = Infinity

  for (const token of tokens) {
    const tokenLen = token.length
    for (let i = 0; i < matchIndex.length; i++) {
      const item = matchIndex[i]
      if (Math.abs(tokenLen - item.slugCompact.length) <= 2) {
        const maxAllowed = item.slugCompact.length >= 7 ? 2 : 1
        const dist = damerauLevenshteinDistance(token, item.slugCompact)
        if (dist <= maxAllowed && dist < bestDist) {
          bestDist = dist
          bestEntry = item.entry
        }
      }

      for (let p = 0; p < item.slugParts.length; p++) {
        const candidate = item.slugParts[p]
        if (Math.abs(tokenLen - candidate.length) > 2) continue
        const maxAllowed = candidate.length >= 7 ? 2 : 1
        const dist = damerauLevenshteinDistance(token, candidate)
        if (dist <= maxAllowed && dist < bestDist) {
          bestDist = dist
          bestEntry = item.entry
        }
      }
    }
  }

  setBoundedCache(resolveProjectCache, trimmed, bestEntry)
  return bestEntry
}

/**
 * Infers the active project from conversation history when a follow-up question
 * (e.g. "What tech stack was used there?") omits the project name.
 */
export function inferProjectFromHistory(
  history?: ChatHistoryEntry[],
  currentProjectSlug?: string,
): { slug: string; project: Project } | undefined {
  if (currentProjectSlug) {
    const found = PROJECT_BY_SLUG.get(currentProjectSlug.toLowerCase())
    if (found) return found
  }

  if (!history || history.length === 0) return undefined

  for (let i = history.length - 1; i >= 0; i--) {
    const msg = history[i]
    const content = msg?.content || msg?.text || ''
    if (!content) continue
    // Only inspect user messages or short contextual messages to avoid matching generic welcome text
    if (msg.role === 'assistant' || msg.from === 'bot') {
      if (
        content.includes('70 portfolio case studies') ||
        content.includes('71 portfolio case studies') ||
        content.includes('70+ web projects')
      ) {
        continue
      }
    }
    const resolved = resolveProjectFromQuery(content)
    if (resolved) return resolved
  }

  return undefined
}

export function isHireOrContactQuery(query: string): boolean {
  const lower = foldForSearch(query || '')
  return /(hire|rates|pricing|price|cost|contact|reach|email|telegram|whatsapp|freelance|contract|available|availability|resume|\bcv\b|найняти|послуги|ціни|вартість|контакт|зв'яз|резюме|contratar|servicios|precio|tarifa|contacto|disponib|curriculum|beauftragen|einstellen|dienstleistung|leistungen|preise|preis|kosten|honorar|kontakt|lebenslauf|verfugbar|verfuegbar|stundensatz)/i.test(
    lower,
  )
}

export function isStackComparisonQuery(query: string): boolean {
  const lower = foldForSearch(query || '')
  return /(vs|versus|compare|comparison|which stack|what tech to choose|what tech is better|which tech|better|wordpress.*next|next.*wordpress|react.*next|shopify.*wordpress|порівня|порівняти|що краще|вибрати стек|разница|что лучше|сравнить|сравнение|comparar|comparativa|que elegir|diferencia entre|vergleichen|vergleich|welcher\s+stack|welche\s+technolog.*\b(besser|wahlen|waehlen|entscheiden)\b|unterschied|gegenuber|gegenueber)/i.test(
    lower,
  )
}

export function isEstimateOrCalculatorQuery(query: string): boolean {
  const lower = foldForSearch(query || '')
  return /(estimate|estimator|timeline|calculator|how long|timeframe|scope|phases|duration|термін|оцінка|термінів|калькулятор|тривалість|скільки часу|этапы|сроки|калькулятор|сколько времени|tiempo|plazos|calculadora|cuanto tiempo|duracion|fases|schatzung|schaetzung|kostenvoranschlag|zeitplan|zeitrahmen|rechner|wie\s+lange|dauer|wochen|phasen|aufwand)/i.test(
    lower,
  )
}

export function isBestProjectsQuery(query: string): boolean {
  const lower = foldForSearch(query || '')
  const hasBest = /(best|top|featured|dest|bedt|highlight|showcase|flagship|кращ|кращі|кращих|найкращ|лучш|лучшие|лучших|топ|mejores|destacados|beste|besten|wichtigste|wichtigsten|ausgewahlte|ausgewaehlte|vorzeige)/i.test(
    lower,
  )
  const hasProjectsWord = /(project|work|portfolio|case|example|sample|проєкт|проект|робіт|работ|портфоліо|портфолио|кейси|кейсы|proyecto|trabajo|projekt|projekte|arbeit|arbeiten|fallstudie)/i.test(
    lower,
  )
  return hasBest && (hasProjectsWord || lower.length < 16)
}

export function isPersonalProjectsQuery(query: string): boolean {
  const lower = foldForSearch(query || '')
  return /(personal|own|pet project|flagship product|авторськ|власн|личн|собственн|propios|personal|eigen|eigene|eigenes|personlich|persoenlich|flaggschiff)/i.test(
    lower,
  ) && /(project|app|platform|portfolio|product|work|проєкт|проект|додат|продукт|платформ|робот|proyecto|aplicacion|producto|projekt|projekte|anwendung|plattform|produkt|produkte|arbeit)/i.test(
    lower,
  )
}

export function isTechSpecializationQuery(query: string): boolean {
  const lower = foldForSearch(query || '')
  if (!lower || isStackComparisonQuery(query) || isEstimateOrCalculatorQuery(query)) {
    return false
  }
  if (resolveProjectFromQuery(query)) {
    return false
  }
  if (
    /(\bthis\b|\bthat\b|\bthere\b|used in|used there|built with|цьому|тому|там|в ньому|використовувався|використано|este proyecto|ese proyecto|usado|usó|diesem projekt|jenem projekt|dort|verwendet wurde|gebaut mit)/i.test(
      lower,
    )
  ) {
    return false
  }
  return /(what technologies|which technologies|technologies do you|specialize in|your tech stack|your stack|what stack do you|what skills|your skills|what tools do you|на яких технологіях|яких технологіях|який.*стек|які технології|какие технологии|какой.*стек|спеціалізуєт|специализируе|навыки|навички|en que tecnologias|que tecnologias|te especializas|tu stack|cual es tu stack|tus habilidades|auf welche technologien|welche technologien.*spezialisiert|spezialisiert bist|dein tech-stack|dein stack|deine fahigkeiten|deine faehigkeiten)/i.test(
    lower,
  )
}

export function isAiWorkflowOrSddQuery(query: string): boolean {
  const lower = foldForSearch(query || '')
  if (!lower || isStackComparisonQuery(query) || isEstimateOrCalculatorQuery(query)) {
    return false
  }
  if (resolveProjectFromQuery(query)) {
    return false
  }
  return /(ai tools|ai-інструменти|інструменти ші|инструменты ии|herramientas de ia|ki-tools|spec-driven|\bsdd\b|test-driven|\btdd\b|\bears\b|\bmcp\b|model context protocol|ai-harness|ai harness|claude code|antigravity|how do you use ai|ai & rag|ai та rag|ia y rag|ki & rag|ki und rag|vibe coding|red-green-refactor)/i.test(
    lower,
  )
}

export function isBlogArticlesQuery(query: string): boolean {
  const lower = foldForSearch(query || '')
  return /(blog|article|articles|writeup|read\s+about|статт|стат|блог|допис|дописи|articulo|articulos|artikel|blogartikel|fachartikel|beitrag|beitrage|beitraege)/i.test(
    lower,
  )
}

/**
 * Resolves the appropriate response language by analyzing query characters first
 * (Cyrillic -> 'ua', German umlauts/eszett/markers -> 'de', Spanish markers -> 'es', neutral / English -> preferredLocale or 'en').
 */
export function resolveResponseLanguage(
  query: string,
  preferredLocale?: 'en' | 'ua' | 'es' | 'de',
): 'en' | 'ua' | 'es' | 'de' {
  const trimmed = query ? query.trim() : ''
  if (!trimmed) return preferredLocale || 'en'

  // Cyrillic characters (Russian or Ukrainian queries) -> 'ua'
  if (/[а-яіїєґё]/i.test(trimmed)) {
    return 'ua'
  }

  // German umlauts/eszett (checking 'ü' excluding Spanish 'güe'/'güi') or explicit German query keywords
  if (
    /[äöß]/i.test(trimmed) ||
    /(?:^|[^g])ü|gü(?![ei])/i.test(trimmed) ||
    /\b(wie|wer|wo|warum|welche|welcher|welches|welchen|welchem|kannst|koennen|können|moechte|möchte|moechten|möchten|ueber|über|fuer|für|und|oder|dein|deine|deinen|deiner|deines|mein|meine|meinen|meiner|mich|mir|dir|dich|ihre|ihren|hallo|guten|bitte|danke|nicht|kein|keine|keinen|auch|noch|sehr|mehr|bist|hast|gibt|wird|projekte|projekt|leistungen|dienstleistungen|preise|kosten|erfahrung|entwickler|entwicklerin|architektur|standort|lebenslauf|vergleich|vergleichen|schaetzung|schätzung|dauer|wochen|rechner|beauftragen|einstellen|artikel|blogartikel|fachartikel|barrierefreiheit|verfuegbar|verfügbar|erzaehl|erzähl|zeig|zeige|deutsch|eigene|eigenen|persoenlich|persönlich)\b/i.test(
      trimmed,
    )
  ) {
    return 'de'
  }

  // Spanish diacritics or explicit Spanish query keywords
  if (
    /[¿¡áéíóúüñ]/i.test(trimmed) ||
    /\b(que|como|para|por|con|sobre|servicios|hola|quien|cuales|cuanto|experiencia|proyectos|desarrollo|buenas)\b/i.test(
      trimmed,
    )
  ) {
    return 'es'
  }

  // Explicit English query markers
  if (
    /\b(what|how|why|who|where|which|when|can you|tell me|show me|do you|experience|stack|skills|projects|pricing|rates|portfolio|hello|hi|build|develop)\b/i.test(
      trimmed,
    )
  ) {
    return 'en'
  }

  return preferredLocale || detectLanguage(trimmed)
}

/**
 * Resolves a blog post from query text or options context.
 */
export function resolveBlogFromQueryOrContext(
  query: string,
  options: LocalSynthesisOptions = {},
): BlogPostSummary | undefined {
  const trimmed = query ? query.trim() : ''
  const cacheKey = `${trimmed}|${options.projectSlug || ''}|${options.projectTitle || ''}|${options.locale || ''}`
  if (resolveBlogCache.has(cacheKey)) {
    return resolveBlogCache.get(cacheKey)
  }

  const lower = foldForSearch(trimmed)
  const blogSummaries = getAllBlogSummaries()

  const finish = (result: BlogPostSummary | undefined): BlogPostSummary | undefined => {
    setBoundedCache(resolveBlogCache, cacheKey, result)
    return result
  }

  // If query is specifically asking about a project, showcase or category, do not let options context hijack it
  const isProjectOrCategoryQuery =
    Boolean(trimmed) &&
    (Boolean(resolveProjectFromQuery(trimmed)) ||
      isBestProjectsQuery(trimmed) ||
      isPersonalProjectsQuery(trimmed) ||
      Boolean(resolveCategoryOrTechShowcase(trimmed, options.locale || 'en')))

  // 1. Direct slug match from options.projectSlug (only if query does not target a project/category)
  if (!isProjectOrCategoryQuery && options.projectSlug) {
    const bySlug = getBlogSummaryBySlug(options.projectSlug)
    if (bySlug) return finish(bySlug)
  }

  // 2. Direct title match from options.projectTitle (only if query does not target a project/category)
  if (!isProjectOrCategoryQuery && options.projectTitle) {
    const foldedTarget = foldForSearch(options.projectTitle)
    const byTitle = blogSummaries.find((p) => {
      const f = p.foldedTitles
      if (f) {
        return (
          f.en === foldedTarget ||
          f.ua === foldedTarget ||
          f.es === foldedTarget ||
          f.de === foldedTarget
        )
      }
      return foldForSearch(p.title.en) === foldedTarget
    })
    if (byTitle) return finish(byTitle)
  }

  if (!trimmed) return finish(undefined)

  // 3. Query contains exact blog slug or pre-folded titles
  for (let i = 0; i < blogSummaries.length; i++) {
    const post = blogSummaries[i]
    if (lower.includes(post.slug.toLowerCase())) {
      return finish(post)
    }
    const f = post.foldedTitles
    if (f) {
      if (
        (f.en.length > 8 && lower.includes(f.en)) ||
        (f.ua.length > 8 && lower.includes(f.ua)) ||
        (f.es.length > 8 && lower.includes(f.es)) ||
        (f.de.length > 8 && lower.includes(f.de))
      ) {
        return finish(post)
      }
    }
  }

  // 4. Distinct article topical phrases
  if (/\b(cloudflare[\s-]*workers|vercel.*cloudflare|cloudflare.*vercel|static[\s-]*assets.*worker|206\s*ms|1\.22\s*ms|fast origin transfer)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('migrating-nextjs-16-vercel-to-cloudflare-workers-zero-cost-rag'))
  }

  if (/\b(context[\s-]*caching|prompt[\s-]*caching|prefix[\s-]*cache|кешування[\s-]*контекст|cash.*llm|gemini.*cache|claude.*cache)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('context-caching-llm-api-cost-optimization'))
  }

  if (/\b(webgpu|in[\s-]*browser llm|local[\s-]*first llm|transformers\.js|onnx runtime web|локальн.*llm|браузерн.*llm)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('in-browser-llm-webgpu-zero-server-inference'))
  }

  if (/\b(axe[\s-]*core|playwright.*(a11y|accessibility|доступност|barrierefrei)|automated.*accessibility|ci[\s-]*cd.*accessibility)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('automated-accessibility-testing-cicd-axe-playwright'))
  }

  if (/\b(eaa.*(ecommerce|e-commerce|магазин|tienda|store|checkout|onlineshop|kasse|bussgeld|штраф|fine|sanction)|ecommerce.*(accessibility|wcag|eaa)|(accessibility|wcag).*checkout)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('eaa-2026-compliance-ecommerce-audit-remediation'))
  }

  if (/\b(wcag|eaa\b|european accessibility|accessibility act|bfsg|barrierefreiheit|доступност|доступность|accesibilidad)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('wcag-22-aa-european-accessibility-act-2026'))
  }

  if (/\b(zero[\s-]*trust|client[\s-]*side security|обфускац|obfuskation)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('client-side-zero-trust-security'))
  }

  if (/\b(hybrid[\s-]*rag|browser[\s-]*rag|in[\s-]*browser rag|раг|векторн.*браузер)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('autonomous-hybrid-rag-architecture-browser'))
  }

  if (/\b(core web vitals|cwv|bundle optimization|бандл|inp < 50)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('sub-second-cwv-bundle-optimization'))
  }

  if (/\b(shopify.*woocommerce|woocommerce.*shopify|liquid.*woocommerce)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('shopify-liquid-vs-custom-woocommerce'))
  }

  if (/\b(next\.?js.*headless|headless.*next\.?js|headless.*wordpress)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('nextjs-vs-headless-wordpress-custom-php-2026'))
  }

  if (/\b(fullstack[\s-]*ai[\s-]*lab.*(arch|статт|стат|блог|articulo|artikel|deep[\s-]*dive)|edtech architecture|mdx[\s-]*rs|interview simulator)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('fullstack-ai-lab-interactive-edtech-architecture'))
  }

  if (/\b(laboralcv|finiquito|ley beckham|homologacion|meces|autonomos reta|chrome extension.*infojobs|ats.*spain)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('laboralcv-espana-zero-knowledge-ats-nextjs-16'))
  }

  if (/\b(unitrition.*(arch|статт|стат|блог|articulo|artikel|deep[\s-]*dive)|fooddata|ciqual|usda api|1169\/2011)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('unitrition-headless-food-composition-architecture'))
  }

  if (/\b(wasm|webassembly|php in browser|wordpress in browser|sqlite vfs)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('wasm-wordpress-php-in-browser-zero-server'))
  }

  if (/\b(buhl.*(wiso|tax|податк|налог|steuer|arch|статт|стат|блог|artikel)|bafin|wiso.*steuer|dsgvo)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('buhl-wiso-fintech-wordpress-architecture-gdpr'))
  }

  if (/\b(telefontraining.*(arch|статт|стат|блог|artikel|edtech|callcenter|akademie)|callcenter.*akademie)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('telefontrainingskoffer-interactive-edtech-streaming'))
  }

  if (/\b(allday.*(medical|care|clinic|arch|статт|стат|блог|artikel)|hipaa.*(medical|health|portal)|medical care clinic)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('all-day-medical-care-hipaa-healthtech-portal'))
  }

  if (/\b(organic[\s-]*bed.*(arch|статт|стат|блог|artikel|woocommerce|rtl)|rtl.*woocommerce)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('organic-bed-rtl-woocommerce-performance-optimization'))
  }

  if (/\b(hpos|high[\s-]*performance order storage|redis caching.*sku)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('woocommerce-hpos-redis-caching-10k-skus'))
  }

  if (/\b(edge ai|v8 isolate|tool calling.*isolate)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('autonomous-edge-ai-agents-tool-calling-v8-isolates'))
  }

  if (/\b(programmatic seo|pseo)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('enterprise-programmatic-seo-pseo-nextjs-16-autonomous-llm-pipelines'))
  }

  if (/\b(legacy migration|zero[\s-]*downtime migration|altlast.*migration|cloud[\s-]*migration|міграці.*хмар|миграци.*облак)/i.test(lower)) {
    return finish(getBlogSummaryBySlug('legacy-migration-cloud-infrastructure'))
  }

  return finish(undefined)
}

/**
 * Formats a blog article into a rich markdown response with link, TL;DR, and applied case studies.
 */
export function formatBlogPostDetails(post: BlogPostSummary, lang: 'en' | 'ua' | 'es' | 'de'): string {
  const title = getBlogSummaryTitle(post, lang)
  const desc = getBlogSummaryDescription(post, lang)
  const categoryLabel = getBlogSummaryCategoryLabel(post, lang)
  const readTime = getBlogSummaryReadTime(post, lang)
  const tldr = getBlogSummaryTldr(post, lang)
  const articleUrl = `/${lang}/blog/${post.slug}`

  const lines: string[] = [
    `### [${title}](${articleUrl})`,
    `*${categoryLabel} · ${readTime}*`,
    '',
    desc,
  ]

  if (tldr && tldr.length > 0) {
    const tldrHeader =
      lang === 'ua'
        ? 'Ключові архітектурні тези:'
        : lang === 'es'
          ? 'Conclusiones arquitectónicas clave:'
          : lang === 'de'
            ? 'Wichtigste Architektur-Erkenntnisse:'
            : 'Key Architectural Takeaways:'
    lines.push('', tldrHeader)
    tldr.forEach((item) => {
      lines.push(`- ${item}`)
    })
  }

  if (post.appliedProjects && post.appliedProjects.length > 0) {
    const appliedHeader =
      lang === 'ua'
        ? 'Практичне впровадження у реальних кейсах:'
        : lang === 'es'
          ? 'Implementación práctica en proyectos reales:'
          : lang === 'de'
            ? 'Praxiseinsatz in Fallstudien:'
            : 'Production implementation in case studies:'
    lines.push('', appliedHeader)
    post.appliedProjects.forEach((p) => {
      const noteMap = p.note as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>
      const note = noteMap[lang] || p.note.en
      lines.push(`- **${p.name}**: ${note}`)
    })
  }

  const readMoreText =
    lang === 'ua'
      ? `Повний технічний розбір читайте у статті: [Читати статтю](${articleUrl})`
      : lang === 'es'
        ? `Lee el análisis técnico completo en: [Leer artículo](${articleUrl})`
        : lang === 'de'
          ? `Vollständigen Fachartikel lesen: [Artikel lesen](${articleUrl})`
          : `Read the full architectural case study: [Read Full Article](${articleUrl})`

  lines.push('', readMoreText)
  return lines.join('\n')
}

export interface CategoryShowcaseResult {
  category: string
  answer: string
  projectSlugs: string[]
}

export function resolveCategoryOrTechShowcase(
  query: string,
  lang: 'en' | 'ua' | 'es' | 'de',
): CategoryShowcaseResult | undefined {
  const trimmed = query ? query.trim() : ''
  const lower = foldForSearch(trimmed)

  if (isStackComparisonQuery(query) || isEstimateOrCalculatorQuery(query)) {
    return undefined
  }

  // 1. Shopify & E-commerce
  if (
    /(shopify|шопифай|шопіфай)/i.test(lower) ||
    (/(e[\s-]*commerce|онлайн[\s-]*магазин|інтернет[\s-]*магазин|tienda online|online[\s-]*shop|onlineshop|webshop)/i.test(
      lower,
    ) &&
      !/(vs|versus|compare|порівня|vergleich)/i.test(lower))
  ) {
    const projectSlugs = ['kidzely', 'artezioeu', 'cartooniko', 'prezentify', 'secondchancedecor']
    const answer =
      lang === 'ua'
        ? 'Я розробляю високонавантажені e-commerce рішення на Shopify Liquid та кастомні інтернет-магазини:\n\n' +
          '- **Kidzely**: Міжнародний магазин дитячих товарів із оптимізованим чекаутом, мобільним UX та високою швидкістю завантаження.\n' +
          '- **Artezio EU**: Європейський інтернет-магазин із підтримкою мультивалютності та автоматизацією складських залишків.\n' +
          '- **Cartooniko**: Інтерактивна платформа дитячих товарів із кастомною темою Liquid та інтеграціями додатків.\n' +
          '- **Prezentify**: Подарунковий e-commerce портал із гнучкими фільтрами та адаптивним кошиком.\n\n' +
          'Нижче доступні картки цих проєктів із переходом до повних кейсів:'
        : lang === 'es'
          ? 'Desarrollo soluciones de comercio electrónico de alto rendimiento en Shopify Liquid y tiendas a medida:\n\n' +
            '- **Kidzely**: Tienda internacional con checkout optimizado, experiencia móvil fluida y alta velocidad de carga.\n' +
            '- **Artezio EU**: Tienda europea multimoneda con sincronización automática de inventario.\n' +
            '- **Cartooniko**: Plataforma interactiva con tema personalizado en Liquid e integraciones de aplicaciones.\n' +
            '- **Prezentify**: Tienda de regalos con filtros dinámicos y carrito optimizado.\n\n' +
            'A continuación puedes explorar las tarjetas interactivas de estos proyectos:'
          : lang === 'de'
            ? 'Ich entwickle performante E-Commerce-Lösungen mit Shopify Liquid sowie maßgeschneiderte Onlineshops:\n\n' +
              '- **Kidzely**: Internationaler Shop mit optimiertem Checkout, flüssiger Mobile-UX und hoher Ladegeschwindigkeit.\n' +
              '- **Artezio EU**: Europäischer Multi-Währungs-Onlineshop mit automatisierter Bestands- und ERP-Synchronisierung.\n' +
              '- **Cartooniko**: Interaktiver Store mit individuellem Liquid-Theme und nahtlosen App-Integrationen.\n' +
              '- **Prezentify**: Geschenkeshop mit dynamischen Produktfiltern und reibungslosem Warenkorb-Flow.\n\n' +
              'Nachfolgend finden Sie die interaktiven Fallstudienkarten:'
            : 'I develop high-performance e-commerce solutions using Shopify Liquid and tailored online storefronts:\n\n' +
              '- **Kidzely**: International consumer e-commerce store with optimized checkout velocity, mobile UX, and high conversion speed.\n' +
              '- **Artezio EU**: European multi-currency storefront with automated inventory management and ERP sync.\n' +
              '- **Cartooniko**: Interactive retail store featuring custom Liquid templating and third-party app integration.\n' +
              '- **Prezentify**: Gift commerce portal with responsive product filtering and frictionless cart workflows.\n\n' +
              'Explore the project case studies below:'

    return { category: 'Shopify & E-Commerce', answer, projectSlugs }
  }

  // 2. AWS & Cloud Infrastructure
  if (/(aws\b|amazon web services|cloud delivery|хмарн.*інфраструктур|infraestructura cloud|cloud[\s-]*infrastruktur)/i.test(lower)) {
    const projectSlugs = [
      'it-magic',
      'aws-migration-services',
      'aws-for-ecommerce',
      'cloud-delivery-solution',
    ]
    const answer =
      lang === 'ua'
        ? 'У моєму портфоліо представлена серія enterprise-проєктів для хмарної інфраструктури AWS та консалтингу:\n\n' +
          '- **IT-Magic**: Офіційний корпоративний портал для провідного AWS Advanced Consulting Partner із кастомною архітектурою та високим SEO-рейтингом.\n' +
          '- **AWS Migration Services**: Спеціалізований B2B-портал міграції інфраструктури в AWS без простою бізнес-процесів.\n' +
          '- **AWS for E-commerce**: Хмарна масштабована архітектура для онлайн-рітейлу з високою доступністю 99.99%.\n' +
          '- **Cloud Delivery Solution**: Рішення доставки контенту через глобальний CloudFront CDN та сертифікати безпеки SSL/TLS.\n\n' +
          'Ознайомтеся з кейсами цих проєктів нижче:'
        : lang === 'es'
          ? 'Cuento con una amplia experiencia en proyectos empresariales y consultoría sobre infraestructura AWS Cloud:\n\n' +
            '- **IT-Magic**: Portal corporativo para socio consultor de AWS con arquitectura PHP limpia y excelente posicionamiento SEO.\n' +
            '- **AWS Migration Services**: Portal B2B especializado en migración a la nube de AWS con cero tiempo de inactividad.\n' +
            '- **AWS for E-commerce**: Arquitectura cloud elástica para retail online con 99.99% de disponibilidad.\n' +
            '- **Cloud Delivery Solution**: Distribución de contenido global mediante CloudFront CDN y cifrado SSL/TLS.\n\n' +
            'A continuación puedes acceder a los casos de estudio detallados:'
          : lang === 'de'
            ? 'Mein Portfolio umfasst eine spezialisierte Reihe von Enterprise-Projekten für AWS-Cloud-Infrastruktur und Consulting:\n\n' +
              '- **IT-Magic**: Unternehmensplattform für einen führenden AWS Advanced Consulting Partner mit maßgeschneiderter Architektur und Top-Rankings.\n' +
              '- **AWS Migration Services**: Konversionsstarkes B2B-Portal für Zero-Downtime-Enterprise-Migrationen in die AWS-Cloud.\n' +
              '- **AWS for E-commerce**: Elastische Cloud-Architektur für Online-Handel mit 99,99 % Verfügbarkeit.\n' +
              '- **Cloud Delivery Solution**: Hochverfügbares CDN-Netzwerk auf Basis von AWS CloudFront mit automatisiertem SSL/TLS.\n\n' +
              'Entdecken Sie die detaillierten Fallstudien unten:'
            : 'My portfolio includes a specialized series of enterprise projects for AWS Cloud infrastructure and consulting:\n\n' +
              '- **IT-Magic**: Corporate platform for a leading AWS Advanced Consulting Partner with bespoke architecture and top Google rankings.\n' +
              '- **AWS Migration Services**: High-conversion B2B portal for zero-downtime enterprise AWS cloud migrations.\n' +
              '- **AWS for E-commerce**: Elastic cloud architecture for high-traffic retail platforms guaranteeing 99.99% uptime.\n' +
              '- **Cloud Delivery Solution**: High-availability CDN delivery network powered by AWS CloudFront and automated SSL/TLS.\n\n' +
              'Explore the detailed case study cards below:'

    return { category: 'AWS Cloud Infrastructure', answer, projectSlugs }
  }

  // 3. WordPress & Custom PHP
  if (/(wordpress projects|wordpress сайти|проєкти на wordpress|сайты на вордпресс|proyectos wordpress|temas wordpress|wordpress[\s-]*projekte|wordpress[\s-]*themes|projekte\s+mit\s+wordpress)/i.test(lower)) {
    const projectSlugs = [
      'it-magic',
      'aws-migration-services',
      'front-desk-helpers',
      'adwoods-design',
    ]
    const answer =
      lang === 'ua'
        ? 'У напрямку WordPress я спеціалізуюся на чистій кастомній розробці (PHP 8+, ACF Pro, Tailwind CSS) без важких конструкторів:\n\n' +
          '- **IT-Magic**: Корпоративний enterprise-портал для AWS Advanced Partner із оцінкою 95+ Lighthouse.\n' +
          '- **AWS Migration Services**: B2B-сервіс із кастомними типами записів (CPT) та оптимізованими формами конверсії.\n' +
          '- **Front Desk Helpers**: Масштабний портал аутсорсингових сервісів із кастомною структурою блогу та бази знань.\n' +
          '- **Adwoods Design**: Креативний сайт агентства із плавною анімацією та адаптивним каталогом робіт.\n\n' +
          'Нижче доступні картки проєктів із переглядом технологічного стеку та живих сайтів:'
        : lang === 'es'
          ? 'En el ecosistema WordPress me enfoco en desarrollo a medida (PHP 8+, ACF Pro, Tailwind CSS) sin constructores pesados:\n\n' +
            '- **IT-Magic**: Portal empresarial para socio consultor de AWS con rendimiento 95+ Lighthouse.\n' +
            '- **AWS Migration Services**: Portal B2B con tipos de contenido personalizados (CPT) y flujos de conversión ágiles.\n' +
            '- **Front Desk Helpers**: Gran plataforma corporativa con blog técnico y base de conocimientos optimizada.\n' +
            '- **Adwoods Design**: Sitio para agencia creativa con animaciones fluidas y catálogo interactivo.\n\n' +
            'A continuación puedes ver las tarjetas interactivas de estos proyectos:'
          : lang === 'de'
            ? 'Im WordPress-Ökosystem bin ich auf saubere Individualentwicklung (PHP 8+, ACF Pro, Tailwind CSS) ohne schwere Page-Builder spezialisiert:\n\n' +
              '- **IT-Magic**: Enterprise-Unternehmensportal für einen AWS Advanced Partner mit über 95 Punkten in Google Lighthouse.\n' +
              '- **AWS Migration Services**: B2B-Plattform mit Custom Post Types (CPT) und optimierten Lead-Funnels.\n' +
              '- **Front Desk Helpers**: Skalierbare Outsourcing-Plattform mit technischem Blog und Wissensdatenbank.\n' +
              '- **Adwoods Design**: Kreativagentur-Website mit flüssigen UI-Übergängen und Projektkatalog.\n\n' +
              'Entdecken Sie die interaktiven Projektkarten unten:'
            : 'In the WordPress ecosystem, I specialize in clean bespoke engineering (PHP 8+, ACF Pro, Tailwind CSS) without heavy visual builders:\n\n' +
              '- **IT-Magic**: Enterprise corporate portal for an AWS Advanced Partner scoring 95+ on Google Lighthouse.\n' +
              '- **AWS Migration Services**: High-impact B2B platform with bespoke Custom Post Types and optimized lead funnels.\n' +
              '- **Front Desk Helpers**: Scalable outsourcing service platform with custom knowledge base and multi-tier blog.\n' +
              '- **Adwoods Design**: Creative agency web platform featuring fluid UI transitions and portfolio taxonomy.\n\n' +
              'Explore the interactive project cards below:'

    return { category: 'Custom WordPress & PHP', answer, projectSlugs }
  }

  // 4. Next.js & Modern React
  if (/(next\.?js projects|nextjs projects|проєкти на next|react projects|проєкти на react|proyectos next|proyectos react|next\.?js[\s-]*projekte|react[\s-]*projekte|projekte\s+mit\s+next|projekte\s+mit\s+react)/i.test(lower)) {
    const projectSlugs = [
      'yusupovartur-nextjs-portfolio',
      'unitrition',
      'laboralcv-espana',
      'fullstack-ai-lab',
      'webart-react-portfolio',
    ]
    const answer =
      lang === 'ua'
        ? 'У напрямку Next.js 16 та React 19 я створюю надшвидкі масштабовані веб-платформи:\n\n' +
          `- **Next.js 16 & Hybrid RAG Portfolio Platform**: Повноцінна fullstack-платформа на React 19 Server Components із автономним Hybrid RAG AI-рушієм, ${SITE_STATS.staticPagesCount} статичними сторінками (${SITE_STATS.localizedUrlsCount} локалізованих URL EN/UA/ES/DE) для ${SITE_STATS.projectsCount} проєктів і ${SITE_STATS.blogPostsCount} статей, HSTS та WCAG 2.2 AA.\n` +
          '- **Unitrition**: Калькулятор харчового складу, конструктор страв та студія етикеток EU/FDA на Next.js 16 App Router, Headless WordPress, Supabase, IndexedDB та Express API (USDA/CIQUAL/OFF).\n' +
          '- **LaboralCV España**: Zero-Knowledge, local-first HRTech/LegalTech і ATS-студія CV для Іспанії на Next.js 16.5, React 19, TypeScript 6, клієнтській псевдонімізації PII перед Google Gemini 2.5 Flash, 6 серверних лінійних React-PDF шаблонах + DOCX, fail-closed Upstash Redis Lua, Stripe MoR, 9 калькуляторах Іспанії 2026/2027 та 15 KB Chrome MV3 v1.0.3 розширенні (320 SSG-сторінок, 397 тестів, 0 вразливостей).\n' +
          '- **Fullstack AI Lab**: Інтерактивна інженерна освітня платформа на Next.js 16, React 19, нативному Rust-компіляторі MDX-RS (1 135+ уроків), симуляторах рантайму, WASM-пісочниці та Supabase.\n' +
          '- **My React Portfolio Website**: Високопродуктивний SPA на React 19, TypeScript та Tailwind CSS v4 із Vitest тест-сьютом.\n\n' +
          'Ознайомтеся з картками проєктів нижче:'
        : lang === 'es'
          ? 'En Next.js 16 y React 19 desarrollo plataformas web ultrarrápidas y accesibles:\n\n' +
            `- **Next.js 16 & Hybrid RAG Portfolio Platform**: Plataforma fullstack con React 19 Server Components, motor Hybrid RAG autónomo, ${SITE_STATS.staticPagesCount} páginas estáticas (${SITE_STATS.localizedUrlsCount} URLs localizadas EN/UA/ES/DE) para ${SITE_STATS.projectsCount} proyectos y ${SITE_STATS.blogPostsCount} artículos, HSTS y WCAG 2.2 AA.\n` +
            '- **Unitrition**: Calculadora nutricional y estudio de etiquetas UE/FDA con Next.js 16 App Router, Headless WordPress, Supabase, IndexedDB y API Express (USDA/CIQUAL/OFF).\n' +
            '- **LaboralCV España**: Ecosistema HRTech/LegalTech Zero-Knowledge y estudio de CV ATS para España en Next.js 16.5, React 19, TypeScript 6, seudonimización PII antes de Google Gemini 2.5 Flash, 6 plantillas PDF monocolumna en servidor + DOCX, Upstash Redis Lua fail-closed, Stripe MoR, 9 calculadoras 2026/2027 y extensión Chrome MV3 v1.0.3 de 15 KB (320 páginas SSG, 397 tests, 0 vulnerabilidades).\n' +
            '- **Fullstack AI Lab**: Plataforma educativa interactiva de ingeniería con Next.js 16, React 19, compilador Rust MDX-RS (1.135+ lecciones), simuladores, sandbox WASM y Supabase.\n' +
            '- **My React Portfolio Website**: Aplicación SPA de alto rendimiento con React 19, TypeScript y pruebas Vitest.\n\n' +
            'Explora los proyectos a continuación:'
          : lang === 'de'
            ? 'Mit Next.js 16 und React 19 entwickle ich extrem schnelle und barrierefreie Web-Plattformen:\n\n' +
              `- **Next.js 16 & Hybrid RAG Portfolio Platform**: Enterprise-Fullstack-Plattform mit React 19 Server Components, autonomer Hybrid-RAG-Engine, ${SITE_STATS.staticPagesCount} statischen Seiten (${SITE_STATS.localizedUrlsCount} lokalisierte URLs EN/UA/ES/DE) ueber ${SITE_STATS.projectsCount} Projekte und ${SITE_STATS.blogPostsCount} Artikel, HSTS und WCAG 2.2 AA.\n` +
              '- **Unitrition**: Naehrwertrechner & EU/FDA-Etiketten-Studio mit Next.js 16 App Router, Headless WordPress, Supabase, IndexedDB und Express-API (USDA/CIQUAL/OFF).\n' +
              '- **LaboralCV España**: Zero-Knowledge-, Local-First-HRTech/LegalTech- & ATS-CV-Studio für Spanien auf Next.js 16.5, React 19, TypeScript 6, Client-PII-Pseudonymisierung vor Google Gemini 2.5 Flash, 6 serverseitigen linearen React-PDF-Vorlagen + DOCX, Fail-Closed-Upstash-Redis-Lua, Stripe MoR, 9 Spanien-Rechnern 2026/2027 und 15-KB-Chrome-MV3-Erweiterung v1.0.3 (320 SSG-Seiten, 397 Tests, 0 Schwachstellen).\n' +
              '- **Fullstack AI Lab**: Interaktive Engineering-Lernplattform auf Basis von Next.js 16, React 19, nativem Rust MDX-RS Compiler (1.135+ Lektionen), Laufzeit-Simulatoren, WASM-Sandbox und Supabase.\n' +
              '- **My React Portfolio Website**: Hochperformante SPA mit React 19, TypeScript, Tailwind CSS v4 und Vitest-Testsuite.\n\n' +
              'Entdecken Sie die Projektkarten unten:'
            : 'In Next.js 16 and React 19, I architect sub-second, accessible web applications:\n\n' +
              `- **Next.js 16 & Hybrid RAG Portfolio Platform**: Enterprise fullstack system with React 19 Server Components, autonomous Hybrid RAG, ${SITE_STATS.staticPagesCount} static pages (${SITE_STATS.localizedUrlsCount} localized URLs EN/UA/ES/DE) indexing ${SITE_STATS.projectsCount} projects and ${SITE_STATS.blogPostsCount} articles, HSTS, and WCAG 2.2 AA.\n` +
              '- **Unitrition**: Food composition calculator & EU/FDA label studio built with Next.js 16 App Router, Headless WordPress, Supabase, IndexedDB, and Express API (USDA/CIQUAL/OFF).\n' +
              '- **LaboralCV España**: Zero-Knowledge, local-first HRTech/LegalTech & ATS CV studio for Spain built with Next.js 16.5, React 19, TypeScript 6, client PII pseudonymization before Google Gemini 2.5 Flash, 6 server-side linear React-PDF templates + DOCX, fail-closed Upstash Redis Lua, Stripe MoR, 9 Spain 2026/2027 calculators, and 15 KB Chrome MV3 v1.0.3 extension (320 SSG pages, 397 tests, 0 prod vulnerabilities).\n' +
              '- **Fullstack AI Lab**: Interactive engineering educational platform built with Next.js 16, React 19, native Rust MDX-RS compilation (1,135+ lessons), runtime simulators, in-browser WASM playground, and Supabase.\n' +
              '- **My React Portfolio Website**: High-performance single page application built with React 19, TypeScript, and Vitest specs.\n\n' +
              'Explore the project cards below:'

    return { category: 'Next.js & React Applications', answer, projectSlugs }
  }

  return undefined
}

export function resolveTargetProject(
  query: string,
  options: LocalSynthesisOptions = {},
): { slug: string; project: Project } | undefined {
  const lower = foldForSearch(query || '')

  if (
    isBestProjectsQuery(query) ||
    isPersonalProjectsQuery(query) ||
    isTechSpecializationQuery(query) ||
    isAiWorkflowOrSddQuery(query) ||
    isBlogArticlesQuery(query) ||
    Boolean(resolveBlogFromQueryOrContext(query, options))
  ) {
    return undefined
  }

  const isGeneralOrShowcase =
    /(who is artur|about yourself|quien es artur|хто такий артур|wer ist artur|ueber dich|uber dich|how many years|скільки років|cuantos anos|wie viele jahre|where are you located|де ви знаходитесь|donde estas|wo ist dein standort|services|rates|cost|hire|послуги|ціни|precio|contratar|leistungen|dienstleistungen|preise|kosten|beauftragen|what projects|best projects|all projects|show me.*projects|яких проєкт|які проєкти|que proyectos|welche projekte|beste projekte|alle projekte|zeig.*projekte)/i.test(
      lower,
    )

  const byQuery = resolveProjectFromQuery(query)
  if (byQuery) return byQuery

  if (options.projectSlug) {
    const bySlug = PROJECT_BY_SLUG.get(options.projectSlug.toLowerCase())
    if (bySlug) return bySlug
  }

  if (options.projectTitle) {
    const titleLower = options.projectTitle.toLowerCase()
    const byTitle = projectRegistry.find(
      (p) => p.project.title.toLowerCase() === titleLower,
    )
    if (byTitle) return byTitle
  }

  if (!isGeneralOrShowcase && options.history && options.history.length > 0) {
    return inferProjectFromHistory(options.history)
  }

  return undefined
}

/**
 * Autonomous local RAG synthesis engine.
 * Generates accurate, structured, multilingual answers directly from the local
 * portfolio knowledge base and project registry without requiring an external LLM API key.
 */
export function synthesizeLocalRagAnswer(
  query: string,
  options: LocalSynthesisOptions = {},
): string {
  const trimmed = query ? query.trim() : ''
  const lower = foldForSearch(trimmed)
  const lang = resolveResponseLanguage(trimmed, options.locale)

  // 1. Check if query is an exact match for one of the general FAQ questions
  if (getFaqFoldedQuestions().has(lower)) {
    return stripEmDashes(getBotAnswer(trimmed, lang))
  }

  // 2. Dedicated query routing for stack comparison & timeline estimation
  if (isStackComparisonQuery(trimmed)) {
    if (lang === 'ua') {
      return stripEmDashes(
        'Я спеціалізуюся на чотирьох основних архітектурах під різні бізнес-задачі:\n\n' +
          '- **Next.js 16 (App Router)**: SaaS, портали, веб-додатки, субсекундний Core Web Vitals (98-100 Lighthouse) та AI/RAG інтеграції.\n' +
          '- **Headless WordPress**: Медіа та редакційні команди, яким потрібна знайома адмінка WP із надшвидким фронтендом на Next.js / React.\n' +
          '- **Кастомний WordPress (PHP 8+)**: Чисті теми з ACF Pro та Tailwind CSS без важких плагінів і абонплат (90+ Lighthouse).\n' +
          '- **Shopify**: Міжнародний e-commerce, роздрібні бренди, безпечний мультивалютний чекаут.\n\n' +
          'Нижче доступна інтерактивна матриця для детального порівняння параметрів:'
      )
    }
    if (lang === 'es') {
      return stripEmDashes(
        'Me especializo en cuatro arquitecturas principales según el objetivo de tu proyecto:\n\n' +
          '- **Next.js 16 (App Router)**: SaaS, portales de alto tráfico, aplicaciones web, Core Web Vitals subsegundo (98-100) e IA/RAG.\n' +
          '- **Headless WordPress**: Equipos editoriales que buscan el panel familiar de WP con frontend desacoplado ultrarrápido en Next.js.\n' +
          '- **WordPress a medida (PHP 8+)**: Temas limpios con ACF Pro y Tailwind CSS, sin cuotas mensuales y rendimiento 90+ Lighthouse.\n' +
          '- **Shopify**: Comercio electrónico internacional, pasarelas de pago globales y gestión ágil de catálogo.\n\n' +
          'A continuación puedes consultar la matriz comparativa interactiva:'
      )
    }
    if (lang === 'de') {
      return stripEmDashes(
        'Ich bin auf vier Web-Architekturen spezialisiert, die jeweils auf konkrete Geschäftsziele zugeschnitten sind:\n\n' +
          '- **Next.js 16 (App Router)**: SaaS, Portale, Web-Apps, Sub-Second Core Web Vitals (98-100 Lighthouse) sowie eingebettete KI/RAG-Systeme.\n' +
          '- **Headless WordPress**: Redaktionsteams, die ein vertrautes WordPress-CMS mit einem entkoppelten Next.js-/React-Frontend verbinden möchten.\n' +
          '- **Individuelles WordPress (PHP 8+)**: Maßgeschneiderte PHP-Themes mit ACF Pro und Tailwind CSS ohne laufende SaaS-Gebühren (90+ Lighthouse).\n' +
          '- **Shopify**: Internationale E-Commerce-Marken, schneller Multi-Währungs-Checkout und Bestandsautomatisierung.\n\n' +
          'Nutzen Sie die interaktive Vergleichsmatrix unten für alle Details:'
      )
    }
    return stripEmDashes(
      'I specialize in four primary web architectures tailored to business goals:\n\n' +
        '- **Next.js 16 (App Router)**: SaaS, portals, web applications, sub-second Core Web Vitals (98-100 Lighthouse), and embedded AI/RAG.\n' +
        '- **Headless WordPress**: Editorial teams needing a familiar WP CMS combined with a decoupled Next.js / React frontend.\n' +
        '- **Custom WordPress (PHP 8+)**: Tailored PHP themes with ACF Pro and Tailwind CSS, zero recurring SaaS fees, and 90+ Lighthouse.\n' +
        '- **Shopify**: Global e-commerce brands, turnkey international checkout, and inventory workflows.\n\n' +
        'Explore the interactive architecture comparison matrix below:'
    )
  }

  if (isEstimateOrCalculatorQuery(trimmed)) {
    if (lang === 'ua') {
      return stripEmDashes(
        'Орієнтовні терміни розробки за основними типами проєктів:\n\n' +
          '- **Лендінг / Промо**: 1-2 тижні (Next.js або кастомний WP + Tailwind CSS)\n' +
          '- **Корпоративний сайт**: 2-4 тижні (PHP 8+ або Headless WP + ACF Pro)\n' +
          '- **Інтернет-магазин**: 3-6 тижнів (Shopify або WooCommerce)\n' +
          '- **Веб-додаток / SaaS**: 4-8 тижнів (Next.js 16 + TypeScript + API/База даних)\n\n' +
          'Скористайтеся інтерактивним калькулятором нижче, щоб розрахувати динамічний термін з урахуванням додаткових модулів (мультимовність, AI-асистент, Headless CMS):'
      )
    }
    if (lang === 'es') {
      return stripEmDashes(
        'Plazos de desarrollo estimados según el tipo de proyecto:\n\n' +
          '- **Landing / Promoción**: 1-2 semanas (Next.js o WP a medida + Tailwind CSS)\n' +
          '- **Sitio Corporativo**: 2-4 semanas (PHP 8+ o Headless WP + ACF Pro)\n' +
          '- **Tienda Online**: 3-6 semanas (Shopify o WooCommerce)\n' +
          '- **Aplicación Web / SaaS**: 4-8 semanas (Next.js 16 + TypeScript + API/Base de datos)\n\n' +
          'Utiliza la calculadora interactiva a continuación para calcular el cronograma dinámico según los módulos adicionales:'
      )
    }
    if (lang === 'de') {
      return stripEmDashes(
        'Geschätzte Projektlaufzeiten nach Architektur-Typ:\n\n' +
          '- **Landingpage / Promo**: 1-2 Wochen (Next.js oder Custom WP + Tailwind CSS)\n' +
          '- **Unternehmenswebsite**: 2-4 Wochen (PHP 8+ oder Headless WP + ACF Pro)\n' +
          '- **Onlineshop**: 3-6 Wochen (Shopify oder WooCommerce)\n' +
          '- **Web-App / SaaS**: 4-8 Wochen (Next.js 16 + TypeScript + API/Datenbank)\n\n' +
          'Nutzen Sie den interaktiven Kalkulator unten, um die individuelle Umsetzungsdauer anhand Ihrer gewünschten Module zu berechnen:'
      )
    }
    return stripEmDashes(
      'Estimated project delivery turnaround by architecture archetype:\n\n' +
        '- **Landing / Promo**: 1-2 weeks (Next.js or Custom WP + Tailwind CSS)\n' +
        '- **Corporate / Business Website**: 2-4 weeks (PHP 8+ or Headless WP + ACF Pro)\n' +
        '- **E-Commerce Store**: 3-6 weeks (Shopify or WooCommerce)\n' +
        '- **Custom Web App / SaaS**: 4-8 weeks (Next.js 16 + TypeScript + API/Database)\n\n' +
        'Use the interactive estimator below to calculate dynamic turnaround based on your selected features:'
    )
  }

  if (isBlogArticlesQuery(trimmed)) {
    const allBlogSummaries = getAllBlogSummaries()
    const flagshipBlogSlugs = new Set([
      'nextjs-vs-headless-wordpress-custom-php-2026',
      'fullstack-ai-lab-interactive-edtech-architecture',
      'unitrition-headless-food-composition-architecture',
      'autonomous-hybrid-rag-architecture-browser',
      'wcag-22-aa-european-accessibility-act-2026',
      'sub-second-cwv-bundle-optimization',
      'shopify-liquid-vs-custom-woocommerce',
      'client-side-zero-trust-security',
      'legacy-migration-cloud-infrastructure',
    ])
    const extraPosts = allBlogSummaries
      .filter((p) => !flagshipBlogSlugs.has(p.slug))
      .slice(0, 3)
    const extraLines = extraPosts
      .map(
        (p, idx) =>
          `${10 + idx}. **${getBlogSummaryTitle(p, lang)}** (/${lang}/blog/${p.slug}) - ${getBlogSummaryDescription(p, lang)}`,
      )
      .join('\n')

    if (lang === 'ua') {
      return stripEmDashes(
        `У моєму інженерному блозі опубліковані ${allBlogSummaries.length} детальних архітектурних розборів для CTO та технічних команд (нижче наведені 12 ключових та нових матеріалів):\n\n` +
          '1. **Next.js 16 проти Headless WordPress та Custom PHP** (/ua/blog/nextjs-vs-headless-wordpress-custom-php-2026) - Об’єктивне порівняння TCO, вартості підтримки, швидкості Core Web Vitals та робочого процесу редакції.\n' +
          '2. **Повний розбір архітектури Fullstack AI Lab** (/ua/blog/fullstack-ai-lab-interactive-edtech-architecture) - Компіляція 1 135+ MDX-уроків за 90 секунд на Next.js 16 та Rust MDX-RS, WebAssembly-пісочниця WordPress та симулятор AI-співбесід.\n' +
          '3. **Повний розбір архітектури Unitrition** (/ua/blog/unitrition-headless-food-composition-architecture) - Калькулятор харчового складу та студія етикеток EU 1169/2011 / US FDA на Next.js 16, Headless WordPress, Supabase та Express API (USDA/CIQUAL/OFF).\n' +
          '4. **Автономна архітектура Hybrid RAG у браузері** (/ua/blog/autonomous-hybrid-rag-architecture-browser) - Як реалізувати семантичний RAG-пошук за 5мс без витрат на зовнішні векторні бази даних (Pinecone/Milvus).\n' +
          '5. **WCAG 2.2 AA та European Accessibility Act 2026** (/ua/blog/wcag-22-aa-european-accessibility-act-2026) - Практичний посібник для бізнесу в ЄС щодо обов’язкових стандартів доступності, керування фокусом та CI/CD тестів.\n' +
          '6. **Субсекундні Core Web Vitals та оптимізація бандлу** (/ua/blog/sub-second-cwv-bundle-optimization) - Практики скорочення JS-бандлу з 480KB до 98KB, Tree-Shaking, WebP/AVIF та INP < 50ms у Vite та Next.js.\n' +
          '7. **Shopify Liquid проти кастомного WooCommerce** (/ua/blog/shopify-liquid-vs-custom-woocommerce) - Архітектурний розбір e-commerce: реальний TCO, швидкість конверсії, масштабування та безпека платежів.\n' +
          '8. **Zero-Trust безпека на стороні клієнта** (/ua/blog/client-side-zero-trust-security) - Захист вебдодатків: Base64-обфускація контактів від спам-ботів, суворі заголовки CSP та ізоляція DOM.\n' +
          '9. **Безшовна міграція легасі-систем у хмару** (/ua/blog/legacy-migration-cloud-infrastructure) - План міграції монолітів та баз даних без зупинки бізнес-транзакцій та зі збереженням 100% SEO-трафіку.\n' +
          (extraLines ? `${extraLines}\n\n` : '\n') +
          `Ви можете відкрити будь-яку статтю за прямим посиланням, переглянути всі ${allBlogSummaries.length} статей на /ua/blog або запитати мене про будь-яку з цих тем!`
      )
    }
    if (lang === 'es') {
      return stripEmDashes(
        `En mi blog de ingeniería comparto ${allBlogSummaries.length} análisis técnicos en profundidad pensados para CTOs y fundadores (aquí tienes 12 estudios clave y recientes):\n\n` +
          '1. **Next.js 16 vs Headless WordPress vs Custom PHP** (/es/blog/nextjs-vs-headless-wordpress-custom-php-2026) - Comparativa objetiva de TCO, costes de mantenimiento, Core Web Vitals y flujo editorial.\n' +
          '2. **Análisis profundo de la arquitectura Fullstack AI Lab** (/es/blog/fullstack-ai-lab-interactive-edtech-architecture) - Compilación de 1.135+ lecciones MDX en 90 segundos con Next.js 16 y Rust MDX-RS, sandbox WebAssembly de WordPress y simulador de entrevistas con IA.\n' +
          '3. **Análisis profundo de la arquitectura Unitrition** (/es/blog/unitrition-headless-food-composition-architecture) - Calculadora de composición alimentaria y estudio de etiquetas UE 1169/2011 y FDA con Next.js 16, WordPress Headless, Supabase y API Express (USDA/CIQUAL/OFF).\n' +
          '4. **Arquitectura de Hybrid RAG autónomo en cliente** (/es/blog/autonomous-hybrid-rag-architecture-browser) - Cómo implementar búsqueda semántica en 5ms sin costes mensuales de bases de datos vectoriales.\n' +
          '5. **WCAG 2.2 AA y European Accessibility Act 2026** (/es/blog/wcag-22-aa-european-accessibility-act-2026) - Guía técnica para empresas en España y la UE sobre cumplimiento normativo, gestión de foco y tests en CI/CD.\n' +
          '6. **Core Web Vitals subsegundos y optimización de bundles** (/es/blog/sub-second-cwv-bundle-optimization) - Reducción del JS inicial de 480KB a 98KB, tree-shaking, imágenes WebP/AVIF e INP < 50ms en Vite y Next.js.\n' +
          '7. **Shopify Liquid vs WooCommerce a medida** (/es/blog/shopify-liquid-vs-custom-woocommerce) - Desglose de arquitectura e-commerce: TCO real, conversión, escalabilidad y seguridad transaccional.\n' +
          '8. **Seguridad web Zero-Trust en cliente** (/es/blog/client-side-zero-trust-security) - Protección frontend: ofuscación Base64 contra scrapers, cabeceras CSP estrictas y aislamiento de DOM.\n' +
          '9. **Migración cloud sin tiempo de inactividad** (/es/blog/legacy-migration-cloud-infrastructure) - Metodología probada para migrar sistemas heredados a la nube preservando el 100% del SEO y cero caídas operativas.\n' +
          (extraLines ? `${extraLines}\n\n` : '\n') +
          `¡Puedes acceder a los enlaces anteriores, explorar los ${allBlogSummaries.length} artículos en /es/blog o preguntarme cualquier duda sobre estos temas!`
      )
    }
    if (lang === 'de') {
      return stripEmDashes(
        `In meinem Engineering-Blog veröffentliche ich ${allBlogSummaries.length} tiefgehende Architektur-Analysen für CTOs und technische Entscheider (hier sind 12 zentrale und aktuelle Beiträge):\n\n` +
          '1. **Next.js 16 vs. Headless WordPress vs. Custom PHP** (/de/blog/nextjs-vs-headless-wordpress-custom-php-2026) - Objektiver Vergleich von TCO, Wartungskosten, Core Web Vitals und redaktionellem Workflow.\n' +
          '2. **Fullstack AI Lab Architektur-Deep-Dive** (/de/blog/fullstack-ai-lab-interactive-edtech-architecture) - Kompilierung von 1.135+ MDX-Lektionen in 90 Sekunden mit Next.js 16 & Rust MDX-RS, WebAssembly WordPress-Sandbox und KI-Interview-Simulator.\n' +
          '3. **Unitrition Architektur-Deep-Dive** (/de/blog/unitrition-headless-food-composition-architecture) - Nährwertrechner und EU-1169/2011-/US-FDA-Etiketten-Studio mit Next.js 16, Headless WordPress, Supabase & Express-API (USDA/CIQUAL/OFF).\n' +
          '4. **Autonome Hybrid-RAG-Architektur im Browser** (/de/blog/autonomous-hybrid-rag-architecture-browser) - Semantisches Retrieval unter 5ms ohne laufende Kosten für externe Vektordatenbanken.\n' +
          '5. **WCAG 2.2 AA & European Accessibility Act 2026** (/de/blog/wcag-22-aa-european-accessibility-act-2026) - Praxisnahe Compliance-Anleitung für Unternehmen in der EU rund um Fokus-Management, Kontraste und CI/CD-Barrierefreiheits-Gates.\n' +
          '6. **Sub-Second Core Web Vitals & Bundle-Optimierung** (/de/blog/sub-second-cwv-bundle-optimization) - Reduktion des initialen JS von 480KB auf 98KB, Tree-Shaking, WebP/AVIF-Pipelines und INP unter 50ms.\n' +
          '7. **Shopify Liquid vs. Custom WooCommerce** (/de/blog/shopify-liquid-vs-custom-woocommerce) - Realistische E-Commerce-TCO, Conversion-Geschwindigkeit, Zahlungssicherheit und Enterprise-Checkout-Architektur.\n' +
          '8. **Client-seitige Zero-Trust-Web-Sicherheit** (/de/blog/client-side-zero-trust-security) - Frontend-Härtung mit Base64-Kontaktobfuskation gegen Scraper, strengen Content-Security-Policies und DOM-Isolation.\n' +
          '9. **Zero-Downtime-Migration von Legacy-Systemen in die Cloud** (/de/blog/legacy-migration-cloud-infrastructure) - Strukturierter Übergang alter Monolithen in hochverfügbare Cloud-Infrastruktur bei 100 % SEO-Erhalt.\n' +
          (extraLines ? `${extraLines}\n\n` : '\n') +
          `Sie können jeden Artikel direkt über die Links oben lesen, alle ${allBlogSummaries.length} Fachbeiträge auf /de/blog durchsuchen oder mir direkt Fragen dazu stellen!`
      )
    }
    return stripEmDashes(
      `In my engineering blog, I publish ${allBlogSummaries.length} architectural case studies designed for CTOs and technical leads (below are 12 flagship and recent deep-dives):\n\n` +
        '1. **Next.js 16 vs Headless WordPress vs Custom PHP** (/en/blog/nextjs-vs-headless-wordpress-custom-php-2026) - An objective TCO, maintenance, Core Web Vitals, and editorial workflow comparison.\n' +
        '2. **Fullstack AI Lab Architecture Deep-Dive** (/en/blog/fullstack-ai-lab-interactive-edtech-architecture) - Compiling 1,135+ MDX lessons in 90 seconds with Next.js 16 & Rust MDX-RS, WebAssembly WordPress playground, and AI interview simulator.\n' +
        '3. **Unitrition Architecture Deep-Dive** (/en/blog/unitrition-headless-food-composition-architecture) - Food Composition Calculator & EU 1169/2011 / US FDA Nutrition Label Studio on Next.js 16, Headless WordPress, Supabase & Express API (USDA/CIQUAL/OFF).\n' +
        '4. **Autonomous Hybrid RAG Architecture** (/en/blog/autonomous-hybrid-rag-architecture-browser) - Building in-browser semantic retrieval under 5ms with zero external vector database overhead.\n' +
        '5. **WCAG 2.2 AA & European Accessibility Act 2026** (/en/blog/wcag-22-aa-european-accessibility-act-2026) - The practical engineering compliance guide for EU and Spanish businesses, covering keyboard focus, contrast, and CI/CD a11y gates.\n' +
        '6. **Sub-Second Core Web Vitals & Bundle Optimization** (/en/blog/sub-second-cwv-bundle-optimization) - Strategies reducing initial JS from 480KB to 98KB, tree-shaking, WebP/AVIF pipelines, and sub-50ms INP.\n' +
        '7. **Shopify Liquid vs Custom WooCommerce** (/en/blog/shopify-liquid-vs-custom-woocommerce) - Real-world e-commerce TCO, conversion velocity, payment security, and enterprise checkout architecture.\n' +
        '8. **Client-Side Zero-Trust Web Security** (/en/blog/client-side-zero-trust-security) - Frontend hardening: Base64 obfuscation against scrapers, strict Content Security Policies, and DOM isolation.\n' +
        '9. **Zero-Downtime Legacy System Migration to Cloud** (/en/blog/legacy-migration-cloud-infrastructure) - Transitioning legacy monoliths to high-availability cloud infrastructure with dual-write replication and 100% SEO preservation.\n' +
        (extraLines ? `${extraLines}\n\n` : '\n') +
        `You can read the full articles via the direct links above, explore all ${allBlogSummaries.length} articles at /en/blog, or ask me any question about these topics!`
    )
  }

  if (isPersonalProjectsQuery(trimmed)) {
    if (lang === 'ua') {
      return stripEmDashes(
        'Мої власні авторські розробки (Personal Flagship Products), де я виступаю архітектором, Product Owner та Lead Fullstack інженером:\n\n' +
          `1. **Next.js 16 & Hybrid RAG Portfolio Platform** (yusupovartur.com) - Enterprise fullstack-платформа на Next.js 16 App Router, React 19 Server Components, TypeScript 6 та кастомному автономному AI Hybrid RAG двигуні, що індексує ${SITE_STATS.projectsCount} проєктів та ${SITE_STATS.blogPostsCount} інженерних статей на ${SITE_STATS.staticPagesCount} статичних сторінках (${SITE_STATS.localizedUrlsCount} локалізованих URL EN/UA/ES/DE) із HSTS та WCAG 2.2 AA.\n` +
          '2. **Unitrition** (unitrition.info) - Калькулятор харчового складу, конструктор раціонів та студія етикеток EU 1169/2011 / US FDA для 11 дієтичних фреймворків на базі Headless WordPress, Next.js 16, Supabase, IndexedDB та Express API (USDA/CIQUAL/OFF).\n' +
          '3. **LaboralCV España** (laboralcv.com) - Zero-Knowledge, local-first HRTech/LegalTech і ATS-студія резюме для Іспанії (5 мов, 320 SSG-сторінок, 397 тестів, 0 вразливостей) на Next.js 16.5, React 19, TypeScript 6 із клієнтською псевдонімізацією PII перед Google Gemini 2.5 Flash, 6 серверними лінійними React-PDF + DOCX, fail-closed Upstash Redis Lua, Stripe MoR, 9 калькуляторами 2026/2027 і 15 KB Chrome MV3 v1.0.3 розширенням.\n' +
          '4. **Fullstack AI Lab** (fullstackailab.com) - Інтерактивна освітня інженерна платформа для вивчення Fullstack (React 19, Next.js 16, TypeScript, WordPress core) на базі нативного Rust-компілятора MDX-RS (1 135+ уроків), симуляторів рантайму, WASM-пісочниці, генератора аудіопідкастів для Google NotebookLM та гейміфікації на Supabase.\n' +
          '5. **My React Portfolio Website** - Високопродуктивний односторінковий застосунок-портфоліо на React 19, TypeScript, Tailwind CSS v4 та 4-мовній i18n екосистемі з Vitest TDD.\n\n' +
          'Нижче доступні картки цих проєктів із прямим переходом до кейсів:'
      )
    }
    if (lang === 'es') {
      return stripEmDashes(
        'Mis proyectos propios destacados (Personal Flagship Products), donde actúo como arquitecto, Product Owner y Lead Fullstack Engineer:\n\n' +
          `1. **Next.js 16 & Hybrid RAG Portfolio Platform** (yusupovartur.com) - Plataforma fullstack empresarial con Next.js 16 App Router, React 19 Server Components, TypeScript 6 y motor propio Hybrid RAG que indexa ${SITE_STATS.projectsCount} proyectos y ${SITE_STATS.blogPostsCount} artículos técnicos en ${SITE_STATS.staticPagesCount} páginas estáticas (${SITE_STATS.localizedUrlsCount} URLs localizadas EN/UA/ES/DE) con HSTS y WCAG 2.2 AA.\n` +
          '2. **Unitrition** (unitrition.info) - Calculadora de composición alimentaria, constructor de comidas y estudio de etiquetas UE 1169/2011 y FDA para 11 marcos dietéticos con Headless WordPress, Next.js 16, Supabase, IndexedDB y API Express (USDA/CIQUAL/OFF).\n' +
          '3. **LaboralCV España** (laboralcv.com) - Ecosistema HRTech/LegalTech Zero-Knowledge y estudio de CV ATS para España (5 idiomas, 320 páginas SSG, 397 tests, 0 vulnerabilidades) en Next.js 16.5, React 19 y TypeScript 6 con seudonimización PII antes de Google Gemini 2.5 Flash, 6 plantillas PDF monocolumna en servidor + DOCX, Upstash Redis Lua fail-closed, Stripe MoR, 9 calculadoras 2026/2027 y extensión Chrome MV3 v1.0.3 de 15 KB.\n' +
          '4. **Fullstack AI Lab** (fullstackailab.com) - Plataforma educativa interactiva de ingeniería Fullstack (React 19, Next.js 16, TypeScript, WordPress core) impulsada por compilación Rust MDX-RS (1.135+ lecciones), simuladores de ejecución, sandbox WASM, generador de podcasts para Google NotebookLM y gamificación en Supabase.\n' +
          '5. **My React Portfolio Website** - Aplicación SPA de alto rendimiento desarrollada con React 19, TypeScript, Tailwind CSS v4 y sistema i18n cuatrilingüe con pruebas Vitest.\n\n' +
          'A continuación puedes explorar las tarjetas de estos proyectos:'
      )
    }
    if (lang === 'de') {
      return stripEmDashes(
        'Meine eigenen Flagship-Produkte (Personal Flagship Products), bei denen ich als Architekt, Product Owner und Lead Fullstack Engineer verantwortlich bin:\n\n' +
          `1. **Next.js 16 & Hybrid RAG Portfolio Platform** (yusupovartur.com) - Enterprise-Fullstack-Plattform mit Next.js 16 App Router, React 19 Server Components, TypeScript 6 und einer eigenen autonomen Hybrid-RAG-Engine, die ${SITE_STATS.projectsCount} Fallstudien und ${SITE_STATS.blogPostsCount} Fachartikel auf ${SITE_STATS.staticPagesCount} statischen Seiten (${SITE_STATS.localizedUrlsCount} lokalisierte URLs EN/UA/ES/DE) inklusive HSTS und WCAG 2.2 AA indexiert.\n` +
          '2. **Unitrition** (unitrition.info) - Nährwertrechner, Mahlzeiten-Konfigurator und EU-1169/2011-/US-FDA-Etiketten-Studio für 11 Ernährungsmodelle mit Headless WordPress, Next.js 16 App Router, Supabase, IndexedDB und Express-API (USDA/CIQUAL/OFF).\n' +
          '3. **LaboralCV España** (laboralcv.com) - Zero-Knowledge-, Local-First-HRTech/LegalTech- & ATS-CV-Studio für Spanien (5 Sprachen, 320 SSG-Seiten, 397 Tests, 0 Schwachstellen) auf Next.js 16.5, React 19 und TypeScript 6 mit Client-PII-Pseudonymisierung vor Google Gemini 2.5 Flash, 6 serverseitigen linearen React-PDF-Vorlagen + DOCX, Fail-Closed-Upstash-Redis-Lua, Stripe MoR, 9 Spanien-Rechnern 2026/2027 und 15-KB-Chrome-MV3-Erweiterung v1.0.3.\n' +
          '4. **Fullstack AI Lab** (fullstackailab.com) - Interaktive Engineering-Lernplattform für Fullstack-Entwicklung (React 19, Next.js 16, TypeScript, WordPress Core) auf Basis von nativer Rust MDX-RS-Kompilierung (1.135+ Lektionen), Laufzeit-Simulatoren, In-Browser-WASM-Sandbox, Google NotebookLM Audio-Prompt-Generator und Supabase-Gamification.\n' +
          '5. **My React Portfolio Website** - Performante Single-Page-Portfolio-Applikation auf Basis von React 19, TypeScript, Tailwind CSS v4 und 4-sprachiger i18n-Architektur mit Vitest-Specs.\n\n' +
          'Nachfolgend können Sie die Fallstudienkarten direkt erkunden:'
      )
    }
    return stripEmDashes(
      'My personal flagship products where I act as Architect, Product Owner, and Lead Fullstack Engineer:\n\n' +
        `1. **Next.js 16 & Hybrid RAG Portfolio Platform** (yusupovartur.com) - Enterprise fullstack platform with Next.js 16 App Router, React 19 Server Components, TypeScript 6, and a custom autonomous Hybrid RAG engine indexing ${SITE_STATS.projectsCount} case studies and ${SITE_STATS.blogPostsCount} articles across ${SITE_STATS.staticPagesCount} static pages (${SITE_STATS.localizedUrlsCount} localized URLs EN/UA/ES/DE) with HSTS and WCAG 2.2 AA.\n` +
        '2. **Unitrition** (unitrition.info) - Food composition calculator, meal builder & EU 1169/2011 / US FDA nutrition label studio supporting 11 balanced dietary frameworks, built with Headless WordPress, Next.js 16 App Router, Supabase, local-first IndexedDB, and Express API (USDA/CIQUAL/OFF).\n' +
        '3. **LaboralCV España** (laboralcv.com) - Zero-Knowledge, local-first HRTech/LegalTech & ATS CV studio for Spain (5 locales, 320 SSG pages, 397 tests, 0 prod vulnerabilities) built with Next.js 16.5, React 19, TypeScript 6, client PII pseudonymization before Google Gemini 2.5 Flash, 6 server-side linear React-PDF templates + DOCX, fail-closed Upstash Redis Lua, Stripe MoR, 9 Spain 2026/2027 calculators, and 15 KB Chrome MV3 v1.0.3 extension.\n' +
        '4. **Fullstack AI Lab** (fullstackailab.com) - Interactive engineering educational platform for Fullstack mastery (React 19, Next.js 16, TypeScript, WordPress core internals) powered by native Rust MDX-RS compilation (1,135+ lessons), runtime simulators, in-browser WASM playground, Google NotebookLM audio prompt engine, and Supabase gamification.\n' +
        '5. **My React Portfolio Website** - High-performance single-page portfolio application built with React 19, TypeScript, Tailwind CSS v4, and 4-language i18n backed by Vitest specs.\n\n' +
        'Explore the case study cards below:'
    )
  }

  if (isBestProjectsQuery(trimmed)) {
    if (lang === 'ua') {
      return stripEmDashes(
        'Ось добірка моїх провідних проєктів, згрупованих за ключовими технологічними стеками (перші та найсильніші приклади з кожного напрямку):\n\n' +
          '- **Next.js 16 & Full-Stack**:\n' +
          `  - **Next.js 16 & Hybrid RAG Portfolio Platform** - корпоративна fullstack-платформа з автономним Hybrid RAG AI-асистентом на ${SITE_STATS.projectsCount} кейсів і ${SITE_STATS.blogPostsCount} статей (${SITE_STATS.staticPagesCount} статичних сторінок).\n` +
          '  - **Fullstack AI Lab** - інтерактивна інженерна освітня екосистема на 1 135+ MDX-уроків із Rust MDX-RS, симулятором аварій та NotebookLM AI.\n' +
          '  - **Unitrition** - калькулятор харчового складу та студія етикеток EU/FDA на Next.js 16 App Router, Headless WP, Supabase, IndexedDB та Express API.\n' +
          '- **Custom WordPress & Enterprise**:\n' +
          '  - **IT-Magic** - enterprise-портал для провідного AWS Advanced Consulting Partner із кастомною темою, Schema.org та топовими позиціями в Google.\n' +
          '- **React 19 & Web Apps**:\n' +
          '  - **My React Portfolio Website** - сучасний PWA-застосунок на React 19 із View Transitions API та TDD тест-сьютом.\n' +
          '- **Shopify & E-Commerce**:\n' +
          '  - **Kidzely** - міжнародний магазин дитячих товарів із оптимізованим чекаутом і мобільним UX.\n\n' +
          'Нижче наведені інтерактивні картки найкращих проєктів із прямим доступом до детальних кейсів та живих демо:'
      )
    }
    if (lang === 'es') {
      return stripEmDashes(
        'A continuación presento una selección de mis mejores proyectos organizados por tecnologías clave (los ejemplos destacados de cada categoría):\n\n' +
          '- **Next.js 16 y Full-Stack**:\n' +
          `  - **Next.js 16 & Hybrid RAG Portfolio Platform** - Plataforma fullstack empresarial con motor propio Hybrid RAG, ${SITE_STATS.staticPagesCount} páginas estáticas y ${SITE_STATS.localizedUrlsCount} URLs localizadas.\n` +
          '  - **Fullstack AI Lab** - Ecosistema educativo interactivo con 1.135+ lecciones MDX en Rust MDX-RS, simulador de fallos y NotebookLM AI.\n' +
          '  - **Unitrition** - Calculadora de composición alimentaria y estudio de etiquetas UE/FDA con Next.js 16 App Router, Headless WP, Supabase, IndexedDB y API Express.\n' +
          '- **WordPress a medida y Enterprise**:\n' +
          '  - **IT-Magic** - Portal corporativo para socio consultor de AWS con tema PHP personalizado y optimización SEO técnica.\n' +
          '- **React 19 y Aplicaciones Web**:\n' +
          '  - **My React Portfolio Website** - Aplicación SPA/PWA de alto rendimiento con React 19, View Transitions API y pruebas TDD.\n' +
          '- **Shopify y E-Commerce**:\n' +
          '  - **Kidzely** - Tienda de comercio electrónico internacional con checkout optimizado.\n\n' +
          'Descubre las tarjetas interactivas de los proyectos destacados a continuación:'
      )
    }
    if (lang === 'de') {
      return stripEmDashes(
        'Hier ist eine kuratierte Auswahl meiner wichtigsten Flagship-Projekte, geordnet nach den zentralen Technologie-Stacks:\n\n' +
          '- **Next.js 16 & Full-Stack**:\n' +
          `  - **Next.js 16 & Hybrid RAG Portfolio Platform** - Enterprise-Fullstack-Plattform mit autonomer Hybrid-RAG-Engine, ${SITE_STATS.staticPagesCount} statischen Seiten (${SITE_STATS.localizedUrlsCount} URLs) und WCAG 2.2 AA.\n` +
          '  - **Fullstack AI Lab** - Interaktive Engineering-Lernplattform mit 1.135+ MDX-Lektionen über Rust MDX-RS, Laufzeit-Simulatoren und NotebookLM AI.\n' +
          '  - **Unitrition** - Nährwertrechner & EU/FDA-Etiketten-Studio mit Next.js 16 App Router, Headless WordPress, Supabase, IndexedDB und Express-API.\n' +
          '- **Custom WordPress & Enterprise**:\n' +
          '  - **IT-Magic** - Enterprise-Cloud-Consulting-Plattform für einen AWS Advanced Partner mit maßgeschneidertem PHP-Theme und Top-Rankings.\n' +
          '- **React 19 & Web-Apps**:\n' +
          '  - **My React Portfolio Website** - Performante SPA/PWA auf Basis von React 19, TypeScript, View Transitions API und Vitest-Specs.\n' +
          '- **Shopify & E-Commerce**:\n' +
          '  - **Kidzely** - Internationaler Onlineshop mit optimiertem Checkout und mobiler UX.\n\n' +
          'Entdecken Sie die interaktiven Fallstudienkarten direkt unten:'
      )
    }
    return stripEmDashes(
      'Here is a curated showcase of my top flagship projects across the primary technology stacks (the leading examples from each category):\n\n' +
        '- **Next.js 16 & Full-Stack**:\n' +
        `  - **Next.js 16 & Hybrid RAG Portfolio Platform** - Enterprise fullstack platform with an autonomous Hybrid RAG engine, ${SITE_STATS.staticPagesCount} static pages (${SITE_STATS.localizedUrlsCount} localized URLs), and WCAG 2.2 AA compliance.\n` +
        '  - **Fullstack AI Lab** - Interactive engineering educational ecosystem with 1,135+ MDX lessons compiled via Rust MDX-RS, outage simulators, and NotebookLM AI.\n' +
        '  - **Unitrition** - Food composition calculator & EU/FDA nutrition label studio built with Next.js 16 App Router, Headless WordPress, Supabase, IndexedDB, and Express API.\n' +
        '- **Custom WordPress & Enterprise**:\n' +
        '  - **IT-Magic** - Enterprise cloud consulting platform for an AWS Advanced Partner with bespoke PHP theme and top Google rankings.\n' +
        '- **React 19 & Modern Web Apps**:\n' +
        '  - **My React Portfolio Website** - High-performance SPA/PWA built with React 19, TypeScript, View Transitions API, and Vitest specs.\n' +
        '- **Shopify & E-Commerce**:\n' +
        '  - **Kidzely** - International e-commerce store with optimized checkout and mobile UX.\n\n' +
        'Explore the interactive case study cards below:'
    )
  }

  if (isTechSpecializationQuery(trimmed)) {
    const techFaq = FAQ[1]
    if (lang === 'ua' && techFaq?.answerUa) {
      return stripEmDashes(techFaq.answerUa)
    }
    if (lang === 'es' && techFaq?.answerEs) {
      return stripEmDashes(techFaq.answerEs)
    }
    if (lang === 'de' && techFaq?.answerDe) {
      return stripEmDashes(techFaq.answerDe)
    }
    if (techFaq?.answer) {
      return stripEmDashes(techFaq.answer)
    }
  }

  // 3. Blog post context or specific article query match
  const resolvedBlog = resolveBlogFromQueryOrContext(trimmed, options)
  if (resolvedBlog) {
    return stripEmDashes(formatBlogPostDetails(resolvedBlog, lang))
  }

  // 4. Resolve target project from query, options, or conversational history
  const resolvedEntry = resolveTargetProject(trimmed, options)
  const matchedProject = resolvedEntry?.project

  const isGeneralProfileOrServiceQuestion =
    /(who is artur|about yourself|quien es artur|хто такий артур|wer ist artur|ueber dich|uber dich|how many years|скільки років|cuantos anos|wie viele jahre|where are you located|де ви знаходитесь|donde estas|wo ist dein standort|wo befindest|services|rates|cost|послуги|ціни|precio|leistungen|dienstleistungen|preise|kosten|beauftragen)/i.test(
      lower,
    )

  if (matchedProject && !isGeneralProfileOrServiceQuestion) {
    if (/(tech\s*stack|technologies|\bstack\b|used|built with|tecnolog|стек|технолог|verwendet|gebaut mit)/i.test(lower)) {
      return stripEmDashes(formatProjectStack(matchedProject, lang))
    }
    if (
      /(feature|main features|functionality|funciones|caracteristicas|фіч|функці|можливост|возможност|особенност|funktionen|funktion|eigenschaften)/i.test(
        lower,
      )
    ) {
      return stripEmDashes(formatProjectFeatures(matchedProject, lang))
    }
    if (
      /(architect|arquitectura|архітектур|архитектур|challenge|solution|case study|how it works|как устроен|як влаштован|architektur|herausforderung|losung|loesung|fallstudie|wie es funktioniert)/i.test(
        lower,
      )
    ) {
      return stripEmDashes(formatProjectArchitecture(matchedProject, lang))
    }
    return stripEmDashes(formatProjectOverview(matchedProject, lang))
  }

  // 5. Category & Technology Showcase (e.g. Shopify, AWS, WordPress, Next.js)
  const categoryShowcase = resolveCategoryOrTechShowcase(trimmed, lang)
  if (categoryShowcase) {
    return stripEmDashes(categoryShowcase.answer)
  }

  // 6. General FAQ keyword matching with word boundaries
  for (const item of FAQ) {
    if (item.keywords.some((kw) => matchesFaqKeyword(lower, kw))) {
      return stripEmDashes(getBotAnswer(trimmed, lang))
    }
  }

  // 7. Hybrid RAG BM25 retrieval across all 290 knowledge chunks
  const retrieved = retrieveKnowledge(trimmed, {
    currentProjectSlug: resolvedEntry?.slug || options.projectSlug,
    topK: 2,
  })

  if (retrieved.length > 0) {
    const top = retrieved[0].chunk
    if (top.type === 'project' && top.slug) {
      const proj = PROJECT_BY_SLUG.get(top.slug.toLowerCase())?.project
      if (proj) {
        return stripEmDashes(formatProjectOverview(proj, lang))
      }
    }
    if (top.type === 'blog' && top.slug) {
      const blog = getBlogSummaryBySlug(top.slug)
      if (blog) {
        return stripEmDashes(formatBlogPostDetails(blog, lang))
      }
    }
    const text =
      lang === 'de' && top.contentDe
        ? top.contentDe
        : lang === 'es' && top.contentEs
          ? top.contentEs
          : lang === 'ua' && top.contentUa
            ? top.contentUa
            : top.content
    return stripEmDashes(text)
  }

  return stripEmDashes(getBotAnswer(trimmed, lang))
}

export function getRagSourceLabel(
  query: string,
  options: LocalSynthesisOptions = {},
): string {
  const lang = resolveResponseLanguage(query, options.locale)

  if (isStackComparisonQuery(query)) {
    return 'Hybrid RAG · Architecture Comparison Matrix'
  }

  if (isEstimateOrCalculatorQuery(query)) {
    return 'Hybrid RAG · Timeline & Scope Estimator'
  }

  if (isBlogArticlesQuery(query)) {
    return 'Hybrid RAG · Technical Engineering Blog'
  }

  if (isPersonalProjectsQuery(query)) {
    return 'Hybrid RAG · Personal Flagship Products'
  }

  if (isTechSpecializationQuery(query)) {
    return 'Hybrid RAG · Core Tech Stack & Flagship Products'
  }

  if (isAiWorkflowOrSddQuery(query)) {
    return 'Hybrid RAG · AI-Harness, SDD & TDD Methodology'
  }

  if (isBestProjectsQuery(query)) {
    return 'Hybrid RAG · Best Flagship Projects Showcase'
  }

  const resolvedBlog = resolveBlogFromQueryOrContext(query, options)
  if (resolvedBlog) {
    const blogTitle = getBlogSummaryTitle(resolvedBlog, lang)
    return `Hybrid RAG · ${stripEmDashes(blogTitle)} (Article)`
  }

  const resolved = resolveTargetProject(query, options)
  if (resolved) {
    return `Hybrid RAG · ${stripEmDashes(resolved.project.title)} Case Study`
  }

  const categoryShowcase = resolveCategoryOrTechShowcase(query, lang)
  if (categoryShowcase) {
    return `Hybrid RAG · ${categoryShowcase.category} Showcase`
  }

  if (options.projectTitle) {
    return `Hybrid RAG · ${stripEmDashes(options.projectTitle)} Case Study`
  }

  return `Hybrid RAG · ${SITE_STATS.projectsCount}-Project Knowledge Base`
}

export interface ChatProjectCardItem {
  slug: string
  title: string
  description: string
  image: string
  category: string
  liveUrl?: string
  githubUrl?: string
  isPersonal?: boolean
}

function toProjectCardItem(
  slug: string,
  project: Project,
  lang: 'en' | 'ua' | 'es' | 'de',
): ChatProjectCardItem {
  const rawDesc =
    lang === 'de' && project.descriptionDe
      ? project.descriptionDe
      : lang === 'es' && project.descriptionEs
        ? project.descriptionEs
        : lang === 'ua' && project.descriptionUa
          ? project.descriptionUa
          : project.description

  return {
    slug,
    title: stripEmDashes(project.title),
    description: stripEmDashes(rawDesc),
    image: project.image,
    category: project.category?.[0] || 'Web Development',
    liveUrl: project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : undefined,
    githubUrl: project.githubUrl && project.githubUrl !== '#' ? project.githubUrl : undefined,
    isPersonal: Boolean(project.isPersonal),
  }
}

export function getRelevantProjectCards(
  query: string,
  options: LocalSynthesisOptions = {},
): ChatProjectCardItem[] {
  const trimmed = query ? query.trim() : ''
  if (!trimmed) return []

  const lower = foldForSearch(trimmed)
  const lang = resolveResponseLanguage(trimmed, options.locale)

  if (isAiWorkflowOrSddQuery(trimmed)) {
    const aiFlagshipSlugs = ['fullstack-ai-lab', 'yusupovartur-nextjs-portfolio']
    const cards: ChatProjectCardItem[] = []
    for (const slug of aiFlagshipSlugs) {
      const entry = PROJECT_BY_SLUG.get(slug)
      if (entry) {
        cards.push(toProjectCardItem(entry.slug, entry.project, lang))
      }
    }
    return cards
  }

  const isGeneralProfileOrServiceQuestion =
    /(who is artur|about yourself|quien es artur|хто такий артур|wer ist artur|ueber dich|uber dich|how many years|скільки років|cuantos anos|wie viele jahre|where are you located|де ви знаходитесь|donde estas|wo ist dein standort|wo befindest|services|rates|cost|hire|послуги|ціни|precio|contratar|leistungen|dienstleistungen|preise|kosten|beauftragen|seo|english|englisch|motivat|motiviert)/i.test(
      lower,
    )

  if (isGeneralProfileOrServiceQuestion) {
    return []
  }

  // 1. Check if user is asking for personal flagship products or general technology specialization
  if (isPersonalProjectsQuery(trimmed) || isTechSpecializationQuery(trimmed)) {
    const personalSlugs = [
      'yusupovartur-nextjs-portfolio',
      'unitrition',
      'laboralcv-espana',
      'fullstack-ai-lab',
      'webart-react-portfolio',
    ]
    const cards: ChatProjectCardItem[] = []
    for (const slug of personalSlugs) {
      const entry = PROJECT_BY_SLUG.get(slug)
      if (entry) {
        cards.push(toProjectCardItem(entry.slug, entry.project, lang))
      }
    }
    return cards
  }

  // 2. Check if user is asking for best / top projects categorized by technology
  if (isBestProjectsQuery(trimmed)) {
    const bestSlugs = [
      'yusupovartur-nextjs-portfolio',
      'unitrition',
      'laboralcv-espana',
      'fullstack-ai-lab',
      'it-magic',
      'kidzely',
    ]
    const cards: ChatProjectCardItem[] = []
    for (const slug of bestSlugs) {
      const entry = PROJECT_BY_SLUG.get(slug)
      if (entry) {
        cards.push(toProjectCardItem(entry.slug, entry.project, lang))
      }
    }
    return cards
  }

  // 3. Check if query matches a blog article that has applied project references
  const resolvedBlog = resolveBlogFromQueryOrContext(trimmed, options)
  if (resolvedBlog?.appliedProjects && resolvedBlog.appliedProjects.length > 0) {
    const cards: ChatProjectCardItem[] = []
    for (const ref of resolvedBlog.appliedProjects) {
      const entry = PROJECT_BY_SLUG.get(ref.slug.toLowerCase())
      if (entry) {
        cards.push(toProjectCardItem(entry.slug, entry.project, lang))
      }
    }
    if (cards.length > 0) return cards
  }

  // 4. Category & Technology Showcase (Shopify, AWS, WordPress, Next.js)
  const categoryShowcase = resolveCategoryOrTechShowcase(trimmed, lang)
  if (categoryShowcase?.projectSlugs) {
    const cards: ChatProjectCardItem[] = []
    for (const slug of categoryShowcase.projectSlugs) {
      const entry = PROJECT_BY_SLUG.get(slug.toLowerCase())
      if (entry) {
        cards.push(toProjectCardItem(entry.slug, entry.project, lang))
      }
    }
    if (cards.length > 0) return cards
  }

  // 5. Check if query mentions a specific project (including typo-tolerant match) or has active context
  const resolved = resolveTargetProject(trimmed, options)
  if (resolved) {
    return [toProjectCardItem(resolved.slug, resolved.project, lang)]
  }

  // 6. Check if user is asking to see completed projects / portfolio / work examples
  const isProjectsShowcaseQuery =
    /(projects|tell me about your work|completed|show me.*project|portfolio|проєкт|портфоліо|проект|портфолио|proyectos|portafolio|trabajo|projekte|erzaehl.*arbeit|erzahl.*arbeit|abgeschlossen|zeig.*projekt|arbeitsproben)/i.test(
      lower,
    )

  if (isProjectsShowcaseQuery) {
    const flagshipSlugs = [
      'yusupovartur-nextjs-portfolio',
      'unitrition',
      'laboralcv-espana',
      'fullstack-ai-lab',
      'it-magic',
    ]
    const cards: ChatProjectCardItem[] = []
    for (const slug of flagshipSlugs) {
      const entry = PROJECT_BY_SLUG.get(slug)
      if (entry) {
        cards.push(toProjectCardItem(entry.slug, entry.project, lang))
      }
    }
    return cards
  }

  // 7. Check high-confidence BM25 project matches for domain queries (e.g. "AWS", "Shopify")
  const isExplicitlyAskingForBasicLearningApp =
    /(todo|to-do|calculator|quiz|cost accounting|date|list users)/i.test(lower)

  const retrieved = retrieveKnowledge(trimmed, { topK: 2 })
  const seenSlugs = new Set<string>()
  const matchedCards: ChatProjectCardItem[] = []
  for (const r of retrieved) {
    if (
      r.chunk.type === 'project' &&
      r.chunk.slug &&
      r.score >= 3.0 &&
      !seenSlugs.has(r.chunk.slug) &&
      (isExplicitlyAskingForBasicLearningApp || !BASIC_LEARNING_SLUGS.has(r.chunk.slug))
    ) {
      const entry = PROJECT_BY_SLUG.get(r.chunk.slug.toLowerCase())
      if (entry) {
        seenSlugs.add(entry.slug)
        matchedCards.push(toProjectCardItem(entry.slug, entry.project, lang))
      }
    }
  }

  return matchedCards
}

/**
 * Generates 3 contextual follow-up prompt suggestions tailored to the current conversation state.
 */
export function getContextualFollowUps(
  query: string,
  options: LocalSynthesisOptions = {},
): string[] {
  const trimmed = query ? query.trim() : ''
  const lower = foldForSearch(trimmed)
  const lang = resolveResponseLanguage(trimmed, options.locale)
  const answeredSet = new Set(
    (options.answeredQuestions || []).map((q) => foldForSearch(q)),
  )
  answeredSet.add(lower)

  // Follow-ups for blog articles
  const resolvedBlog = resolveBlogFromQueryOrContext(trimmed, options)
  if (resolvedBlog) {
    const candidates =
      lang === 'ua'
        ? [
            'Які ще архітектурні статті є в блозі?',
            'Як влаштована архітектура Next.js 16 Portfolio Platform?',
            'Скільки часу займе розробка? / Калькулятор',
          ]
        : lang === 'es'
          ? [
              '¿Qué otros artículos arquitectónicos hay en el blog?',
              '¿Cómo está estructurada la plataforma Next.js 16?',
              '¿Cuánto tiempo tardaría el desarrollo? / Calculadora',
            ]
          : lang === 'de'
            ? [
                'Welche weiteren Architektur-Artikel gibt es im Blog?',
                'Wie ist die Next.js 16 Portfolio Platform aufgebaut?',
                'Wie lange dauert die Entwicklung? / Kalkulator',
              ]
            : [
                'What other architectural articles are in the blog?',
                'How is Next.js 16 Portfolio Platform architected?',
                'Estimate timeline for my project / Calculator',
              ]
    return candidates.filter((q) => !answeredSet.has(foldForSearch(q))).slice(0, 3)
  }

  const resolved = resolveTargetProject(trimmed, options)
  if (resolved) {
    const title = stripEmDashes(resolved.project.title)
    const askedStack = /(tech\s*stack|technologies|\bstack\b|used|built with|tecnolog|стек|технолог|verwendet|gebaut mit)/i.test(lower)
    const askedArch = /(architect|arquitectura|архітектур|архитектур|challenge|solution|architektur|herausforderung|losung|loesung)/i.test(lower)
    const askedFeatures = /(feature|main features|functionality|funciones|caracteristicas|фіч|функці|funktionen|funktion|eigenschaften)/i.test(lower)

    const candidates: Array<{ skip: boolean; text: string }> =
      lang === 'ua'
        ? [
            { skip: askedStack, text: `Який стек технологій використано в ${title}?` },
            { skip: askedArch, text: `Яка архітектура та рішення в ${title}?` },
            { skip: askedFeatures, text: `Які основні функції має ${title}?` },
            { skip: false, text: 'Які проєкти ви створили? / Портфоліо' },
          ]
        : lang === 'es'
          ? [
              { skip: askedStack, text: `¿Qué stack tecnológico se usó en ${title}?` },
              { skip: askedArch, text: `¿Cuál es la arquitectura de ${title}?` },
              { skip: askedFeatures, text: `¿Cuáles son las funciones principales de ${title}?` },
              { skip: false, text: '¿Qué proyectos has completado? / Cuéntame sobre tu trabajo' },
            ]
          : lang === 'de'
            ? [
                { skip: askedStack, text: `Welcher Technologie-Stack wurde in ${title} verwendet?` },
                { skip: askedArch, text: `Wie sieht die Architektur von ${title} aus?` },
                { skip: askedFeatures, text: `Was sind die Hauptfunktionen von ${title}?` },
                { skip: false, text: 'Welche Projekte hast du umgesetzt? / Erzähl mir von deiner Arbeit' },
              ]
            : [
                { skip: askedStack, text: `What tech stack was used in ${title}?` },
                { skip: askedArch, text: `How is ${title} architected?` },
                { skip: askedFeatures, text: `What are the key features of ${title}?` },
                { skip: false, text: 'What projects have you completed? / Tell me about your work' },
              ]

    return candidates
      .filter((c) => !c.skip && !answeredSet.has(foldForSearch(c.text)))
      .map((c) => c.text)
      .slice(0, 3)
  }

  if (isAiWorkflowOrSddQuery(trimmed)) {
    const aiFollowUps =
      lang === 'ua'
        ? [
            'Як покроково працює ваш процес Spec-Driven (SDD) та TDD?',
            'У яких технологіях ви спеціалізуєтесь?',
            'Розкажи про архітектуру Fullstack AI Lab',
          ]
        : lang === 'es'
          ? [
              '¿Cómo funciona paso a paso tu proceso Spec-Driven (SDD) y TDD?',
              '¿En qué tecnologías te especializas?',
              'Háblame de la arquitectura de Fullstack AI Lab',
            ]
          : lang === 'de'
            ? [
                'Wie funktioniert dein Spec-Driven (SDD) & TDD-Prozess Schritt für Schritt?',
                'Auf welche Technologien bist du spezialisiert?',
                'Erzähl mir von der Fullstack AI Lab Architektur',
              ]
            : [
                'How does your Spec-Driven (SDD) & TDD process work step by step?',
                'What technologies do you specialize in?',
                'Tell me about Fullstack AI Lab architecture',
              ]
    return aiFollowUps.filter((q) => !answeredSet.has(foldForSearch(q))).slice(0, 3)
  }

  if (
    isPersonalProjectsQuery(trimmed) ||
    isBestProjectsQuery(trimmed) ||
    isTechSpecializationQuery(trimmed)
  ) {
    const flagshipFollowUps =
      lang === 'ua'
        ? [
            'Розкажи про архітектуру Fullstack AI Lab',
            'Який стек технологій використано в Unitrition?',
            'Як влаштована архітектура Next.js 16 Portfolio Platform?',
          ]
        : lang === 'es'
          ? [
              'Háblame de la arquitectura de Fullstack AI Lab',
              '¿Qué stack tecnológico se usó en Unitrition?',
              '¿Cómo está estructurada la plataforma Next.js 16?',
            ]
          : lang === 'de'
            ? [
                'Erzähl mir von der Fullstack AI Lab Architektur',
                'Welcher Technologie-Stack wurde in Unitrition verwendet?',
                'Wie ist die Next.js 16 Portfolio Platform aufgebaut?',
              ]
            : [
                'Tell me about Fullstack AI Lab architecture',
                'What tech stack was used in Unitrition?',
                'How is Next.js 16 Portfolio Platform architected?',
              ]
    return flagshipFollowUps.filter((q) => !answeredSet.has(foldForSearch(q))).slice(0, 3)
  }

  const isProjectsShowcaseQuery =
    /(projects|tell me about your work|completed|show me.*project|portfolio|проєкт|портфоліо|проект|портфолио|proyectos|portafolio|trabajo|projekte|erzaehl.*arbeit|erzahl.*arbeit|abgeschlossen|zeig.*projekt|arbeitsproben)/i.test(
      lower,
    )

  if (isProjectsShowcaseQuery) {
    const showcaseFollowUps =
      lang === 'ua'
        ? [
            'Яка архітектура та рішення в IT-Magic?',
            'Який стек технологій використано в Unitrition?',
            'Які послуги ви надаєте? / Чи можна вас найняти?',
          ]
        : lang === 'es'
          ? [
              '¿Cuál es la arquitectura de IT-Magic?',
              '¿Qué stack tecnológico se usó en Unitrition?',
              '¿Qué servicios ofreces? / ¿Puedo contratarte?',
            ]
          : lang === 'de'
            ? [
                'Wie sieht die Architektur von IT-Magic aus?',
                'Welcher Technologie-Stack wurde in Unitrition verwendet?',
                'Welche Leistungen bietest du an? / Kann ich dich beauftragen?',
              ]
            : [
                'How is IT-Magic architected?',
                'What tech stack was used in Unitrition?',
                'What are your rates and how to hire you?',
              ]
    return showcaseFollowUps.filter((q) => !answeredSet.has(foldForSearch(q))).slice(0, 3)
  }

  if (isStackComparisonQuery(trimmed)) {
    const stackFollowUps =
      lang === 'ua'
        ? [
            'Скільки часу займе розробка? / Калькулятор',
            'Який стек технологій використано в Unitrition?',
            'Які ваші розцінки та як вас найняти?',
          ]
        : lang === 'es'
          ? [
              '¿Cuánto tiempo tardaría el desarrollo? / Calculadora',
              '¿Qué stack tecnológico se usó en Unitrition?',
              '¿Cuáles son tus tarifas y cómo contratarte?',
            ]
          : lang === 'de'
            ? [
                'Wie lange dauert die Entwicklung? / Kalkulator',
                'Welcher Technologie-Stack wurde in Unitrition verwendet?',
                'Wie sind deine Konditionen und wie kann ich dich beauftragen?',
              ]
            : [
                'Estimate timeline for my project / Calculator',
                'What tech stack was used in Unitrition?',
                'What are your rates and how to hire you?',
              ]
    return stackFollowUps.filter((q) => !answeredSet.has(foldForSearch(q))).slice(0, 3)
  }

  if (isEstimateOrCalculatorQuery(trimmed)) {
    const estimateFollowUps =
      lang === 'ua'
        ? [
            'WordPress чи Next.js: порівняння стеків',
            'Які проєкти ви створили? / Портфоліо',
            'Чи можна вас найняти? / Контакти',
          ]
        : lang === 'es'
          ? [
              'WordPress vs Next.js: comparativa de stacks',
              '¿Qué proyectos has completado? / Portafolio',
              '¿Puedo contratarte? / Tarifas y Contacto',
            ]
          : lang === 'de'
            ? [
                'Next.js vs. Headless WordPress: Stack-Vergleich',
                'Welche Projekte hast du umgesetzt? / Portfolio',
                'Kann ich dich beauftragen? / Preise & Kontakt',
              ]
            : [
                'Next.js vs Headless WordPress comparison',
                'What projects have you completed? / Portfolio',
                'Can I hire you? / Rates & Contacts',
              ]
    return estimateFollowUps.filter((q) => !answeredSet.has(foldForSearch(q))).slice(0, 3)
  }

  if (isBlogArticlesQuery(trimmed)) {
    const blogFollowUps =
      lang === 'ua'
        ? [
            'Як працює автономний Hybrid RAG у браузері?',
            'WordPress чи Next.js: порівняння стеків',
            'Скільки часу займе розробка? / Калькулятор',
          ]
        : lang === 'es'
          ? [
              '¿Cómo funciona el Hybrid RAG autónomo en cliente?',
              'WordPress vs Next.js: comparativa de stacks',
              '¿Cuánto tiempo tardaría el desarrollo? / Calculadora',
            ]
          : lang === 'de'
            ? [
                'Wie funktioniert autonomes Hybrid RAG im Browser?',
                'Next.js vs. Headless WordPress: Stack-Vergleich',
                'Wie lange dauert die Entwicklung? / Kalkulator',
              ]
            : [
                'How does in-browser Hybrid RAG work?',
                'Next.js vs Headless WordPress comparison',
                'Estimate timeline for my project / Calculator',
              ]
    return blogFollowUps.filter((q) => !answeredSet.has(foldForSearch(q))).slice(0, 3)
  }

  return FAQ.map((faq) =>
    lang === 'ua'
      ? faq.questionUa
      : lang === 'es'
        ? faq.questionEs
        : lang === 'de'
          ? faq.questionDe || faq.question
          : faq.question,
  )
    .filter((q) => !answeredSet.has(foldForSearch(q)))
    .slice(0, 3)
}



export function resolveTargetService(query: string): ServiceItem | undefined {
  const lower = foldForSearch(query || '')
  if (/(marca blanca|white.?label|partner.*agenc|partner.*agentur|para agencias|fuer agenturen|fur agenturen|subunternehmer|аутстаф|аутсорс для агенц|white label)/i.test(lower)) {
    return getServiceBySlug('white-label-agency-partner')
  }
  if (/(headless|migra.*next|migracion|wordpress.*next|umzug.*next|миграц.*next|перехід на next)/i.test(lower)) {
    return getServiceBySlug('headless-wordpress-nextjs-migration')
  }
  if (/(speed|core web vitals|cwv|pagespeed|optimiz.*velocidad|ladezeit|geschwindigkeit|прискор|ускорен|page speed|lighthouse)/i.test(lower)) {
    return getServiceBySlug('web-performance-core-web-vitals')
  }
  if (/(sevilla|seville|andalucia|desarrollo.*sevilla|webentwicklung.*sevilla|севіль)/i.test(lower)) {
    return getServiceBySlug('custom-web-development-seville')
  }
  if (/(rag|ai assistant|chatbot|asistente ia|ki[\s-]*assistent|чат.?бот|асистент для бізнесу|ai.*business|ki.*unternehmen)/i.test(lower)) {
    return getServiceBySlug('rag-ai-assistants-business')
  }
  return undefined
}
