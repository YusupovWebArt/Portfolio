import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Providers } from '../components/Providers'
import Footer from '../components/Footer'
import B2bServices from '../components/B2bServices'
import ChatModal from '../components/ChatModal'
import Contact from '../components/Contact'
import { legalNoticeData } from '../data/legal/legalNotice'
import { LEGAL_CONFIG } from '../data/legal/legalConfig'
import { en } from '../locales/en'
import { es } from '../locales/es'
import { ua } from '../locales/ua'
import { de } from '../locales/de'
import { POST as handleChatPost } from '../../app/api/chat/route'
import * as contactsModule from '../lib/contacts'

const LOCALES = ['en', 'ua', 'es', 'de'] as const
const DICTS = { en, ua, es, de } as const

describe('Phase 1 Audit Remediation Specification (TDD)', () => {
  it('REQ-1: provides honest pre-alta Legal Notice data across all 4 locales with zero em dashes', () => {
    expect(LEGAL_CONFIG.enableFiscalAvisoLegal).toBe(false)

    for (const locale of LOCALES) {
      const page = legalNoticeData[locale]
      expect(page.title.length).toBeGreaterThan(3)
      expect(page.sections.length).toBeGreaterThanOrEqual(6)

      const serialized = JSON.stringify(page)
      expect(serialized).not.toMatch(/[—–]/)
      expect(serialized).not.toMatch(/NIF:\s*[0-9A-Z]/i)
      expect(serialized).toMatch(/50/)
    }
  })

  it('REQ-1 & REQ-4: renders 1-click Legal Notice link in Footer and softens pre-alta invoicing claims', async () => {
    for (const locale of LOCALES) {
      const footerNotice = DICTS[locale].footer.legalNotice
      expect(footerNotice).not.toMatch(/Invoicing|Facturación|Rechnungsstellung|виставлення рахунків/i)
      expect(footerNotice).not.toMatch(/[—–]/)
    }

    const { unmount } = render(
      <Providers initialLang="es">
        <Footer />
      </Providers>,
    )
    const avisoLink = await screen.findByRole('link', { name: 'Aviso Legal' })
    expect(avisoLink).toHaveAttribute('href', '/es/legal-notice')
    unmount()
  })

  it('REQ-2: renders persistent non-dismissible EU AI Act Art. 50(1) disclosure in ChatModal and Contact console', async () => {
    const { unmount } = render(
      <Providers initialLang="en">
        <ChatModal open onClose={() => {}} />
      </Providers>,
    )

    const banner = screen.getByTestId('ai-act-disclosure')
    expect(banner).toBeInTheDocument()
    expect(banner).toHaveAttribute('role', 'note')
    expect(banner.textContent).toMatch(/EU AI Act Art\. 50/i)
    expect(banner.querySelector('button')).toBeNull()
    unmount()

    render(
      <Providers initialLang="es">
        <Contact />
      </Providers>,
    )
    await vi.waitFor(() => {
      const embeddedBanner = screen.getByTestId('ai-act-disclosure')
      expect(embeddedBanner.textContent).toMatch(/Aviso Art\. 50 EU AI Act/i)
    })
  })

  it('REQ-2: emits X-AI-Interaction header and aiDisclosure metadata from POST /api/chat', async () => {
    const req = new Request('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '198.51.100.77',
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'What tech stack does this portfolio use?' }],
        locale: 'en',
      }),
    })

    const res = await handleChatPost(req)
    expect(res.status).toBe(200)
    expect(res.headers.get('X-AI-Interaction')).toBe('true')

    const rawMeta = res.headers.get('X-Chat-Metadata')
    expect(rawMeta).toBeTruthy()
    const parsed = JSON.parse(decodeURIComponent(rawMeta!)) as { aiDisclosure?: boolean }
    expect(parsed.aiDisclosure).toBe(true)
  })

  it('REQ-3: provides valid RFC 9116 public/.well-known/security.txt without raw email addresses', () => {
    const secPath = join(process.cwd(), 'public', '.well-known', 'security.txt')
    expect(existsSync(secPath)).toBe(true)

    const content = readFileSync(secPath, 'utf8')
    expect(content).toContain('Contact: https://www.yusupovartur.com/en#contact')
    expect(content).toContain('Canonical: https://www.yusupovartur.com/.well-known/security.txt')
    expect(content).toMatch(/Expires:\s*2027-/)
    expect(content).not.toContain('@')
    expect(content).not.toContain('mailto:')
  })

  it('REQ-5: replaces low-ticket micro-niches with high-LTV B2B segments and renders Scope & Pricing block without hardcoded euro prices', () => {
    for (const locale of LOCALES) {
      const b2bSerialized = JSON.stringify(DICTS[locale].b2bServices)
      expect(b2bSerialized).not.toMatch(/carpinter|woodworking|Handwerk|деревооброб/i)
      expect(b2bSerialized).not.toMatch(/[—–]/)

      const pricingSerialized = JSON.stringify(DICTS[locale].b2bServices.pricingTransparency)
      expect(pricingSerialized).not.toContain('€')
    }

    render(
      <Providers initialLang="en">
        <B2bServices />
      </Providers>,
    )

    const block = screen.getByTestId('pricing-transparency-block')
    expect(block).toBeInTheDocument()
    expect(screen.getByText('How Project Scope & Pricing Work')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Launch Interactive AI Scope Estimator/i })).toBeInTheDocument()
  })

  it('REQ-6: opens Telegram / WhatsApp directly on 1st click while decoding Base64 only at click time', async () => {
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    const whatsAppSpy = vi.spyOn(contactsModule, 'openWhatsAppDirect').mockImplementation(() => {})

    render(
      <Providers initialLang="es">
        <Contact />
      </Providers>,
    )

    const telegramText = await screen.findByText('Escribir por Telegram (1 clic)')
    const telegramCard = telegramText.closest('a')
    expect(telegramCard).toBeTruthy()
    expect(telegramCard).toHaveAttribute('href', '#')

    fireEvent.click(telegramCard!)

    await vi.waitFor(() => {
      expect(windowOpenSpy).toHaveBeenCalledTimes(1)
    })

    const whatsAppText = await screen.findByText('Escribir por WhatsApp (1 clic)')
    const whatsAppCard = whatsAppText.closest('a')
    expect(whatsAppCard).toBeTruthy()
    fireEvent.click(whatsAppCard!)

    await vi.waitFor(() => {
      expect(whatsAppSpy).toHaveBeenCalledWith('es')
    })

    windowOpenSpy.mockRestore()
    whatsAppSpy.mockRestore()
  })
})
