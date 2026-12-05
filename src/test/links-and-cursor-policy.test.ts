import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

function collectTsxFiles(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) {
      if (name === 'node_modules' || name === '.next' || name === 'out' || name === 'dist') continue
      collectTsxFiles(full, out)
    } else if (/\.tsx$/.test(name) && !/\.test\.tsx$/.test(name)) {
      out.push(full)
    }
  }
  return out
}

interface JsxTagMatch {
  tagName: string
  text: string
}

function findJsxOpenTags(code: string, tagNames: readonly string[]): JsxTagMatch[] {
  const results: JsxTagMatch[] = []
  const re = new RegExp(`<(${tagNames.join('|')})(?=[\\s/>])`, 'g')
  let m: RegExpExecArray | null
  while ((m = re.exec(code)) !== null) {
    const start = m.index
    let i = start + m[0].length
    let braceDepth = 0
    let quote: string | null = null
    while (i < code.length) {
      const ch = code[i]
      if (quote) {
        if (ch === '\\') {
          i += 2
          continue
        }
        if (ch === quote) quote = null
      } else {
        if (ch === '"' || ch === "'" || ch === '`') {
          quote = ch
        } else if (ch === '{') {
          braceDepth++
        } else if (ch === '}') {
          if (braceDepth > 0) braceDepth--
        } else if (ch === '>' && braceDepth === 0) {
          results.push({ tagName: m[1], text: code.slice(start, i + 1) })
          break
        }
      }
      i++
    }
  }
  return results
}

describe('External Links SEO/Security & Interactive Cursor Policy (Permanent Invariants)', () => {
  const tsxFiles = [...collectTsxFiles('src'), ...collectTsxFiles('app')]

  it('enforces cursor-pointer rules in both SPA (src/index.css) and Next.js (app/globals.css)', () => {
    for (const cssPath of ['src/index.css', 'app/globals.css']) {
      expect(existsSync(cssPath)).toBe(true)
      const css = readFileSync(cssPath, 'utf8')
      expect(css).toContain('a[href]')
      expect(css).toContain('button:not(:disabled)')
      expect(css).toContain('[role="button"]:not([aria-disabled="true"])')
      expect(css).toContain('cursor: pointer')
    }
  })

  it('ensures every third-party external <a> uses target="_blank" and rel="nofollow noopener noreferrer" without leaking link equity', () => {
    const violations: string[] = []

    for (const file of tsxFiles) {
      const code = readFileSync(file, 'utf8')
      const norm = file.replace(/\\/g, '/')
      const aTags = findJsxOpenTags(code, ['a'])

      for (const { text } of aTags) {
        const hasTargetBlank = /target=["']_blank["']/.test(text)
        const relMatch = text.match(/rel=(?:["']([^"']*)["']|\{([^}]*)\})/)
        const rel = relMatch ? (relMatch[1] ?? relMatch[2] ?? '') : ''
        const hrefMatch = text.match(/href=(?:["']([^"']*)["']|\{([^}]*)\})/)
        const href = hrefMatch ? (hrefMatch[1] ?? hrefMatch[2] ?? '') : ''

        const isExternalLiteral =
          /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?yusupovartur\.com/i.test(href)
        const isDynamicThirdParty =
          hasTargetBlank &&
          !href.includes('yusupovartur.com') &&
          !href.includes('blogHref') &&
          !href.includes('serviceHref') &&
          !href.startsWith('/') &&
          !href.startsWith('#')

        if (hasTargetBlank && (!rel.includes('noopener') || !rel.includes('noreferrer'))) {
          violations.push(`${norm}: target="_blank" missing noopener noreferrer (${href})`)
        }

        if ((isExternalLiteral || isDynamicThirdParty) && !rel.includes('nofollow')) {
          violations.push(`${norm}: external link missing rel="nofollow" (${href})`)
        }

        const isInternalLiteral =
          href.startsWith('/') ||
          href.startsWith('#') ||
          /^https?:\/\/(www\.)?yusupovartur\.com/i.test(href)
        if (isInternalLiteral && rel.includes('nofollow')) {
          violations.push(`${norm}: internal/own-domain link must NOT have nofollow (${href})`)
        }
      }

      const winOpens = code.match(/window\.open\([^)]*\)/g) || []
      for (const call of winOpens) {
        if (!call.includes('noopener') || !call.includes('noreferrer')) {
          violations.push(`${norm}: window.open missing noopener,noreferrer -> ${call}`)
        }
      }
    }

    expect(violations).toEqual([])
  })

  it('ensures every <button>, <a href>, and <Link> has cursor-pointer (never cursor-default) and buttons declare type', () => {
    const violations: string[] = []

    for (const file of tsxFiles) {
      const code = readFileSync(file, 'utf8')
      const norm = file.replace(/\\/g, '/')
      const tags = findJsxOpenTags(code, ['button', 'a', 'Link'])

      for (const { tagName, text } of tags) {
        if (/cursor-default/.test(text)) {
          violations.push(`${norm}: <${tagName}> must not use cursor-default`)
        }
        if (!/cursor-pointer|cursor-not-allowed/.test(text)) {
          violations.push(`${norm}: <${tagName}> missing cursor-pointer`)
        }
        if (tagName === 'button' && !/\btype=/.test(text)) {
          violations.push(`${norm}: <button> missing explicit type attribute`)
        }
      }
    }

    expect(violations).toEqual([])
  })
})
