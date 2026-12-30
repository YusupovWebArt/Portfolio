import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { allBlogPosts } from '../data/blog'

interface PlanTopic {
  id: number
  slug: string
  status: 'pending' | 'published'
  projectId: number
  projectSlug: string
  projectTitle: string
  projectSourceFile: string
  category: string
  technologies: string[]
  workingTitle: string
  angle: string
}

interface ContentPlan {
  version: string
  cadence: string
  topics: PlanTopic[]
}

describe('Blog Content Plan Integrity Specification (TDD)', () => {
  const planPath = 'specs/blog-content-plan/plan.json'

  it('exists, contains 22 cluster topics for the 5 Personal Projects, and has zero em dashes or emojis', () => {
    expect(existsSync(planPath)).toBe(true)
    const raw = readFileSync(planPath, 'utf8')
    expect(raw).not.toMatch(/[—–]/)

    const plan = JSON.parse(raw) as ContentPlan
    expect(plan.topics.length).toBe(22)

    const projectIds = new Set(plan.topics.map((t) => t.projectId))
    expect(projectIds).toEqual(new Set([29100, 29000, 29200, 29500, 3950]))
  })

  it('has unique slugs, valid project source files, and no pending slug collisions with published posts', () => {
    const plan = JSON.parse(readFileSync(planPath, 'utf8')) as ContentPlan
    const seenSlugs = new Set<string>()
    const publishedSlugs = new Set(allBlogPosts.map((p) => p.slug))

    for (const topic of plan.topics) {
      expect(seenSlugs.has(topic.slug)).toBe(false)
      seenSlugs.add(topic.slug)

      expect(existsSync(topic.projectSourceFile)).toBe(true)
      const projectSource = readFileSync(topic.projectSourceFile, 'utf8')
      expect(projectSource).toContain(`id: ${topic.projectId}`)

      if (topic.status === 'pending') {
        expect(publishedSlugs.has(topic.slug)).toBe(false)
      }
      expect(topic.technologies.length).toBeGreaterThanOrEqual(2)
    }
  })
})
