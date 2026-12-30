import { describe, it, expect } from 'vitest'
import { allBlogPosts } from '../../data/blog'
import {
  loadKnowledgeBase,
  findChunkBySlug,
  getAllKnowledgeChunks,
  KnowledgeChunk,
} from './knowledge'

describe('RAG Knowledge Base Specification (TDD)', () => {
  it('should load structured knowledge base containing all 72 project case studies', () => {
    const kb = loadKnowledgeBase()

    expect(kb).toBeDefined()
    expect(kb.version).toBeDefined()
    expect(kb.author.name).toBe('Artur Yusupov')
    expect(kb.projects).toHaveLength(72)
    expect(findChunkBySlug('laboralcv-espana')).toBeDefined()
  })

  it('should contain valid schema for all project knowledge chunks', () => {
    const kb = loadKnowledgeBase()

    kb.projects.forEach((chunk: KnowledgeChunk) => {
      expect(chunk.id).toBeDefined()
      expect(chunk.type).toBe('project')
      expect(chunk.title).toBeTruthy()
      expect(chunk.slug).toBeTruthy()
      expect(chunk.content).toBeTruthy()
      expect(chunk.technologies).toBeInstanceOf(Array)
      expect(chunk.metadata?.projectId).toBeDefined()
    })
  })

  it('should not contain any em dashes in knowledge chunk texts', () => {
    const chunks = getAllKnowledgeChunks()

    chunks.forEach((chunk) => {
      expect(chunk.content).not.toContain('\u2014')
      if (chunk.contentUa) {
        expect(chunk.contentUa).not.toContain('\u2014')
      }
      if (chunk.contentEs) {
        expect(chunk.contentEs).not.toContain('\u2014')
      }
    })
  })

  it('should find specific project chunks by slug', () => {
    const itMagic = findChunkBySlug('it-magic')
    expect(itMagic).toBeDefined()
    expect(itMagic?.title).toContain('IT-Magic')
    expect(itMagic?.type).toBe('project')

    const unitrition = findChunkBySlug('unitrition')
    expect(unitrition).toBeDefined()
    expect(unitrition?.title).toContain('Unitrition')

    const fullstackAiLab = findChunkBySlug('fullstack-ai-lab')
    expect(fullstackAiLab).toBeDefined()
    expect(fullstackAiLab?.title).toContain('Fullstack AI Lab')
  })

  it('should include profile, service, and methodology knowledge chunks', () => {
    const kb = loadKnowledgeBase()

    expect(kb.profile.length).toBeGreaterThanOrEqual(1)
    expect(kb.services).toHaveLength(6)
    expect(kb.methodology.length).toBeGreaterThanOrEqual(1)

    const whiteLabel = findChunkBySlug('white-label-agency-partner')
    expect(whiteLabel).toBeDefined()
    expect(whiteLabel?.type).toBe('service')

    const sevilleWeb = findChunkBySlug('custom-web-development-seville')
    expect(sevilleWeb).toBeDefined()
    expect(sevilleWeb?.type).toBe('service')

    const allChunks = getAllKnowledgeChunks()
    expect(allChunks.length).toBeGreaterThan(75)
  })

  it('should include blog knowledge chunks for engineering articles', () => {
    const kb = loadKnowledgeBase()

    expect(kb.blog).toBeDefined()
    expect(kb.blog.length).toBe(allBlogPosts.length)
    const nextjsVsWp = kb.blog.find((b) => b.slug === 'nextjs-vs-headless-wordpress-custom-php-2026')
    expect(nextjsVsWp).toBeDefined()
    expect(nextjsVsWp?.type).toBe('blog')
    expect(nextjsVsWp?.content).toContain('Sections:')
    expect(nextjsVsWp?.contentUa).toContain('Sections:')
    expect(nextjsVsWp?.contentEs).toContain('Sections:')

    const fullstackAiLabDeepDive = kb.blog.find((b) => b.slug === 'fullstack-ai-lab-interactive-edtech-architecture')
    expect(fullstackAiLabDeepDive).toBeDefined()

    const unitritionDeepDive = kb.blog.find((b) => b.slug === 'unitrition-headless-food-composition-architecture')
    expect(unitritionDeepDive).toBeDefined()
  })

  it('should populate contentUa, contentEs, and contentDe on project architecture faceted chunks', () => {
    const allChunks = getAllKnowledgeChunks()
    const archChunks = allChunks.filter((c) => c.type === 'project' && c.facet === 'architecture')
    expect(archChunks.length).toBeGreaterThan(0)
    for (const chunk of archChunks) {
      expect(chunk.contentUa).toBeTruthy()
      expect(chunk.contentEs).toBeTruthy()
      expect(chunk.contentDe).toBeTruthy()
      expect(chunk.contentDe).not.toContain('\u2014')
    }
  })
})
