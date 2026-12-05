'use client'

import { LuInfo as Info } from 'react-icons/lu'

interface AiDisclosureNoticeProps {
  text: string
  privacyHref: string
  privacyLabel: string
  compact?: boolean
}

export default function AiDisclosureNotice({
  text,
  privacyHref,
  privacyLabel,
  compact = false,
}: AiDisclosureNoticeProps) {
  const handlePrivacyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isSpa =
      typeof window !== 'undefined' &&
      (Boolean((window as unknown as { __IS_PORTFOLIO_SPA__?: boolean }).__IS_PORTFOLIO_SPA__) ||
        window.location.pathname.startsWith('/Portfolio') ||
        window.location.port === '5173' ||
        window.location.port === '4173')
    if (isSpa) {
      e.preventDefault()
      window.open(`https://www.yusupovartur.com${privacyHref}`, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div
      role="note"
      data-testid="ai-act-disclosure"
      className={`shrink-0 flex items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-800/80 bg-slate-100/80 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 ${
        compact ? 'px-4 py-1.5 text-[10px]' : 'px-6 sm:px-8 py-2 text-[11px]'
      }`}
    >
      <div className="flex items-center gap-1.5 min-w-0 leading-snug">
        <Info
          className="w-3.5 h-3.5 text-purple-600 dark:text-lime-400 shrink-0"
          aria-hidden="true"
        />
        <span>{text}</span>
      </div>
      <a
        href={privacyHref}
        onClick={handlePrivacyClick}
        className="shrink-0 font-semibold underline underline-offset-2 text-purple-700 dark:text-lime-400 hover:text-purple-900 dark:hover:text-lime-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400 rounded px-1 cursor-pointer"
      >
        {privacyLabel}
      </a>
    </div>
  )
}
