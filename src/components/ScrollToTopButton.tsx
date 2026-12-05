'use client'

import { useEffect, useState } from 'react'
import {
  LuArrowUp as ArrowUp,
} from 'react-icons/lu'
import { useOptionalLanguage } from '../contexts/LanguageContext'

const SCROLL_TOP_LABELS = {
  en: 'Scroll to top',
  ua: 'Повернутися вгору',
  es: 'Volver arriba',
  de: 'Nach oben scrollen',
} as const

const ScrollToTopButton = () => {
  const [showBtn, setShowBtn] = useState(false)
  const languageCtx = useOptionalLanguage()
  const lang = languageCtx?.lang ?? 'en'
  const ariaLabel = SCROLL_TOP_LABELS[lang] || SCROLL_TOP_LABELS.en

  useEffect(() => {
    const handleScroll = () => {
      setShowBtn(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <button type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-40 p-2.5 sm:p-3 rounded-full shadow-lg transition-all duration-300 ease-out transform
        bg-gradient-to-r from-purple-600 to-blue-600 dark:from-lime-500 dark:to-lime-600 
        text-white hover:text-white dark:hover:text-slate-950
        hover:shadow-xl hover:shadow-purple-500/25 dark:hover:shadow-lime-500/25
        hover:-translate-y-1 active:scale-95 active:translate-y-0
        ${
          showBtn
            ? 'opacity-95 dark:opacity-90 translate-y-0 scale-100'
            : 'opacity-0 translate-y-6 scale-75 pointer-events-none'
        }
       cursor-pointer`}
      aria-label={ariaLabel}
    >
      <ArrowUp className="h-5 w-5 sm:h-6 sm:w-6 animate-pulse" />
    </button>
  )
}

export default ScrollToTopButton
