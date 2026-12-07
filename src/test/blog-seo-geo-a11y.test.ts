import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import React from 'react'
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { allBlogPosts } from '../data/blog'
import MarkdownRenderer from '../components/blog/MarkdownRenderer'
import BlogCatalogView from '../components/blog/BlogCatalogView'
import BlogDetailView from '../components/blog/BlogDetailView'

const LOCALES = ['en', 'ua', 'es', 'de'] as const

describe('Blog SEO, GEO, Accessibility & 4-Locale Translation Specification (TDD)', () => {
  it('verifies every blog post has 4-locale translations without English fallbacks, Russian leaks in UA, or em dashes', () => {
    const seenSlugs = new Set<string>()

    for (const post of allBlogPosts) {
      expect(seenSlugs.has(post.slug)).toBe(false)
      seenSlugs.add(post.slug)

      expect(post.appliedProjects && post.appliedProjects.length).toBeGreaterThan(0)

      for (const locale of LOCALES) {
        const title = post.title[locale]
        const desc = post.description[locale]
        const content = post.content[locale]
        const catLabel = post.categoryLabel[locale]
        const readTime = post.readTime[locale]
        const tldr = post.tldr[locale]

        expect(title.length).toBeGreaterThan(10)
        expect(desc.length).toBeGreaterThanOrEqual(70)
        expect(content.length).toBeGreaterThan(400)
        expect(catLabel.length).toBeGreaterThan(2)
        expect(readTime.length).toBeGreaterThan(2)
        expect(tldr.length).toBeGreaterThanOrEqual(2)

        if (locale !== 'en') {
          expect(title).not.toBe(post.title.en)
          expect(desc).not.toBe(post.description.en)
          expect(content).not.toBe(post.content.en)
        }

        if (locale === 'ua') {
          expect(`${title} ${desc} ${content} ${tldr.join(' ')}`).not.toMatch(/[ыэъёЫЭЪЁ]/)
        }

        expect(`${title} ${desc} ${content} ${catLabel} ${tldr.join(' ')}`).not.toMatch(/[—–]/)

        // GEO: Every localized post must contain a Markdown table
        expect(content).toMatch(/\|[^\n]+\|\r?\n\|[\s:-]+\|/m)
      }
    }
  })

  it('verifies every blog post coverImage exists on disk and SVG covers have rendered PNG OG assets', () => {
    for (const post of allBlogPosts) {
      const coverRel = post.coverImage.replace(/^\/Portfolio/, '').replace(/^\//, '')
      const coverDisk = path.join('public', coverRel)
      expect(existsSync(coverDisk)).toBe(true)

      if (coverDisk.endsWith('.svg')) {
        const baseName = path.basename(coverDisk, '.svg')
        const ogPng = path.join('public', 'images', 'blog', 'og', `${baseName}.png`)
        expect(existsSync(ogPng)).toBe(true)
      }
    }
  })

  it('does NOT expose article count numbers in app/[locale]/blog/page.tsx metadata or BlogCatalogView category sidebar', () => {
    const pageSource = readFileSync('app/[locale]/blog/page.tsx', 'utf8')
    expect(pageSource).not.toContain('${totalPosts}')
    expect(pageSource).not.toMatch(/['"]47\s|Explore 47/)

    const { container: catalogEl, unmount } = render(
      React.createElement(BlogCatalogView, { locale: 'en' }),
    )
    const categoryNav = catalogEl.querySelector('nav[aria-label="Blog Categories"]')
    expect(categoryNav).not.toBeNull()
    const navButtons = Array.from(categoryNav?.querySelectorAll('button') ?? [])
    expect(navButtons.length).toBeGreaterThan(0)
    for (const btn of navButtons) {
      expect(btn.textContent?.trim()).not.toMatch(/\d+$/)
    }
    unmount()
  })

  it('requires every <img> element across src/ and app/ to have both alt and title attributes', () => {
    const tsxFiles: string[] = []
    const collectTsx = (dir: string) => {
      if (!existsSync(dir)) return
      for (const entry of readdirSync(dir)) {
        const full = path.join(dir, entry)
        const st = statSync(full)
        if (st.isDirectory()) {
          collectTsx(full)
        } else if (entry.endsWith('.tsx')) {
          tsxFiles.push(full)
        }
      }
    }
    collectTsx('src')
    collectTsx('app')

    const imgTagsChecked: number[] = []
    for (const file of tsxFiles) {
      const content = readFileSync(file, 'utf8')
      const matches = content.match(/<img\b[\s\S]*?>/g) ?? []
      for (const tag of matches) {
        imgTagsChecked.push(1)
        expect(tag, `${file} <img> missing alt=`).toMatch(/\balt\s*=/)
        expect(tag, `${file} <img> missing title=`).toMatch(/\btitle\s*=/)
      }
    }
    expect(imgTagsChecked.length).toBeGreaterThan(0)
  })

  it('maintains valid WCAG 2.2 AA heading hierarchy (single h1, h2 before h3) in BlogCatalogView, BlogDetailView, and MarkdownRenderer', () => {
    const { container: catalogEl, unmount: unmountCatalog } = render(
      React.createElement(BlogCatalogView, { locale: 'en' }),
    )
    expect(catalogEl.querySelectorAll('h1').length).toBe(1)
    expect(catalogEl.querySelectorAll('h2').length).toBeGreaterThan(0)
    unmountCatalog()

    const samplePost = allBlogPosts[0]
    const { container: detailEl, unmount: unmountDetail } = render(
      React.createElement(BlogDetailView, { post: samplePost, locale: 'en' }),
    )
    expect(detailEl.querySelectorAll('h1').length).toBe(1)
    expect(detailEl.querySelectorAll('h2').length).toBeGreaterThan(0)
    unmountDetail()

    // MarkdownRenderer promotes ### to h2 when no ## exists and never emits h1
    const { container: mdEl } = render(
      React.createElement(MarkdownRenderer, {
        content: '# Top\n\n### Section One\n\n#### Sub\n\nParagraph',
        locale: 'en',
      }),
    )
    expect(mdEl.querySelectorAll('h1').length).toBe(0)
    expect(mdEl.querySelectorAll('h2').length).toBeGreaterThanOrEqual(2)
    expect(mdEl.querySelectorAll('h3').length).toBeGreaterThanOrEqual(1)
  })
})
