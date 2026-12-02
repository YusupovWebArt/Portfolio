/* eslint-disable react-refresh/only-export-components */
import type { Metadata } from 'next'
import LegalPageView from '../../../src/components/legal/LegalPageView'
import { legalNoticeData } from '../../../src/data/legal/legalNotice'
import { buildLegalBreadcrumbsJsonLd, serializeJsonLd } from '../../../src/lib/seo'

interface LegalNoticePageProps {
  params: Promise<{
    locale: string
  }>
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ua' }, { locale: 'es' }, { locale: 'de' }]
}

export async function generateMetadata({
  params,
}: LegalNoticePageProps): Promise<Metadata> {
  const { locale } = await params
  const isUa = locale === 'ua'
  const isEs = locale === 'es'
  const isDe = locale === 'de'

  const title = isUa
    ? 'Юридична інформація | Артур Юсупов'
    : isEs
      ? 'Aviso Legal | Artur Yusupov'
      : isDe
        ? 'Impressum & Rechtliche Hinweise | Artur Yusupov'
        : 'Legal Notice | Artur Yusupov'

  const description = isUa
    ? 'Юридична інформація сайту відповідно до LSSI-CE та ст. 50 EU AI Act: відомості про власника портфоліо, статус проєкту, інтелектуальну власність та прозорість ШІ.'
    : isEs
      ? 'Aviso Legal conforme a la Ley 34/2002 (LSSI-CE) y art. 50 del Reglamento Europeo de IA: titularidad del portfolio, estado actual, propiedad intelectual y transparencia de IA.'
      : isDe
        ? 'Impressum und rechtliche Hinweise gemäß spanischem LSSI-CE und Art. 50 EU AI Act: Inhaberschaft, Projektstatus, Urheberrecht und KI-Transparenz.'
        : 'Legal Notice under Spanish LSSI-CE and EU AI Act Art. 50: website ownership, portfolio status disclosure, intellectual property, and AI transparency.'

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.yusupovartur.com/${locale}/legal-notice`,
      languages: {
        en: 'https://www.yusupovartur.com/en/legal-notice',
        uk: 'https://www.yusupovartur.com/ua/legal-notice',
        es: 'https://www.yusupovartur.com/es/legal-notice',
        'es-ES': 'https://www.yusupovartur.com/es/legal-notice',
        de: 'https://www.yusupovartur.com/de/legal-notice',
        'de-DE': 'https://www.yusupovartur.com/de/legal-notice',
        'x-default': 'https://www.yusupovartur.com/en/legal-notice',
      },
    },
    openGraph: {
      title,
      description,
      url: `https://www.yusupovartur.com/${locale}/legal-notice`,
      siteName: 'Artur Yusupov - Portfolio & Web Engineering',
      locale: isUa ? 'uk_UA' : isEs ? 'es_ES' : isDe ? 'de_DE' : 'en_US',
      type: 'website',
    },
    robots: {
      index: false,
      follow: true,
    },
  }
}

export default async function LegalNoticePage({
  params,
}: LegalNoticePageProps) {
  const { locale } = await params
  const validLocale = (
    locale === 'es' || locale === 'ua' || locale === 'de' ? locale : 'en'
  ) as 'en' | 'ua' | 'es' | 'de'
  const data = legalNoticeData[validLocale]
  const breadcrumbsJsonLd = buildLegalBreadcrumbsJsonLd(data.title, 'legal-notice', validLocale)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbsJsonLd),
        }}
      />
      <LegalPageView data={data} locale={validLocale} />
    </>
  )
}
