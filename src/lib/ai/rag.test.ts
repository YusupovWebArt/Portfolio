import { describe, it, expect } from 'vitest'
import {
  retrieveKnowledge,
  formatContextForLLM,
  calculateCosineSimilarity,
  resolveProjectFromQuery,
  inferProjectFromHistory,
  getContextualFollowUps,
  isHireOrContactQuery,
  isStackComparisonQuery,
  isEstimateOrCalculatorQuery,
  isBestProjectsQuery,
  isPersonalProjectsQuery,
  isTechSpecializationQuery,
  isAiWorkflowOrSddQuery,
  isBlogArticlesQuery,
  synthesizeLocalRagAnswer,
  getRelevantProjectCards,
  getRagSourceLabel,
} from './rag'

describe('Hybrid RAG Retriever Specification (TDD)', () => {
  it('should retrieve IT-Magic and AWS projects when queried for AWS cloud migration', () => {
    const results = retrieveKnowledge('AWS cloud migration services infrastructure')

    expect(results.length).toBeGreaterThan(0)
    const topMatch = results[0]
    expect(topMatch.chunk.content.toLowerCase()).toMatch(/aws|cloud|migration/)
    expect(topMatch.score).toBeGreaterThan(0)
  })

  it('should retrieve Unitrition when queried for Next.js and Headless CMS', () => {
    const results = retrieveKnowledge('Next.js Headless CMS web app')

    expect(results.length).toBeGreaterThan(0)
    const titles = results.map((r) => r.chunk.title.toLowerCase())
    const hasNextJs = titles.some((t) => t.includes('unitrition') || t.includes('react'))
    expect(hasNextJs).toBe(true)
  })

  it('should prioritize the current project when currentProjectSlug is provided', () => {
    const results = retrieveKnowledge('How does the architecture work?', {
      currentProjectSlug: 'it-magic',
      topK: 3,
    })

    expect(results.length).toBeGreaterThan(0)
    expect(results[0].chunk.slug).toBe('it-magic')
    expect(results[0].matchReasons).toContain('active-project-context')
  })

  it('should retrieve profile bio when queried about Artur Yusupov', () => {
    const results = retrieveKnowledge('Who is Artur Yusupov and what is his experience?')

    expect(results.length).toBeGreaterThan(0)
    const hasProfile = results.some((r) => r.chunk.type === 'profile')
    expect(hasProfile).toBe(true)
  })

  it('should accurately calculate cosine similarity between two numeric vectors', () => {
    const vecA = [1, 0, 1, 0]
    const vecB = [1, 0, 1, 0]
    const vecC = [0, 1, 0, 1]

    expect(calculateCosineSimilarity(vecA, vecB)).toBeCloseTo(1.0, 5)
    expect(calculateCosineSimilarity(vecA, vecC)).toBeCloseTo(0.0, 5)
  })

  it('should format retrieved results into clean markdown context for LLM prompt', () => {
    const results = retrieveKnowledge('WordPress Elementor WooCommerce')
    const formatted = formatContextForLLM(results)

    expect(formatted).toContain('### Relevant Knowledge Base Chunks:')
    expect(formatted).not.toContain('\u2014')
    expect(formatted.length).toBeGreaterThan(50)
  })

  it('should return empty results for empty or whitespace query without crashing (Finding H)', () => {
    expect(retrieveKnowledge('')).toEqual([])
    expect(retrieveKnowledge('   ')).toEqual([])
  })

  it('should retrieve Ukrainian Cyrillic queries with high accuracy (Finding B)', () => {
    const results = retrieveKnowledge('Який стек технологій використовувався в IT-Magic?')
    expect(results.length).toBeGreaterThan(0)
    const topResult = results[0]
    expect(topResult.chunk.slug).toBe('it-magic')
  })

  it('should prevent project context from hijacking general service inquiries (Finding C)', () => {
    const results = retrieveKnowledge('What are your services, pricing, and contract rates?', {
      currentProjectSlug: 'it-magic',
      topK: 3,
    })

    expect(results.length).toBeGreaterThan(0)
    const hasService = results.some((r) => r.chunk.type === 'service')
    expect(hasService).toBe(true)
    expect(results[0].chunk.type).toBe('service')
  })

  it('should retrieve projects for Spanish queries with accented terms', () => {
    const results = retrieveKnowledge('¿Cuáles son las características principales de Unitrition?')
    expect(results.length).toBeGreaterThan(0)
    expect(results.some((r) => r.chunk.slug === 'unitrition')).toBe(true)
  })

  it('should resolve projects with typos and hyphenless names via Damerau-Levenshtein matching', () => {
    expect(resolveProjectFromQuery('Tell me about untirition')?.slug).toBe('unitrition')
    expect(resolveProjectFromQuery('How was itmagic built?')?.slug).toBe('it-magic')
    expect(resolveProjectFromQuery('Show me kidzly shopify store')?.slug).toBe('kidzely')
  })

  it('should retain project context across conversational history turns (coreference resolution)', () => {
    const history = [
      { role: 'user' as const, content: 'Tell me about Unitrition' },
      { role: 'assistant' as const, content: 'Unitrition is a Next.js Personalized Nutrition & Health Platform.' },
    ]
    const inferred = inferProjectFromHistory(history)
    expect(inferred?.slug).toBe('unitrition')

    const followUpAnswer = synthesizeLocalRagAnswer('What tech stack was used there?', {
      locale: 'en',
      history,
    })
    expect(followUpAnswer).toContain('Unitrition')
  })

  it('should generate 3 localized contextual follow-up suggestions', () => {
    const followUpsEn = getContextualFollowUps('Tell me about IT-Magic', { locale: 'en' })
    expect(followUpsEn).toHaveLength(3)
    expect(followUpsEn.some((q) => q.includes('IT-Magic'))).toBe(true)

    const followUpsUa = getContextualFollowUps('Розкажи про Unitrition', { locale: 'ua' })
    expect(followUpsUa).toHaveLength(3)
    expect(followUpsUa.some((q) => q.includes('Unitrition'))).toBe(true)
  })

  it('should detect hire, pricing, and contact intent across EN, UA, and ES', () => {
    expect(isHireOrContactQuery('How can I hire Artur and what are his rates?')).toBe(true)
    expect(isHireOrContactQuery('Яка вартість розробки та контакти?')).toBe(true)
    expect(isHireOrContactQuery('¿Cuál es el precio y cómo contactar?')).toBe(true)
    expect(isHireOrContactQuery('How does React Fiber work?')).toBe(false)
  })

  it('should detect architecture stack comparison queries across EN, UA, and ES', () => {
    expect(isStackComparisonQuery('WordPress vs Next.js: which stack is better?')).toBe(true)
    expect(isStackComparisonQuery('Що краще обрати: WordPress чи Next.js?')).toBe(true)
    expect(isStackComparisonQuery('¿Qué elegir entre WordPress y Next.js?')).toBe(true)
    expect(isStackComparisonQuery('Tell me about your education')).toBe(false)
  })

  it('should detect project timeline estimation and calculator queries across EN, UA, and ES', () => {
    expect(isEstimateOrCalculatorQuery('How long will it take to build an e-commerce website?')).toBe(true)
    expect(isEstimateOrCalculatorQuery('Скільки часу займе розробка інтернет-магазину? / Калькулятор')).toBe(true)
    expect(isEstimateOrCalculatorQuery('¿Cuánto tiempo tardaría el desarrollo? / Calculadora')).toBe(true)
    expect(isEstimateOrCalculatorQuery('What is your favorite color?')).toBe(false)
  })

  it('should detect best projects queries including typos like dest projects and top projects', () => {
    expect(isBestProjectsQuery('best projects')).toBe(true)
    expect(isBestProjectsQuery('dest projects')).toBe(true)
    expect(isBestProjectsQuery('top projects')).toBe(true)
    expect(isBestProjectsQuery('покажи найкращі проєкти')).toBe(true)
    expect(isBestProjectsQuery('cuáles son tus mejores proyectos')).toBe(true)
    expect(isBestProjectsQuery('how old are you')).toBe(false)
  })

  it('should detect personal flagship project queries across EN, UA, and ES', () => {
    expect(isPersonalProjectsQuery('What are your personal projects?')).toBe(true)
    expect(isPersonalProjectsQuery('Які твої власні проєкти?')).toBe(true)
    expect(isPersonalProjectsQuery('¿Cuáles son tus proyectos propios?')).toBe(true)
    expect(isPersonalProjectsQuery('Where do you live?')).toBe(false)
  })

  it('should synthesize a categorized response for best projects across Next.js, WordPress, React, and Shopify', () => {
    const answer = synthesizeLocalRagAnswer('dest projects', { locale: 'en' })
    expect(answer).toContain('Next.js 16')
    expect(answer).toContain('WordPress')
    expect(answer).toContain('React 19')
    expect(answer).toContain('Shopify')
    expect(answer).not.toContain('\u2014')

    const cards = getRelevantProjectCards('dest projects', { locale: 'en' })
    expect(cards.length).toBeGreaterThanOrEqual(4)
    expect(cards.some((c) => c.slug === 'yusupovartur-nextjs-portfolio')).toBe(true)
    expect(cards.some((c) => c.slug === 'fullstack-ai-lab')).toBe(true)
    expect(cards.some((c) => c.slug === 'unitrition')).toBe(true)
    expect(cards.some((c) => c.slug === 'it-magic')).toBe(true)
  })

  it('should return personal flagship projects with isPersonal: true flag', () => {
    const cards = getRelevantProjectCards('What are your personal projects?', { locale: 'en' })
    expect(cards).toHaveLength(5)
    expect(cards.every((c) => c.isPersonal === true)).toBe(true)
    expect(cards.some((c) => c.slug === 'yusupovartur-nextjs-portfolio')).toBe(true)
    expect(cards.some((c) => c.slug === 'unitrition')).toBe(true)
    expect(cards.some((c) => c.slug === 'laboralcv-espana')).toBe(true)
    expect(cards.some((c) => c.slug === 'fullstack-ai-lab')).toBe(true)
    expect(cards.some((c) => c.slug === 'webart-react-portfolio')).toBe(true)

    const label = getRagSourceLabel('personal projects')
    expect(label).toContain('Personal Flagship Products')
  })

  it('should detect blog and engineering articles queries across EN, UA, and ES', () => {
    expect(isBlogArticlesQuery('Tell me about your blog and engineering articles')).toBe(true)
    expect(isBlogArticlesQuery('What articles or case studies have you written?')).toBe(true)
    expect(isBlogArticlesQuery('Які статті або інженерний блог ти пишеш?')).toBe(true)
    expect(isBlogArticlesQuery('¿Qué artículos de ingeniería o blog tienes?')).toBe(true)
    expect(isBlogArticlesQuery('What is your favorite food?')).toBe(false)
  })

  it('should synthesize a comprehensive blog overview with links and no em dashes', () => {
    const answerEn = synthesizeLocalRagAnswer('Tell me about your blog articles', { locale: 'en' })
    expect(answerEn).toContain('Next.js 16 vs Headless WordPress')
    expect(answerEn).toContain('Autonomous Hybrid RAG Architecture')
    expect(answerEn).toContain('WCAG 2.2 AA & European Accessibility Act')
    expect(answerEn).toContain('/en/blog/nextjs-vs-headless-wordpress-custom-php-2026')
    expect(answerEn).toContain('/en/blog/autonomous-hybrid-rag-architecture-browser')
    expect(answerEn).toContain('/en/blog/wcag-22-aa-european-accessibility-act-2026')
    expect(answerEn).not.toContain('\u2014')

    const answerUa = synthesizeLocalRagAnswer('Які статті блогу ти маєш?', { locale: 'ua' })
    expect(answerUa).toContain('/ua/blog/')
    expect(answerUa).not.toContain('\u2014')

    const answerEs = synthesizeLocalRagAnswer('¿Qué artículos tienes en el blog?', { locale: 'es' })
    expect(answerEs).toContain('/es/blog/')
    expect(answerEs).not.toContain('\u2014')
  })

  it('should retrieve blog chunks with high BM25 relevance for architecture and accessibility queries', () => {
    const results = retrieveKnowledge('WCAG 2.2 AA European Accessibility Act compliance audit')
    expect(results.length).toBeGreaterThan(0)
    expect(results.some((r) => r.chunk.type === 'blog')).toBe(true)
    const blogChunk = results.find((r) => r.chunk.type === 'blog')
    expect(blogChunk?.chunk.slug).toBe('wcag-22-aa-european-accessibility-act-2026')
  })

  it('should synthesize rich answer with Personal Flagship Products and return personal project cards for What technologies do you specialize in?', () => {
    expect(isTechSpecializationQuery('What technologies do you specialize in?')).toBe(true)
    expect(isTechSpecializationQuery('На яких технологіях ви спеціалізуєтеся?')).toBe(true)
    expect(isTechSpecializationQuery('¿En qué tecnologías te especializas?')).toBe(true)
    expect(isTechSpecializationQuery('Auf welche Technologien bist du spezialisiert?')).toBe(true)
    expect(isTechSpecializationQuery('What tech stack was used in IT-Magic?')).toBe(false)
    expect(isTechSpecializationQuery('What tech stack was used there?')).toBe(false)

    const answerEn = synthesizeLocalRagAnswer('What technologies do you specialize in?', { locale: 'en' })
    expect(answerEn).toContain('Fullstack AI Lab')
    expect(answerEn).toContain('Unitrition')
    expect(answerEn).toContain('Next.js 16 & Hybrid RAG Portfolio Platform')
    expect(answerEn).toContain('Rust MDX-RS')
    expect(answerEn).toContain('WebAssembly (WASM)')
    expect(answerEn).toContain('Supabase')
    expect(answerEn).not.toContain('\u2014')

    const answerUa = synthesizeLocalRagAnswer('На яких технологіях ви спеціалізуєтеся?', { locale: 'ua' })
    expect(answerUa).toContain('Fullstack AI Lab')
    expect(answerUa).toContain('Unitrition')
    expect(answerUa).toContain('Rust MDX-RS')

    const cards = getRelevantProjectCards('What technologies do you specialize in?', { locale: 'en' })
    expect(cards).toHaveLength(5)
    expect(cards.every((c) => c.isPersonal === true)).toBe(true)
    expect(cards.map((c) => c.slug)).toEqual([
      'yusupovartur-nextjs-portfolio',
      'unitrition',
      'laboralcv-espana',
      'fullstack-ai-lab',
      'webart-react-portfolio',
    ])
    expect(cards.some((c) => c.slug.includes('todolist') || c.slug.includes('todo-list'))).toBe(false)

    const laboralAnswer = synthesizeLocalRagAnswer('Tell me about LaboralCV España architecture', { locale: 'en' })
    expect(laboralAnswer).toContain('LaboralCV')
    expect(laboralAnswer).not.toContain('\u2014')

    const sourceLabel = getRagSourceLabel('What technologies do you specialize in?')
    expect(sourceLabel).toBe('Hybrid RAG · Core Tech Stack & Flagship Products')
  })

  it('should detect AI tools, SDD, TDD & workflow queries and return flagship AI project cards', () => {
    expect(isAiWorkflowOrSddQuery('How do you use AI tools, SDD & RAG in your workflow?')).toBe(true)
    expect(isAiWorkflowOrSddQuery('How does your Spec-Driven (SDD) & TDD process work step by step?')).toBe(true)
    expect(isAiWorkflowOrSddQuery('Як ви використовуєте ШІ-інструменти, SDD та RAG у розробці?')).toBe(true)
    expect(isAiWorkflowOrSddQuery('¿Cómo utilizas herramientas de IA, SDD y RAG en tu flujo de trabajo?')).toBe(true)
    expect(isAiWorkflowOrSddQuery('Wie nutzt du KI-Tools, SDD & RAG in deinem Entwicklungsprozess?')).toBe(true)

    const aiToolsAnswer = synthesizeLocalRagAnswer('How do you use AI tools, SDD & RAG in your workflow?', { locale: 'en' })
    expect(aiToolsAnswer).toContain('Claude Code')
    expect(aiToolsAnswer).toContain('Google Antigravity')
    expect(aiToolsAnswer).toContain('Cursor')
    expect(aiToolsAnswer).toContain('Model Context Protocol (MCP)')
    expect(aiToolsAnswer).toContain('EARS')
    expect(aiToolsAnswer).toContain('Red-Green-Refactor')
    expect(aiToolsAnswer).not.toContain('\u2014')

    const sddStepAnswer = synthesizeLocalRagAnswer('How does your Spec-Driven (SDD) & TDD process work step by step?', { locale: 'en' })
    expect(sddStepAnswer).toContain('Phase 1 - Spec Engineering & EARS')
    expect(sddStepAnswer).toContain('Phase 2 - Agentic Execution & MCP Guardrails')
    expect(sddStepAnswer).toContain('Phase 3 - Hybrid Verification & TDD (Red-Green-Refactor)')
    expect(sddStepAnswer).toContain('Phase 4 - CWV Optimization, GEO & CI/CD Deploy')
    expect(sddStepAnswer).not.toContain('\u2014')

    const aiCards = getRelevantProjectCards('How do you use AI tools, SDD & RAG in your workflow?', { locale: 'en' })
    expect(aiCards.map((c) => c.slug)).toEqual(['fullstack-ai-lab', 'yusupovartur-nextjs-portfolio'])

    const sourceLabel = getRagSourceLabel('How do you use AI tools, SDD & RAG in your workflow?')
    expect(sourceLabel).toBe('Hybrid RAG · AI-Harness, SDD & TDD Methodology')
  })

  it('should return resume-grounded answers for career timeline, SEO/GEO, and education', () => {
    const careerAnswer = synthesizeLocalRagAnswer('How many years of development experience do you have?', { locale: 'en' })
    expect(careerAnswer).toContain('Solopreneur & Solo Product Engineer')
    expect(careerAnswer).toContain('Frontdeskhelpers')
    expect(careerAnswer).toContain('Agenturro')
    expect(careerAnswer).toContain('Upwork')

    const geoAnswer = synthesizeLocalRagAnswer('Can you describe your experience with Technical SEO & GEO?', { locale: 'en' })
    expect(geoAnswer).toContain('Generative Engine Optimization (GEO)')
    expect(geoAnswer).toContain('Inverted Pyramid')
    expect(geoAnswer).toContain('llms.txt')
    expect(geoAnswer).toContain('Server-Side Tracking')
    expect(geoAnswer).toContain('sGTM')
    expect(geoAnswer).not.toContain('\u2014')
  })
})

