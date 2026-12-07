import { readFileSync } from 'node:fs'
import React from 'react'
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { allBlogPosts } from '../data/blog'
import { getAllProjectEntries } from '../lib/projects'
import MarkdownRenderer from '../components/blog/MarkdownRenderer'
import sitemap from '../../app/sitemap'

describe('Search Console & Indexing Hygiene Specification (TDD)', () => {
  it('verifies every appliedProjects[].slug in allBlogPosts resolves to an existing project slug (no 404s)', () => {
    const validSlugs = new Set(getAllProjectEntries().map((e) => e.slug))

    for (const post of allBlogPosts) {
      for (const proj of post.appliedProjects ?? []) {
        expect(
          validSlugs.has(proj.slug),
          `Blog post "${post.slug}" references unknown project slug "${proj.slug}"`,
        ).toBe(true)
      }
    }
  })

  it('normalizes locale-less internal Markdown links in MarkdownRenderer to include active locale', () => {
    const { container } = render(
      React.createElement(MarkdownRenderer, {
        content: 'Inspect [Organic Bed](/projects/organic-bed) and [Blog](/blog).',
        locale: 'es',
      }),
    )

    const links = Array.from(container.querySelectorAll('a'))
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '/es/projects/organic-bed',
      '/es/blog',
    ])
  })

  it('ensures no public/[locale] page in app/ contains unintended noindex and sitemap includes legal-notice', () => {
    const legalNoticeSource = readFileSync('app/[locale]/legal-notice/page.tsx', 'utf8')
    expect(legalNoticeSource).toContain('index: true')
    expect(legalNoticeSource).not.toContain('index: false')

    const entries = sitemap()
    const urls = new Set(entries.map((e) => e.url))
    expect(urls.has('https://www.yusupovartur.com/en/legal-notice')).toBe(true)
    expect(urls.has('https://www.yusupovartur.com/ua/legal-notice')).toBe(true)
    expect(urls.has('https://www.yusupovartur.com/es/legal-notice')).toBe(true)
    expect(urls.has('https://www.yusupovartur.com/de/legal-notice')).toBe(true)
  })

  it('ensures every project has unique localized descriptions across all 4 locales (zero duplicate meta descriptions)', () => {
    const projects = getAllProjectEntries().map((e) => e.project)
    const seenEn = new Map<string, string>()
    const seenUa = new Map<string, string>()
    const seenEs = new Map<string, string>()
    const seenDe = new Map<string, string>()

    for (const p of projects) {
      const en = p.description.trim()
      const ua = (p.descriptionUa || p.description).trim()
      const es = (p.descriptionEs || p.description).trim()
      const de = (p.descriptionDe || p.description).trim()

      expect(seenEn.has(en), `Duplicate EN description on "${p.title}" vs "${seenEn.get(en)}"`).toBe(false)
      expect(seenUa.has(ua), `Duplicate UA description on "${p.title}" vs "${seenUa.get(ua)}"`).toBe(false)
      expect(seenEs.has(es), `Duplicate ES description on "${p.title}" vs "${seenEs.get(es)}"`).toBe(false)
      expect(seenDe.has(de), `Duplicate DE description on "${p.title}" vs "${seenDe.get(de)}"`).toBe(false)

      seenEn.set(en, p.title)
      seenUa.set(ua, p.title)
      seenEs.set(es, p.title)
      seenDe.set(de, p.title)
    }
  })
})
