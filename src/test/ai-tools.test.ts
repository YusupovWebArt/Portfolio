import { describe, it, expect } from 'vitest'
import { showProjectsTool, getContactInfoTool, aiTools } from '../lib/ai/tools'
import { revealContact, type ContactKind } from '../lib/contacts'

interface ExecutableTool<TArgs, TResult> {
  execute: (args: TArgs) => Promise<TResult>
}

interface ShowProjectsResult {
  count: number
  projects: Array<{
    slug: string
    title: string
    isPersonal?: boolean
  }>
}

interface ContactInfoResult {
  name: string
  role: string
  location: string
  githubUrl: string
  linkedinUrl: string
  contactNote: string
}

const KINDS: readonly ContactKind[] = ['email', 'phone', 'telegram']

describe('AI Agent Tools Specification (TDD)', () => {
  it('should define showProjects and getContactInfo tools in aiTools object', () => {
    expect(aiTools).toBeDefined()
    expect(aiTools.showProjects).toBeDefined()
    expect(aiTools.getContactInfo).toBeDefined()
  })

  it('should execute showProjects tool filtering by category or technology', async () => {
    const showTool = showProjectsTool as unknown as ExecutableTool<
      { category?: string; technology?: string; limit?: number },
      ShowProjectsResult
    >

    const wpResult = await showTool.execute({
      category: 'Wordpress',
      limit: 2,
    })

    expect(wpResult).toBeDefined()
    expect(Array.isArray(wpResult.projects)).toBe(true)
    expect(wpResult.projects.length).toBeLessThanOrEqual(2)
    expect(wpResult.projects[0].slug).toBeDefined()
    expect(wpResult.projects[0].title).toBeDefined()
    expect(JSON.stringify(wpResult)).not.toContain('—')

    const nextResult = await showTool.execute({
      technology: 'Next.js',
      limit: 3,
    })

    expect(nextResult.projects.length).toBeGreaterThan(0)
    const slugs = nextResult.projects.map((p) => p.slug)
    expect(slugs).toContain('unitrition')
    expect(slugs).toContain('laboralcv-espana')
    const unitritionCard = nextResult.projects.find((p) => p.slug === 'unitrition')
    expect(unitritionCard?.isPersonal).toBe(true)
  })

  it('should execute getContactInfo tool returning only public profiles with zero direct contact URLs', async () => {
    const contactTool = getContactInfoTool as unknown as ExecutableTool<
      Record<string, never>,
      ContactInfoResult
    >

    const contactResult = await contactTool.execute({})

    expect(contactResult).toBeDefined()
    expect(contactResult.githubUrl).toContain('github.com')
    expect(contactResult.linkedinUrl).toContain('linkedin.com')
    expect(contactResult.contactNote).toBeDefined()

    const serialized = JSON.stringify(contactResult)
    expect(serialized).not.toContain('t.me')
    expect(serialized).not.toContain('wa.me')
    expect(serialized).not.toContain('mailto:')
    expect(serialized).not.toContain('—')

    // Verify it doesn't contain any direct values from revealContact
    for (const kind of KINDS) {
      const { label, href } = revealContact(kind)
      expect(serialized).not.toContain(label)
      expect(serialized).not.toContain(href)
    }
  })
})
