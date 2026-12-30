'use client'

import Link from 'next/link'
import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from 'react'
import {
  LuArrowLeft as ArrowLeft,
  LuArrowRight as ArrowRight,
  LuArrowUpRight as ArrowUpRight,
  LuBookOpen as BookOpen,
  LuChevronLeft as ChevronLeft,
  LuChevronRight as ChevronRight,
  LuEye as Eye,
  LuX as X,
  LuExternalLink as ExternalLink,
  LuStar,
  LuCode as Code,
  LuSparkles as Sparkles,
  LuCpu as Cpu,
} from 'react-icons/lu'
import { Project, TechnologyItem } from './projects/project-types'
import { useLanguage } from '../contexts/LanguageContext'
import { projectRegistry } from '../lib/projectRegistry'
import { getRelatedProjects } from '../lib/projects'
import { useDialogA11y } from '../hooks/useDialogA11y'
import ProjectChatTrigger from './ProjectChatTrigger'
import { getServicesForProject } from '../data/services'

interface ProjectDetailProps {
  projectId?: number
  slug?: string
  initialProject?: Project
  onBack?: () => void
  onSelectProject?: (projectId: number) => void
}

const projects: Project[] = projectRegistry.map((item) => item.project)

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

const getTechFull = (tech: TechnologyItem): string =>
  typeof tech === 'string' ? tech : tech.full || tech.short

function metricValueClass(accent?: 'green' | 'darkGreen' | 'neutral') {
  switch (accent) {
    case 'neutral':
      return 'text-slate-900 dark:text-white'
    case 'darkGreen':
      return 'text-emerald-800 dark:text-emerald-300'
    default:
      return 'text-emerald-600 dark:text-emerald-400'
  }
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({
  projectId,
  slug,
  initialProject,
  onBack,
  onSelectProject,
}) => {
  const { lang, t } = useLanguage()
  const pr = t.projects
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [screenshotModal, setScreenshotModal] = useState<{
    isOpen: boolean
    isFullPage: boolean
    image: string
    title: string
    caption: string
  }>({
    isOpen: false,
    isFullPage: false,
    image: '',
    title: '',
    caption: '',
  })

  useEffect(() => {
    if (screenshotModal.isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [screenshotModal.isOpen])

  const screenshotModalRef = useRef<HTMLDivElement>(null)

  const closeScreenshotModal = useCallback(() => {
    setScreenshotModal({
      isOpen: false,
      isFullPage: false,
      image: '',
      title: '',
      caption: '',
    })
  }, [])

  useDialogA11y({
    isOpen: screenshotModal.isOpen,
    onClose: closeScreenshotModal,
    dialogRef: screenshotModalRef,
  })

  const thumbnailScrollRef = useRef<HTMLDivElement>(null)
  const [thumbScrollState, setThumbScrollState] = useState({
    canLeft: false,
    canRight: false,
    hasOverflow: false,
  })

  const [detailTab, setDetailTab] = useState<
    'stack' | 'features' | 'architecture' | 'case-study'
  >('stack')



  const updateThumbScrollState = useCallback(() => {
    const el = thumbnailScrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    const maxScroll = scrollWidth - clientWidth
    setThumbScrollState({
      canLeft: scrollLeft > 2,
      canRight: maxScroll > 2 && scrollLeft < maxScroll - 2,
      hasOverflow: maxScroll > 2,
    })
  }, [])

  const scrollThumbnails = useCallback((direction: 'left' | 'right') => {
    const el = thumbnailScrollRef.current
    if (!el) return
    const delta = Math.max(160, Math.floor(el.clientWidth * 0.75))
    el.scrollBy({
      left: direction === 'left' ? -delta : delta,
      behavior: 'smooth',
    })
  }, [])

  useEffect(() => {
    const el = thumbnailScrollRef.current
    if (!el) return
    updateThumbScrollState()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => updateThumbScrollState()) : null
    ro?.observe(el)
    el.addEventListener('scroll', updateThumbScrollState, { passive: true })
    return () => {
      ro?.disconnect()
      el.removeEventListener('scroll', updateThumbScrollState)
    }
  }, [projectId, updateThumbScrollState])

  /** Только горизонталь внутри ленты - scrollIntoView тянул весь document и уводил вниз к блоку со стеком. */
  const scrollActiveThumbHorizontal = useCallback(() => {
    const container = thumbnailScrollRef.current
    if (!container) return
    const node = container.querySelector(
      `[data-thumb-index="${currentImageIndex}"]`,
    ) as HTMLElement | null
    if (!node) return
    const left =
      node.offsetLeft - container.clientWidth / 2 + node.offsetWidth / 2
    container.scrollTo({
      left: Math.max(0, left),
      behavior: 'smooth',
    })
    requestAnimationFrame(updateThumbScrollState)
  }, [currentImageIndex, updateThumbScrollState])

  useEffect(() => {
    const id = requestAnimationFrame(() => scrollActiveThumbHorizontal())
    return () => cancelAnimationFrame(id)
  }, [currentImageIndex, projectId, slug, scrollActiveThumbHorizontal])

  // Scroll immediately to top and reset slide/tab on project mount or change
  useIsomorphicLayoutEffect(() => {
    window.scrollTo(0, 0)
    setCurrentImageIndex(0)
    setDetailTab('stack')
    const strip = thumbnailScrollRef.current
    if (strip) strip.scrollLeft = 0
  }, [projectId, slug])

  const project =
    initialProject ||
    (slug
      ? projectRegistry.find((p) => p.slug === slug.toLowerCase())?.project
      : projects.find((p) => p.id === projectId))

  const relatedProjects = React.useMemo(() => {
    if (!project) return []
    return getRelatedProjects(project, projects, 3)
  }, [project])

  const hasArchitecture = Boolean(
    project?.architecture?.rows?.length &&
      project?.architecture?.description?.trim(),
  )
  const hasCaseStudy = Boolean(
    project?.challenges?.length || project?.solutions?.length,
  )

  const tabOrder = React.useMemo<Array<'stack' | 'features' | 'architecture' | 'case-study'>>(() => [
    'stack',
    'features',
    ...(hasArchitecture ? (['architecture'] as const) : []),
    ...(hasCaseStudy ? (['case-study'] as const) : []),
  ], [hasArchitecture, hasCaseStudy])

  // Touch swipe gestures to switch tabs on mobile by swiping across content
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)

  const modalTouchStartX = useRef<number | null>(null)
  const modalTouchStartY = useRef<number | null>(null)
  const carouselTouchStartX = useRef<number | null>(null)
  const carouselTouchStartY = useRef<number | null>(null)

  const nextImage = useCallback(() => {
    if (!project || project.images.length === 0) return
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length)
  }, [project])

  const prevImage = useCallback(() => {
    if (!project || project.images.length === 0) return
    setCurrentImageIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length,
    )
  }, [project])

  const nextModalImage = useCallback(() => {
    if (!project || project.images.length <= 1) return
    setScreenshotModal((prev) => {
      if (prev.isFullPage) return prev
      const currentIndex = project.images.findIndex((img) => img.src === prev.image)
      const nextIdx = (currentIndex + 1) % project.images.length
      setCurrentImageIndex(nextIdx)
      return {
        ...prev,
        image: project.images[nextIdx].src,
        caption: project.images[nextIdx].caption || `Screenshot ${nextIdx + 1}`,
      }
    })
  }, [project])

  const prevModalImage = useCallback(() => {
    if (!project || project.images.length <= 1) return
    setScreenshotModal((prev) => {
      if (prev.isFullPage) return prev
      const currentIndex = project.images.findIndex((img) => img.src === prev.image)
      const prevIdx = (currentIndex - 1 + project.images.length) % project.images.length
      setCurrentImageIndex(prevIdx)
      return {
        ...prev,
        image: project.images[prevIdx].src,
        caption: project.images[prevIdx].caption || `Screenshot ${prevIdx + 1}`,
      }
    })
  }, [project])

  const handleModalTouchStart = (e: React.TouchEvent) => {
    if (screenshotModal.isFullPage) return
    modalTouchStartX.current = e.touches[0].clientX
    modalTouchStartY.current = e.touches[0].clientY
  }

  const handleModalTouchEnd = (e: React.TouchEvent) => {
    if (screenshotModal.isFullPage) return
    if (modalTouchStartX.current === null || modalTouchStartY.current === null) return
    const diffX = modalTouchStartX.current - e.changedTouches[0].clientX
    const diffY = modalTouchStartY.current - e.changedTouches[0].clientY
    modalTouchStartX.current = null
    modalTouchStartY.current = null

    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        nextModalImage()
      } else {
        prevModalImage()
      }
    }
  }

  const handleCarouselTouchStart = (e: React.TouchEvent) => {
    carouselTouchStartX.current = e.touches[0].clientX
    carouselTouchStartY.current = e.touches[0].clientY
  }

  const handleCarouselTouchEnd = (e: React.TouchEvent) => {
    if (carouselTouchStartX.current === null || carouselTouchStartY.current === null) return
    const diffX = carouselTouchStartX.current - e.changedTouches[0].clientX
    const diffY = carouselTouchStartY.current - e.changedTouches[0].clientY
    carouselTouchStartX.current = null
    carouselTouchStartY.current = null

    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        nextImage()
      } else {
        prevImage()
      }
    }
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Project not found
          </h2>
          {onBack ? (
            <button
              onClick={onBack}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer"
              type="button"
            >
              {pr.backToProjects}
            </button>
          ) : (
            <Link
              href={`/${lang}#projects`}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors inline-block cursor-pointer"
            >
              {pr.backToProjects}
            </Link>
          )}
        </div>
      </div>
    )
  }

  const openScreenshotModal = () => {
    const currentImg = project.images[currentImageIndex] ?? project.images[0]
    if (!currentImg) return
    setScreenshotModal({
      isOpen: true,
      isFullPage: false,
      image: currentImg.src,
      title: project.title,
      caption: currentImg.caption || `Screenshot ${currentImageIndex + 1}`,
    })
  }

  const hasDistinctFullScreenshot = Boolean(
    project.fullScreenshot &&
      !project.fullScreenshot.includes('/thumbs/') &&
      project.fullScreenshot !== project.image &&
      !project.images.some((img) => img.src === project.fullScreenshot),
  )

  const openFullScreenshotModal = () => {
    const fullPagePath = project.fullScreenshot
    if (!fullPagePath || !hasDistinctFullScreenshot) return

    setScreenshotModal({
      isOpen: true,
      isFullPage: true,
      image: fullPagePath,
      title: project.title,
      caption: 'Full page layout screenshot',
    })
  }

  const hasGithub = Boolean(project.githubUrl && project.githubUrl !== '#')
  const hasSecondary = Boolean(project.secondaryUrl && project.secondaryUrl !== '#')
  const metrics = project.detailMetrics ?? []


  const activeTab =
    detailTab === 'architecture' && !hasArchitecture
      ? 'stack'
      : detailTab === 'case-study' && !hasCaseStudy
        ? 'stack'
        : detailTab

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = tabOrder.indexOf(activeTab)
    let targetIndex = -1

    if (e.key === 'ArrowRight') {
      targetIndex = (currentIndex + 1) % tabOrder.length
    } else if (e.key === 'ArrowLeft') {
      targetIndex = (currentIndex - 1 + tabOrder.length) % tabOrder.length
    } else if (e.key === 'Home') {
      targetIndex = 0
    } else if (e.key === 'End') {
      targetIndex = tabOrder.length - 1
    }

    if (targetIndex !== -1) {
      e.preventDefault()
      const targetTab = tabOrder[targetIndex]
      setDetailTab(targetTab)
      const tabBtn = document.getElementById(`tab-project-${targetTab}`)
      tabBtn?.focus()
    }
  }


  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
    touchStartY.current = e.touches[0]?.clientY ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return
    const touch = e.changedTouches[0]
    if (!touch) return
    const deltaX = touch.clientX - touchStartX.current
    const deltaY = touch.clientY - touchStartY.current

    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      const currentIndex = tabOrder.indexOf(activeTab)
      if (deltaX < 0 && currentIndex < tabOrder.length - 1) {
        setDetailTab(tabOrder[currentIndex + 1])
      } else if (deltaX > 0 && currentIndex > 0) {
        setDetailTab(tabOrder[currentIndex - 1])
      }
    }

    touchStartX.current = null
    touchStartY.current = null
  }

  // Concise tab labels on mobile for clean fit
  const stackShort = lang === 'ua' ? 'Стек' : 'Stack'
  const featuresShort =
    lang === 'ua'
      ? 'Функції'
      : lang === 'es'
        ? 'Funciones'
        : lang === 'de'
          ? 'Funktionen'
          : 'Features'
  const architectureShort =
    lang === 'ua'
      ? 'Архітектура'
      : lang === 'es'
        ? 'Arquitectura'
        : lang === 'de'
          ? 'Architektur'
          : 'Arch'
  const caseStudyShort =
    lang === 'ua'
      ? 'Кейс'
      : lang === 'es'
        ? 'Caso'
        : lang === 'de'
          ? 'Fallstudie'
          : 'Case'

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 sm:pb-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label={pr.breadcrumb} className="mb-4">
        <ol className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <li className="flex items-center gap-2">
            <a href={`/${lang}`} className="hover:text-purple-600 dark:hover:text-lime-400 transition-colors cursor-pointer">
              {pr.home}
            </a>
            <span aria-hidden="true">/</span>
          </li>
          <li className="flex items-center gap-2">
            <a href={`/${lang}#projects`} className="hover:text-purple-600 dark:hover:text-lime-400 transition-colors cursor-pointer">
              {pr.sectionTitle}
            </a>
            <span aria-hidden="true">/</span>
          </li>
          <li className="flex items-center">
            <span aria-current="page" className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-none">
              {project.title}
            </span>
          </li>
        </ol>
      </nav>

      {/* Back button */}
      {onBack ? (
        <button
          onClick={onBack}
          type="button"
          className="mb-6 md:mb-8 flex w-full items-center justify-start gap-2 text-left text-sm sm:text-base font-semibold text-purple-600 dark:text-lime-400 hover:text-purple-700 dark:hover:text-lime-300 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
          <span>{pr.backToProjects}</span>
        </button>
      ) : (
        <Link
          href={`/${lang}#projects`}
          className="mb-6 md:mb-8 flex w-full items-center justify-start gap-2 text-left text-sm sm:text-base font-semibold text-purple-600 dark:text-lime-400 hover:text-purple-700 dark:hover:text-lime-300 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
          <span>{pr.backToProjects}</span>
        </Link>
      )}

      <section className="rounded-2xl bg-neutral-100 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 p-4 sm:p-6 md:p-8 lg:p-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="space-y-4">
            <div
              className="group relative bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-slate-200/90 dark:border-slate-600 cursor-zoom-in select-none"
              onClick={openScreenshotModal}
              onTouchStart={handleCarouselTouchStart}
              onTouchEnd={handleCarouselTouchEnd}
            >
              <img
                src={(project.images[currentImageIndex] ?? project.images[0])?.src || project.image}
                alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                title={`${project.title} screenshot ${currentImageIndex + 1}`}
                loading="lazy"
                style={{
                  viewTransitionName: `project-thumb-${project.id}`,
                }}
                className="w-full aspect-[16/10] object-cover sm:object-contain bg-slate-900/5 dark:bg-slate-950/40 transition-all"
              />

              {project.images.length > 1 && (
                <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-black/60 dark:bg-black/70 backdrop-blur-md text-white text-xs font-medium border border-white/10 pointer-events-none flex items-center gap-1.5 shadow-sm">
                  <span>{currentImageIndex + 1}</span>
                  <span className="text-white/40">/</span>
                  <span>{project.images.length}</span>
                </div>
              )}

              {project.images.length > 1 && (
                <>
                  <button type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      prevImage()
                    }}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/75 text-white/90 hover:text-white p-2 rounded-full shadow-md backdrop-blur-md border border-white/15 transition-all hover:scale-105 z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                    type="button"
                    aria-label={pr.previousImage}
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </button>
                  <button type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      nextImage()
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/75 text-white/90 hover:text-white p-2 rounded-full shadow-md backdrop-blur-md border border-white/15 transition-all hover:scale-105 z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                    type="button"
                    aria-label={pr.nextImage}
                  >
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </>
              )}

              {project.images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 pointer-events-none">
                  {project.images.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentImageIndex
                          ? 'w-4 bg-white'
                          : 'w-1.5 bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              )}

              {project.images.length > 0 && (
                <button type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    openScreenshotModal()
                  }}
                  className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-black/60 hover:bg-black/80 text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium shadow backdrop-blur-md border border-white/15 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  title={pr.zoom}
                  type="button"
                >
                  <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  {pr.zoom}
                </button>
              )}
            </div>

            {project.images.length > 1 && (
              <div className="flex min-w-0 items-center gap-1.5 pb-2 sm:pb-3">
                {thumbScrollState.hasOverflow && (
                  <button
                    type="button"
                    aria-label={pr.scrollThumbsLeft}
                    aria-disabled={!thumbScrollState.canLeft}
                    onClick={() => thumbScrollState.canLeft && scrollThumbnails('left')}
                    className={`hidden sm:flex h-14 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 sm:h-15 sm:w-8 ${
                      thumbScrollState.canLeft
                        ? 'hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer'
                        : 'cursor-not-allowed opacity-35'
                    }`}
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
                <div
                  ref={thumbnailScrollRef}
                  className="scrollbar-none flex min-w-0 flex-1 flex-nowrap gap-2 overflow-x-auto overflow-y-visible scroll-smooth py-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                >
                  {project.images.map((img, index) => (
                    <button
                      key={index}
                      type="button"
                      data-thumb-index={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                        index === currentImageIndex
                          ? 'border-purple-600 dark:border-lime-400 ring-2 ring-purple-600/30 dark:ring-lime-400/30 ring-offset-1 dark:ring-offset-slate-900 shadow-sm'
                          : 'border-slate-300/70 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500 opacity-75 hover:opacity-100'
                      }`}
                      aria-label={`${pr.screenshot} ${index + 1}`}
                      aria-current={index === currentImageIndex ? 'true' : undefined}
                    >
                      <img
                        src={img.src}
                        alt={img.caption || project.title}
                        title={img.caption || project.title}
                        loading="lazy"
                        className="w-18 h-12 sm:w-22 sm:h-14 aspect-[16/10] object-cover"
                        onLoad={updateThumbScrollState}
                      />
                    </button>
                  ))}
                </div>
                {thumbScrollState.hasOverflow && (
                  <button
                    type="button"
                    aria-label={pr.scrollThumbsRight}
                    aria-disabled={!thumbScrollState.canRight}
                    onClick={() => thumbScrollState.canRight && scrollThumbnails('right')}
                    className={`hidden sm:flex h-14 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 sm:h-15 sm:w-8 ${
                      thumbScrollState.canRight
                        ? 'hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer'
                        : 'cursor-not-allowed opacity-35'
                    }`}
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
            {hasDistinctFullScreenshot && (
              <button
                onClick={openFullScreenshotModal}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-lime-500/10 dark:hover:bg-lime-500/15 text-purple-700 dark:text-lime-400 border border-purple-200/80 dark:border-lime-500/20 px-4 py-3 text-sm font-semibold transition-all shadow-sm active:scale-[0.99] cursor-pointer"
                type="button"
              >
                <Eye className="w-4 h-4" aria-hidden />
                {pr.fullPageLayout}
              </button>
            )}
          </div>

          <div className="flex flex-col gap-6 min-w-0">
            {project.isPersonal && (
              <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-purple-100 dark:bg-lime-500/20 text-purple-700 dark:text-lime-300 border border-purple-300 dark:border-lime-500/30">
                <LuStar aria-hidden="true" className="w-3 h-3 fill-current" />
                <span>
                  {lang === 'ua'
                    ? 'Власний флагманський продукт'
                    : lang === 'es'
                      ? 'Producto propio destacado'
                      : lang === 'de'
                        ? 'Eigenes Flaggschiff-Produkt'
                        : 'Personal Flagship Product'}
                </span>
              </div>
            )}
            {project.detailHeroLine && (
              <p className="text-xs sm:text-sm font-medium tracking-wide text-slate-600 dark:text-slate-400 uppercase">
                {project.detailHeroLine}
              </p>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
              {project.title}
            </h1>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
              {lang === 'ua' && project.fullDescriptionUa
                ? project.fullDescriptionUa
                : lang === 'es' && project.fullDescriptionEs
                  ? project.fullDescriptionEs
                  : lang === 'de' && project.fullDescriptionDe
                    ? project.fullDescriptionDe
                    : project.fullDescription}
            </p>

            {metrics.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {metrics.map((m, i) => (
                  <div
                    key={`${m.label}-${i}`}
                    className="rounded-xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-600 px-4 py-3"
                  >
                    <p
                      className={`text-xl sm:text-2xl font-bold tabular-nums ${metricValueClass(m.accent)}`}
                    >
                      {m.value}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-3 pt-1">
              {project.liveUrl && project.liveUrl !== '#' && (hasGithub || hasSecondary) ? (
                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-col sm:gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3 sm:px-4 py-3 text-xs sm:text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition truncate cursor-pointer"
                  >
                    <span>{pr.liveSite}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden />
                  </a>
                  {hasGithub && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-slate-900 dark:border-slate-300 bg-white dark:bg-transparent text-slate-900 dark:text-white px-3 sm:px-4 py-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/50 transition truncate cursor-pointer"
                    >
                      <span>GitHub</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden />
                    </a>
                  )}
                  {hasSecondary && project.secondaryUrl && (
                    <a
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-slate-900 dark:border-slate-300 bg-white dark:bg-transparent text-slate-900 dark:text-white px-3 sm:px-4 py-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/50 transition truncate cursor-pointer"
                    >
                      <span>{project.secondaryLabel || 'Chrome Web Store'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden />
                    </a>
                  )}
                </div>
              ) : (
                <>
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-3 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition cursor-pointer"
                    >
                      {pr.liveSite}
                      <ArrowUpRight className="w-4 h-4" aria-hidden />
                    </a>
                  )}
                  {hasGithub && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900 dark:border-slate-300 bg-white dark:bg-transparent text-slate-900 dark:text-white px-4 py-3 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer"
                    >
                      GitHub
                      <ArrowRight className="w-4 h-4" aria-hidden />
                    </a>
                  )}
                  {hasSecondary && project.secondaryUrl && (
                    <a
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900 dark:border-slate-300 bg-white dark:bg-transparent text-slate-900 dark:text-white px-4 py-3 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer"
                    >
                      {project.secondaryLabel || 'Chrome Web Store'}
                      <ArrowUpRight className="w-4 h-4" aria-hidden />
                    </a>
                  )}
                </>
              )}
              {project.deepDiveBlogSlug && (() => {
                const isSpa =
                  typeof window !== 'undefined' &&
                  (Boolean(
                    (window as unknown as { __IS_PORTFOLIO_SPA__?: boolean })
                      .__IS_PORTFOLIO_SPA__,
                  ) ||
                    window.location.hostname.includes('github.io') ||
                    window.location.pathname.startsWith('/Portfolio'))
                const blogHref = isSpa
                  ? `https://www.yusupovartur.com/${lang}/blog/${project.deepDiveBlogSlug}`
                  : `/${lang}/blog/${project.deepDiveBlogSlug}`
                return (
                  <a
                    href={blogHref}
                    target={isSpa ? '_blank' : undefined}
                    rel={isSpa ? 'noopener noreferrer' : undefined}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-100 hover:bg-purple-200 dark:bg-lime-500/10 dark:hover:bg-lime-500/20 text-purple-700 dark:text-lime-400 border border-purple-200/70 dark:border-lime-500/25 px-4 py-3 text-sm font-semibold transition cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden />
                    <span>
                      {lang === 'ua'
                        ? 'Повний розбір архітектури та механізмів'
                        : lang === 'es'
                          ? 'Análisis profundo de arquitectura y mecanismos'
                          : lang === 'de'
                            ? 'Architektur- & Fallstudien-Analyse'
                            : 'Architecture & Case Study Deep-Dive'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden />
                  </a>
                )
              })()}
              {(() => {
                const currentSlug = slug || project.title.toLowerCase().replace(/\s+/g, '-')
                const relatedServices = getServicesForProject(currentSlug)
                if (relatedServices.length === 0) return null
                const relService = relatedServices[0]
                const validLoc = (lang === 'es' || lang === 'ua' || lang === 'de' ? lang : 'en') as 'en' | 'ua' | 'es' | 'de'
                const serviceContent = relService.content[validLoc] || relService.content.en
                const isSpa =
                  typeof window !== 'undefined' &&
                  (Boolean((window as unknown as { __IS_PORTFOLIO_SPA__?: boolean }).__IS_PORTFOLIO_SPA__) ||
                    window.location.hostname.includes('github.io') ||
                    window.location.pathname.startsWith('/Portfolio'))
                const serviceHref = isSpa
                  ? `https://www.yusupovartur.com/${lang}/services/${relService.slug}`
                  : `/${lang}/services/${relService.slug}`

                return (
                  <a
                    href={serviceHref}
                    target={isSpa ? '_blank' : undefined}
                    rel={isSpa ? 'noopener noreferrer' : undefined}
                    className="inline-flex w-full items-center justify-between gap-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200/80 dark:border-purple-800/60 p-3 text-xs font-semibold transition group cursor-pointer"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <Sparkles className="w-3.5 h-3.5 shrink-0 text-purple-600 dark:text-lime-400" aria-hidden />
                      <span className="truncate">
                        {lang === 'ua'
                          ? `Послуга: ${serviceContent.badge}`
                          : lang === 'es'
                            ? `Servicio B2B: ${serviceContent.badge}`
                            : lang === 'de'
                              ? `B2B-Leistung: ${serviceContent.badge}`
                              : `B2B Service: ${serviceContent.badge}`}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden />
                  </a>
                )
              })()}
              <ProjectChatTrigger
                projectSlug={slug || project.title.toLowerCase().replace(/\s+/g, '-')}
                projectTitle={project.title}
                lang={lang}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Секция: Technical Stack / Key Features - табы */}
      <section className="mt-12">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-600 dark:bg-slate-700">
          {/* Segmented Pill Tab Bar (iOS & Material 3 style) */}
          <div className="relative p-2 sm:p-2.5 border-b border-slate-200/80 dark:border-slate-600 bg-slate-100/70 dark:bg-slate-800/60">
            {tabOrder.length > 2 && (
              <div
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-200/90 dark:from-slate-800/95 to-transparent sm:hidden z-10"
                aria-hidden="true"
              />
            )}
            <div
              className={`p-1 rounded-xl sm:rounded-2xl bg-slate-200/70 dark:bg-slate-900/60 gap-1.5 ${
                tabOrder.length === 2
                  ? 'grid grid-cols-2'
                  : tabOrder.length === 3
                    ? 'flex overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth sm:grid sm:grid-cols-3'
                    : 'flex overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth sm:grid sm:grid-cols-4'
              }`}
              role="tablist"
              aria-label={pr.tabsLabel}
              onKeyDown={handleTabKeyDown}
            >
              <button
                type="button"
                role="tab"
                id="tab-project-stack"
                aria-selected={activeTab === 'stack'}
                aria-controls="panel-project-stack"
                aria-label={pr.tabs.stack}
                tabIndex={activeTab === 'stack' ? 0 : -1}
                onClick={() => setDetailTab('stack')}
                className={`shrink-0 snap-start flex-1 px-3.5 sm:px-4 py-2.5 sm:py-3 inline-flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-lg sm:rounded-xl transition-all duration-200 cursor-pointer ${
                  activeTab === 'stack'
                    ? 'bg-white dark:bg-slate-700 text-purple-700 dark:text-lime-400 font-bold shadow-xs border border-slate-200/70 dark:border-slate-600'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/40 dark:hover:bg-slate-800/40'
                }`}
              >
                <Code className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-purple-600 dark:text-lime-400" aria-hidden="true" />
                <span className="sm:hidden">{stackShort}</span>
                <span className="hidden sm:inline">{pr.tabs.stack}</span>
              </button>
              <button
                type="button"
                role="tab"
                id="tab-project-features"
                aria-selected={activeTab === 'features'}
                aria-controls="panel-project-features"
                aria-label={pr.tabs.features}
                tabIndex={activeTab === 'features' ? 0 : -1}
                onClick={() => setDetailTab('features')}
                className={`shrink-0 snap-start flex-1 px-3.5 sm:px-4 py-2.5 sm:py-3 inline-flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-lg sm:rounded-xl transition-all duration-200 cursor-pointer ${
                  activeTab === 'features'
                    ? 'bg-white dark:bg-slate-700 text-purple-700 dark:text-lime-400 font-bold shadow-xs border border-slate-200/70 dark:border-slate-600'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/40 dark:hover:bg-slate-800/40'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-purple-600 dark:text-lime-400" aria-hidden="true" />
                <span className="sm:hidden">{featuresShort}</span>
                <span className="hidden sm:inline">{pr.tabs.features}</span>
              </button>
              {hasArchitecture && (
                <button
                  type="button"
                  role="tab"
                  id="tab-project-architecture"
                  aria-selected={activeTab === 'architecture'}
                  aria-controls="panel-project-architecture"
                  aria-label={pr.tabs.architecture}
                  tabIndex={activeTab === 'architecture' ? 0 : -1}
                  onClick={() => setDetailTab('architecture')}
                  className={`shrink-0 snap-start flex-1 px-3.5 sm:px-4 py-2.5 sm:py-3 inline-flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-lg sm:rounded-xl transition-all duration-200 cursor-pointer ${
                    activeTab === 'architecture'
                      ? 'bg-white dark:bg-slate-700 text-purple-700 dark:text-lime-400 font-bold shadow-xs border border-slate-200/70 dark:border-slate-600'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/40 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-purple-600 dark:text-lime-400" aria-hidden="true" />
                  <span className="sm:hidden">{architectureShort}</span>
                  <span className="hidden sm:inline">{pr.tabs.architecture}</span>
                </button>
              )}
              {hasCaseStudy && (
                <button
                  type="button"
                  role="tab"
                  id="tab-project-case-study"
                  aria-selected={activeTab === 'case-study'}
                  aria-controls="panel-project-case-study"
                  aria-label={pr.tabs.caseStudy}
                  tabIndex={activeTab === 'case-study' ? 0 : -1}
                  onClick={() => setDetailTab('case-study')}
                  className={`shrink-0 snap-start flex-1 px-3.5 sm:px-4 py-2.5 sm:py-3 inline-flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-lg sm:rounded-xl transition-all duration-200 cursor-pointer ${
                    activeTab === 'case-study'
                      ? 'bg-white dark:bg-slate-700 text-purple-700 dark:text-lime-400 font-bold shadow-xs border border-slate-200/70 dark:border-slate-600'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/40 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-purple-600 dark:text-lime-400" aria-hidden="true" />
                  <span className="sm:hidden">{caseStudyShort}</span>
                  <span className="hidden sm:inline">{pr.tabs.caseStudy}</span>
                </button>
              )}
            </div>
          </div>

          <div
            className="p-4 sm:p-8"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {activeTab === 'stack' && (
              <div
                id="panel-project-stack"
                role="tabpanel"
                tabIndex={0}
                aria-labelledby="tab-project-stack"
                className="focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              >
                {/* Проверяем, используется ли новая структура с категориями */}
                {Array.isArray(project.technologies) ? (
                  // Старая структура - отображаем как сетку с точками
                  <div className="grid sm:grid-cols-2 gap-3">
                    {project.technologies.map((tech, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600"
                      >
                        <div className="w-2 h-2 rounded-full bg-purple-500 dark:bg-lime-500 flex-shrink-0"></div>
                        <span className="text-slate-700 dark:text-slate-300 font-medium">
                          {getTechFull(tech as TechnologyItem)}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  // Новая структура с категориями
                  <div className="space-y-3">
                {/* Frontend */}
                {project.technologies.frontend &&
                  project.technologies.frontend.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        Frontend:
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.frontend.map((tech, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Backend */}
                {project.technologies.backend &&
                  project.technologies.backend.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        Backend:
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.backend.map((tech, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* API */}
                {project.technologies.api &&
                  project.technologies.api.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        API:
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.api.map((tech, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Content Management */}
                {project.technologies.contentManagement &&
                  project.technologies.contentManagement.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        {lang === 'ua'
                          ? 'Управління контентом (CMS):'
                          : lang === 'es'
                            ? 'Gestión de contenidos (CMS):'
                            : lang === 'de'
                              ? 'Content-Management (CMS):'
                              : 'Content Management:'}
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.contentManagement.map(
                          (tech, idx) => (
                            <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}

                {/* DevOps & Security */}
                {project.technologies.devopsSecurity &&
                  project.technologies.devopsSecurity.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        {lang === 'ua'
                          ? 'DevOps та безпека:'
                          : lang === 'es'
                            ? 'DevOps y seguridad:'
                            : lang === 'de'
                              ? 'DevOps & Sicherheit:'
                              : 'DevOps & Security:'}
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.devopsSecurity.map(
                          (tech, idx) => (
                            <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}

                {/* Analytics */}
                {project.technologies.analytics &&
                  project.technologies.analytics.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        {lang === 'ua'
                          ? 'Аналітика:'
                          : lang === 'es'
                            ? 'Analítica:'
                            : lang === 'de'
                              ? 'Analytik:'
                              : 'Analytics:'}
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.analytics.map((tech, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* AI Tools */}
                {project.technologies.aiTools &&
                  project.technologies.aiTools.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        {lang === 'ua'
                          ? 'AI-інструменти:'
                          : lang === 'es'
                            ? 'Herramientas de IA:'
                            : lang === 'de'
                              ? 'KI-Tools:'
                              : 'AI Tools:'}
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.aiTools.map((tech, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* SEO */}
                {project.technologies.seo &&
                  project.technologies.seo.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        SEO:
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.seo.map((tech, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Technical Optimization */}
                {project.technologies.technicalOptimization &&
                  project.technologies.technicalOptimization.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        {lang === 'ua'
                          ? 'Технічна оптимізація:'
                          : lang === 'es'
                            ? 'Optimización técnica:'
                            : lang === 'de'
                              ? 'Technische Optimierung:'
                              : 'Technical Optimization:'}
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.technicalOptimization.map(
                          (tech, idx) => (
                            <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}

                {/* Digital Marketing */}
                {project.technologies.digitalMarketing &&
                  project.technologies.digitalMarketing.length > 0 && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                        {lang === 'ua'
                          ? 'Цифровий маркетинг:'
                          : lang === 'es'
                            ? 'Marketing digital:'
                            : lang === 'de'
                              ? 'Digitales Marketing:'
                              : 'Digital Marketing:'}
                      </h4>
                      <ul className="list-none space-y-2 text-slate-600 dark:text-slate-300">
                        {project.technologies.digitalMarketing.map(
                          (tech, idx) => (
                            <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                          >
                            <span className="text-purple-600 dark:text-lime-400 font-bold shrink-0 select-none mt-0.5" aria-hidden="true">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{getTechFull(tech)}</span>
                          </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}
              </div>
            )}
              </div>
            )}

            {activeTab === 'features' && (
              <div
                id="panel-project-features"
                role="tabpanel"
                tabIndex={0}
                aria-labelledby="tab-project-features"
                className="focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              >
                <ul className="space-y-4">
                  {project.features.map((feature, index) => {
                // Type guard для проверки объекта ProjectFeature
                const isProjectFeature = (
                  feature: unknown,
                ): feature is { title: string; description: string } => {
                  return (
                    typeof feature === 'object' &&
                    feature !== null &&
                    'title' in feature &&
                    'description' in feature &&
                    typeof feature.title === 'string' &&
                    typeof feature.description === 'string'
                  )
                }

                if (isProjectFeature(feature)) {
                  const feat = feature as unknown as {
                    title: string
                    titleUa?: string
                    titleEs?: string
                    titleDe?: string
                    description: string
                    descriptionUa?: string
                    descriptionEs?: string
                    descriptionDe?: string
                  }
                  const fTitle =
                    lang === 'ua' && feat.titleUa
                      ? feat.titleUa
                      : lang === 'es' && feat.titleEs
                        ? feat.titleEs
                        : lang === 'de' && feat.titleDe
                          ? feat.titleDe
                          : feat.title
                  const fDesc =
                    lang === 'ua' && feat.descriptionUa
                      ? feat.descriptionUa
                      : lang === 'es' && feat.descriptionEs
                        ? feat.descriptionEs
                        : lang === 'de' && feat.descriptionDe
                          ? feat.descriptionDe
                          : feat.description

                  return (
                    <li key={index} className="space-y-2">
                      <div className="flex items-start space-x-3">
                        <span className="w-2 h-2 rounded-full bg-purple-500 dark:bg-lime-500 mt-2 flex-shrink-0"></span>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                            {fTitle}
                          </h4>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            {fDesc}
                          </p>
                        </div>
                      </div>
                    </li>
                  )
                } else {
                  // Старый формат - просто текст или React.ReactNode
                  return (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-500 dark:bg-lime-500 mt-2 flex-shrink-0"></span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {typeof feature === 'string'
                          ? feature
                          : React.isValidElement(feature)
                            ? feature
                            : ''}
                      </span>
                    </li>
                  )
                }
                  })}
                </ul>
              </div>
            )}

            {activeTab === 'architecture' && hasArchitecture && project.architecture && (
              <div
                id="panel-project-architecture"
                role="tabpanel"
                tabIndex={0}
                aria-labelledby="tab-project-architecture"
                className="space-y-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              >
                {project.architecture.rows.map((row, rowIdx) => (
                  <div
                    key={rowIdx}
                    className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4"
                  >
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 sm:mt-2 sm:w-24">
                      {row.rowLabel}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-2">
                      {row.steps.map((step, stepIdx) => (
                        <React.Fragment key={`${rowIdx}-${stepIdx}`}>
                          {stepIdx > 0 && (
                            <span
                              className="text-slate-400 dark:text-slate-400"
                              aria-hidden
                            >
                              →
                            </span>
                          )}
                          <span
                            className={`inline-flex rounded-full border px-3 py-1.5 text-sm font-medium ${
                              step.highlight
                                ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-500 dark:bg-sky-900/50 dark:text-sky-100'
                                : 'border-slate-300 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200'
                            }`}
                          >
                            {step.label}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                  {lang === 'ua' && project.architecture.descriptionUa
                    ? project.architecture.descriptionUa
                    : lang === 'es' && project.architecture.descriptionEs
                      ? project.architecture.descriptionEs
                      : lang === 'de' && project.architecture.descriptionDe
                        ? project.architecture.descriptionDe
                        : project.architecture.description}
                </div>
              </div>
            )}

            {activeTab === 'case-study' && hasCaseStudy && (
              <div
                id="panel-project-case-study"
                role="tabpanel"
                tabIndex={0}
                aria-labelledby="tab-project-case-study"
                className="space-y-6 animate-fade-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              >
                {(() => {
                  const challengesList =
                    lang === 'ua' && project.challengesUa
                      ? project.challengesUa
                      : lang === 'es' && project.challengesEs
                        ? project.challengesEs
                        : lang === 'de' && project.challengesDe
                          ? project.challengesDe
                          : project.challenges
                  const solutionsList =
                    lang === 'ua' && project.solutionsUa
                      ? project.solutionsUa
                      : lang === 'es' && project.solutionsEs
                        ? project.solutionsEs
                        : lang === 'de' && project.solutionsDe
                          ? project.solutionsDe
                          : project.solutions

                  return (
                    <>
                      {challengesList && challengesList.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {lang === 'ua'
                              ? 'Виклики:'
                              : lang === 'es'
                                ? 'Desafíos afrontados:'
                                : lang === 'de'
                                  ? 'Herausforderungen:'
                                  : 'Challenges Faced:'}
                          </h4>
                          <ul className="space-y-2">
                            {challengesList.map((challenge, index) => (
                              <li key={index} className="flex items-start space-x-3">
                                <div className="w-2 h-2 rounded-full bg-red-500 dark:bg-orange-500 mt-2 flex-shrink-0"></div>
                                <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                  {challenge}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {solutionsList && solutionsList.length > 0 && (
                        <div className="pt-2">
                          <h4 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {lang === 'ua'
                              ? 'Реалізовані рішення:'
                              : lang === 'es'
                                ? 'Soluciones implementadas:'
                                : lang === 'de'
                                  ? 'Umgesetzte Lösungen:'
                                  : 'Solutions Implemented:'}
                          </h4>
                          <ul className="space-y-2">
                            {solutionsList.map((solution, index) => (
                              <li key={index} className="flex items-start space-x-3">
                                <div className="w-2 h-2 rounded-full bg-blue-500 dark:bg-lime-500 mt-2 flex-shrink-0"></div>
                                <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                  {solution}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  )
                })()}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="py-12 bg-slate-50/80 dark:bg-slate-900/60 border-t border-slate-200/70 dark:border-white/5 transition-colors duration-300">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {lang === 'ua'
                    ? 'Схожі проєкти та кейси'
                    : lang === 'es'
                      ? 'Proyectos y casos de estudio relacionados'
                      : lang === 'de'
                        ? 'Ähnliche Fallstudien & Projekte'
                        : 'Related Case Studies & Projects'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {lang === 'ua'
                    ? 'Ознайомтеся з іншими роботами у схожому стеку та бізнес-домені'
                    : lang === 'es'
                      ? 'Explora otros proyectos con tecnología y objetivos similares'
                      : lang === 'de'
                        ? 'Entdecken Sie weitere Arbeiten mit ähnlichem Tech-Stack und vergleichbaren Geschäftszielen'
                        : 'Explore other works with similar technical stack and domain requirements'}
                </p>
              </div>
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-lime-400 hover:text-purple-700 dark:hover:text-lime-300 transition cursor-pointer"
                >
                  <span>
                    {lang === 'ua'
                      ? 'Всі проєкти'
                      : lang === 'es'
                        ? 'Ver todos'
                        : lang === 'de'
                          ? 'Alle Projekte'
                          : 'View all projects'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((relProj) => {
                const relDesc =
                  lang === 'es' && relProj.descriptionEs
                    ? relProj.descriptionEs
                    : lang === 'ua' && relProj.descriptionUa
                      ? relProj.descriptionUa
                      : lang === 'de' && relProj.descriptionDe
                        ? relProj.descriptionDe
                        : relProj.description
                const relSlug = projectRegistry.find((p) => p.project.id === relProj.id)?.slug
                const basePath =
                  typeof window !== 'undefined' && window.location.pathname.startsWith('/Portfolio')
                    ? '/Portfolio'
                    : ''
                const targetUrl = relSlug ? `${basePath}/${lang}/projects/${relSlug}` : undefined

                const handleNavigate = () => {
                  if (onSelectProject) {
                    onSelectProject(relProj.id)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }

                return (
                  <div
                    key={relProj.id}
                    onClick={handleNavigate}
                    className={`bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-700/60 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-purple-300 dark:hover:border-lime-500/30 transition-all duration-300 group ${
                      onSelectProject ? 'cursor-pointer' : ''
                    }`}
                  >
                    <div>
                      <div className="relative overflow-hidden rounded-xl h-40 mb-3 bg-slate-100 dark:bg-slate-900">
                        <img
                          src={relProj.images[0]?.src || relProj.image}
                          alt={relProj.title}
                          title={relProj.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-800 dark:text-lime-400 bg-purple-100 dark:bg-lime-500/20 px-2.5 py-0.5 rounded-full">
                          {relProj.category[0] || 'Web Development'}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1">
                        {relProj.title}
                      </h4>
                      <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                        {relDesc}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                      {onSelectProject ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleNavigate()
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 dark:text-lime-400 hover:text-purple-900 dark:hover:text-lime-300 transition cursor-pointer"
                        >
                          <span>{pr.viewProject || 'View Case Study'}</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                        </button>
                      ) : targetUrl ? (
                        <Link
                          href={targetUrl}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 dark:text-lime-400 hover:text-purple-900 dark:hover:text-lime-300 transition cursor-pointer"
                        >
                          <span>{pr.viewProject || 'View Case Study'}</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                        </Link>
                      ) : (
                        <span className="text-xs font-semibold text-slate-500">Case Study</span>
                      )}
                      {relProj.liveUrl && relProj.liveUrl !== '#' && (
                        <a
                          href={relProj.liveUrl}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          aria-label={`${pr.liveSite}: ${relProj.title}`}
                          className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition p-1 cursor-pointer"
                          title={pr.liveSite}
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/*
  Screenshot Modal
*/}
      {screenshotModal.isOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 sm:bg-black/85 backdrop-blur-md sm:backdrop-blur-lg sm:p-4 md:p-6 sm:items-center sm:justify-center"
          onClick={closeScreenshotModal}
        >
          {(() => {
            const modalImageIndex = project
              ? project.images.findIndex((img) => img.src === screenshotModal.image)
              : -1
            const currentModalIndex = modalImageIndex >= 0 ? modalImageIndex : currentImageIndex
            const isCarouselSlide =
              !screenshotModal.isFullPage &&
              project.images.length > 1 &&
              modalImageIndex >= 0

            return (
              <div
                ref={screenshotModalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="screenshot-modal-title"
                tabIndex={-1}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full h-full sm:h-auto sm:max-h-[92vh] sm:max-w-5xl bg-neutral-950 sm:bg-slate-900/95 sm:rounded-2xl sm:shadow-2xl sm:border sm:border-slate-800 flex flex-col overflow-hidden focus:outline-none"
              >
                {/* Top Bar Header */}
                <div className="relative z-40 flex items-center justify-between w-full px-4 py-3 sm:px-6 sm:py-3.5 bg-gradient-to-b from-black/80 via-black/40 to-transparent sm:bg-slate-900/80 sm:border-b sm:border-slate-800 backdrop-blur-sm">
                  <div className="flex items-center gap-2 min-w-0">
                    {isCarouselSlide ? (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs sm:text-sm font-medium border border-white/10 backdrop-blur-md">
                        <span>{currentModalIndex + 1}</span>
                        <span className="text-white/40">/</span>
                        <span>{project.images.length}</span>
                      </div>
                    ) : (
                      <span className="text-white/90 text-xs sm:text-sm font-semibold truncate max-w-[220px] sm:max-w-md">
                        {screenshotModal.title}
                      </span>
                    )}
                  </div>

                  {/* Close Button with 44px minimum tap target */}
                  <button
                    className="text-white/80 hover:text-white p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all backdrop-blur-md cursor-pointer border border-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    onClick={closeScreenshotModal}
                    title={pr.close}
                    aria-label={pr.close}
                    type="button"
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>

                {/* Middle Image Viewport */}
                <div
                  className="flex-1 min-h-0 relative flex items-center justify-center p-2 sm:p-4 w-full overflow-hidden select-none touch-pan-y"
                  onTouchStart={handleModalTouchStart}
                  onTouchEnd={handleModalTouchEnd}
                >
                  {screenshotModal.isFullPage ? (
                    <div className="w-full h-full overflow-y-auto max-h-[75vh] sm:max-h-[70vh] green-scrollbar rounded-lg">
                      <img
                        src={screenshotModal.image}
                        alt={screenshotModal.title}
                        title={screenshotModal.title}
                        className="w-full h-auto shadow-2xl mx-auto"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img
                        src={screenshotModal.image}
                        alt={screenshotModal.caption || screenshotModal.title}
                        title={screenshotModal.caption || screenshotModal.title}
                        className="max-w-full max-h-[75vh] sm:max-h-[70vh] object-contain drop-shadow-2xl mx-auto select-none transition-all duration-200"
                      />
                    </div>
                  )}

                  {/* Navigation Arrows for Desktop & Tablet */}
                  {isCarouselSlide && (
                    <>
                      <button
                        onClick={prevModalImage}
                        className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/15 transition-all hover:scale-105 z-30 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                        type="button"
                        aria-label={pr.previousImage}
                      >
                        <ChevronLeft size={24} aria-hidden="true" />
                      </button>
                      <button
                        onClick={nextModalImage}
                        className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/15 transition-all hover:scale-105 z-30 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                        type="button"
                        aria-label={pr.nextImage}
                      >
                        <ChevronRight size={24} aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                {/* Bottom Caption Bar */}
                <div className="relative z-40 px-4 py-3 sm:px-6 sm:py-3.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent sm:bg-slate-900/80 sm:border-t sm:border-slate-800 backdrop-blur-sm text-left">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3
                        id="screenshot-modal-title"
                        className="text-white text-sm sm:text-base font-bold truncate"
                      >
                        {screenshotModal.title}
                      </h3>
                      {screenshotModal.caption && (
                        <p className="text-slate-300 text-xs sm:text-sm mt-0.5 line-clamp-2 sm:line-clamp-none">
                          {screenshotModal.caption}
                        </p>
                      )}
                    </div>

                    {/* Mobile Navigation Chevrons inside bottom bar */}
                    {isCarouselSlide && (
                      <div className="flex sm:hidden items-center gap-1.5 shrink-0">
                        <button
                          onClick={prevModalImage}
                          className="p-2 rounded-full bg-white/10 active:bg-white/20 text-white border border-white/15 transition cursor-pointer"
                          type="button"
                          aria-label={pr.previousImage}
                        >
                          <ChevronLeft size={18} aria-hidden="true" />
                        </button>
                        <button
                          onClick={nextModalImage}
                          className="p-2 rounded-full bg-white/10 active:bg-white/20 text-white border border-white/15 transition cursor-pointer"
                          type="button"
                          aria-label={pr.nextImage}
                        >
                          <ChevronRight size={18} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })()}
        </div>
      )}
    </div>
  )
}

export default ProjectDetail
