'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import {
  LuSend as Send,
  LuBot as Bot,
  LuUser as User,
  LuX as X,
  LuTrash2 as Trash2,
  LuSparkles as Sparkles,
  LuDatabase as Database,
  LuCopy as Copy,
  LuCheck as Check,
  LuSquare as Square,
  LuMaximize2 as Maximize2,
  LuMinimize2 as Minimize2,
  LuLayers as Layers,
  LuCpu as Cpu,
  LuWrench as Wrench,
  LuChevronDown as ChevronDown,
  LuChevronUp as ChevronUp,
} from 'react-icons/lu'

import { FAQ, Message } from '../data/chatFaq'
import { useLanguage } from '../contexts/LanguageContext'
import { useDialogA11y } from '../hooks/useDialogA11y'
import ProjectToolCard from './chat/ProjectToolCard'
import FormattedChatText from './chat/FormattedChatText'
import ContactActionCard from './chat/ContactActionCard'
import StackComparisonCard from './chat/StackComparisonCard'
import ProjectEstimateCalculatorCard from './chat/ProjectEstimateCalculatorCard'
import ServiceRecommendationCard from './chat/ServiceRecommendationCard'
import AiDisclosureNotice from './chat/AiDisclosureNotice'

export interface ProjectChatContextDetail {
  projectSlug: string
  projectTitle: string
}

let chatModalMessageIdCounter = 0

async function readStreamText(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  onUpdate: (fullText: string) => void,
): Promise<string> {
  const decoder = new TextDecoder()
  let accumulated = ''
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    accumulated += decoder.decode(value, { stream: true })
    onUpdate(accumulated)
  }
  return accumulated
}

const ChatModal = ({
  open,
  onClose,
}: {
  open?: boolean
  onClose?: () => void
}) => {
  const { lang, t } = useLanguage()
  const ct = t.contact.chatbot
  const [internalOpen, setInternalOpen] = useState(false)
  const [projectContext, setProjectContext] = useState<ProjectChatContextDetail | null>(null)

  const isModalOpen = (open ?? false) || internalOpen

  const abortControllerRef = useRef<AbortController | null>(null)

  const handleClose = useCallback(() => {
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
    setInternalOpen(false)
    onClose?.()
  }, [onClose])

  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('portfolio_chat_modal_messages')
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as Array<Omit<Message, 'timestamp'> & { timestamp?: string }>
          return parsed.map((m) => ({
            ...m,
            timestamp: m.timestamp ? new Date(m.timestamp) : undefined,
          }))
        } catch {
          // Fallback to default
        }
      }
    }
    return [
      {
        id: 'welcome',
        from: 'bot',
        text: ct.welcomeMessage,
        source: ct.defaultSource,
        timestamp: new Date(),
      },
    ]
  })

  useEffect(() => {
    const handleContextEvent = (event: Event) => {
      event.stopImmediatePropagation()
      const customEvent = event as CustomEvent<ProjectChatContextDetail>
      if (customEvent.detail) {
        setProjectContext(customEvent.detail)
        setInternalOpen(true)
      }
    }

    const handleOpenChat = (event: Event) => {
      event.stopImmediatePropagation()
      const customEvent = event as CustomEvent<{ messages?: Message[]; mode?: string }>
      if (customEvent.detail?.messages && customEvent.detail.messages.length > 1) {
        setMessages(customEvent.detail.messages)
      }
      if (customEvent.detail?.mode === 'estimator') {
        const estimatorIntro =
          lang === 'ua'
            ? 'Скористайтеся інтерактивним калькулятором нижче, щоб розрахувати орієнтовні терміни та обсяг робіт для вашого проєкту:'
            : lang === 'es'
              ? 'Utiliza la calculadora interactiva a continuación para estimar el alcance y cronograma de entrega de tu proyecto:'
              : lang === 'de'
                ? 'Nutzen Sie den interaktiven Kalkulator unten, um den geschätzten Umfang und Zeitplan für Ihr Projekt zu berechnen:'
                : 'Use the interactive estimator below to calculate estimated delivery turnaround and scope for your project:'
        setMessages((prev) =>
          prev.some((m) => m.showEstimateCalculator)
            ? prev
            : [
                ...prev,
                {
                  id: `bot-event-estimator-${Date.now()}`,
                  from: 'bot',
                  text: estimatorIntro,
                  source: ct.defaultSource,
                  showEstimateCalculator: true,
                  timestamp: new Date(),
                },
              ],
        )
      }
      setInternalOpen(true)
    }

    window.addEventListener('open-ai-chat-context', handleContextEvent)
    window.addEventListener('open-ai-chat', handleOpenChat)
    window.addEventListener('close-ai-chat', handleClose)

    // Support URL Deep Linking (?chat=open, ?chat=estimator, ?chat=comparison, ?chat=<project-slug>, ?project=<slug>)
    const checkDeepLink = () => {
      try {
        const params = new URLSearchParams(window.location.search)
        const chatParam = params.get('chat')?.toLowerCase()
        const projectParam = params.get('project')
        const titleParam = params.get('title')

        if (projectParam) {
          setProjectContext({
            projectSlug: projectParam,
            projectTitle: titleParam || projectParam,
          })
          setInternalOpen(true)
        }

        if (chatParam) {
          setInternalOpen(true)
          if (chatParam === 'estimator' || chatParam === 'calculator') {
            const estimatorIntro =
              lang === 'ua'
                ? 'Скористайтеся інтерактивним калькулятором нижче, щоб розрахувати орієнтовні терміни та обсяг робіт для вашого проєкту:'
                : lang === 'es'
                  ? 'Utiliza la calculadora interactiva a continuación para estimar el alcance y cronograma de entrega de tu proyecto:'
                  : lang === 'de'
                    ? 'Nutzen Sie den interaktiven Kalkulator unten, um den geschätzten Umfang und Zeitplan für Ihr Projekt zu berechnen:'
                    : 'Use the interactive estimator below to calculate estimated delivery turnaround and scope for your project:'

            setMessages((prev) =>
              prev.some((m) => m.showEstimateCalculator)
                ? prev
                : [
                    ...prev,
                    {
                      id: `bot-deeplink-estimator-${Date.now()}`,
                      from: 'bot',
                      text: estimatorIntro,
                      source: ct.defaultSource,
                      showEstimateCalculator: true,
                      timestamp: new Date(),
                    },
                  ],
            )
          } else if (chatParam === 'comparison' || chatParam === 'stack') {
            const stackIntro =
              lang === 'ua'
                ? 'Ось інтерактивна порівняльна матриця архітектур (Next.js 16, Headless WP, Custom PHP, Shopify):'
                : lang === 'es'
                  ? 'Aquí tienes la matriz comparativa interactiva de arquitecturas (Next.js 16, Headless WP, Custom PHP, Shopify):'
                  : lang === 'de'
                    ? 'Hier ist die interaktive Architektur-Vergleichsmatrix (Next.js 16, Headless WP, Custom PHP, Shopify):'
                    : 'Here is the interactive architecture comparison matrix (Next.js 16, Headless WP, Custom PHP, Shopify):'

            setMessages((prev) =>
              prev.some((m) => m.showStackComparison)
                ? prev
                : [
                    ...prev,
                    {
                      id: `bot-deeplink-stack-${Date.now()}`,
                      from: 'bot',
                      text: stackIntro,
                      source: ct.defaultSource,
                      showStackComparison: true,
                      timestamp: new Date(),
                    },
                  ],
            )
          } else if (chatParam === 'contact' || chatParam === 'hire') {
            setMessages((prev) =>
              prev.some((m) => m.showContactCard)
                ? prev
                : [
                    ...prev,
                    {
                      id: `bot-deeplink-contact-${Date.now()}`,
                      from: 'bot',
                      text: ct.welcomeMessage,
                      source: ct.defaultSource,
                      showContactCard: true,
                      timestamp: new Date(),
                    },
                  ],
            )
          } else if (
            chatParam !== 'open' &&
            chatParam !== 'true' &&
            chatParam !== '1' &&
            !projectParam
          ) {
            setProjectContext({
              projectSlug: chatParam,
              projectTitle: titleParam || chatParam,
            })
          }
        }
      } catch {
        // Ignore URLSearchParams errors in non-standard environments
      }
    }

    const deepLinkTimer = setTimeout(checkDeepLink, 0)
    window.addEventListener('popstate', checkDeepLink)

    return () => {
      clearTimeout(deepLinkTimer)
      window.removeEventListener('popstate', checkDeepLink)
      window.removeEventListener('open-ai-chat-context', handleContextEvent)
      window.removeEventListener('open-ai-chat', handleOpenChat)
      window.removeEventListener('close-ai-chat', handleClose)
    }
  }, [handleClose, ct.welcomeMessage, ct.defaultSource, lang])

  const modalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [liveAnnouncement, setLiveAnnouncement] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [isStreaming, setIsStreaming] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [showGeneralFaqs, setShowGeneralFaqs] = useState(false)

  useDialogA11y({
    isOpen: isModalOpen,
    onClose: handleClose,
    dialogRef: modalRef,
    initialFocusRef: inputRef,
  })
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    sessionStorage.setItem(
      'portfolio_chat_modal_messages',
      JSON.stringify(messages),
    )
  }, [messages])

  useEffect(() => {
    if (!isModalOpen) return

    const scrollToAppropriatePosition = () => {
      const container = messagesContainerRef.current
      if (!container || typeof container.scrollTo !== 'function') return

      if (messages.length <= 1) {
        container.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
        return
      }

      const lastMsg = messages[messages.length - 1]
      if (!lastMsg) return

      // If user message was just added or assistant is currently typing
      if (lastMsg.from === 'user' || isTyping) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'smooth',
        })
        return
      }

      // Do not fight user manual scrolling while tokens are actively streaming
      if (isStreaming) return

      // Bot message has arrived and assistant finished typing
      const userElements = container.querySelectorAll<HTMLElement>('[data-chat-message="user"]')
      const latestUserEl = userElements[userElements.length - 1]
      if (latestUserEl) {
        const targetScroll = Math.max(0, latestUserEl.offsetTop - 16)
        container.scrollTo({
          top: targetScroll,
          behavior: 'smooth',
        })
      } else {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'smooth',
        })
      }
    }

    const timer = setTimeout(scrollToAppropriatePosition, 60)
    return () => clearTimeout(timer)
  }, [messages, isTyping, isStreaming, isModalOpen])

  const handleCopyMessage = (id: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev))
      }, 1800)
    }
  }

  const handleStopGenerating = () => {
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
    setIsStreaming(false)
    setIsTyping(false)
  }

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return

    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    const userMessage: Message = {
      id: `user-${++chatModalMessageIdCounter}`,
      from: 'user',
      text: textToSend,
      timestamp: new Date(),
    }

    const previousConversation = messages
      .filter((m) => !m.id.startsWith('welcome') && m.id !== 'welcome')
      .map((m) => ({
        role: m.from === 'user' ? ('user' as const) : ('assistant' as const),
        content: m.text,
      }))

    const historyPayload = [
      ...previousConversation,
      { role: 'user' as const, content: textToSend },
    ]

    const answeredUserQuestions = [
      ...messages.filter((m) => m.from === 'user').map((m) => m.text),
      textToSend,
    ]

    const ragOptions = {
      projectSlug: projectContext?.projectSlug,
      projectTitle: projectContext?.projectTitle,
      locale: lang,
      history: previousConversation,
      answeredQuestions: answeredUserQuestions,
    }
    const initialSourceLabel = projectContext?.projectTitle
      ? lang === 'ua'
        ? `Hybrid RAG · Кейс ${projectContext.projectTitle}`
        : lang === 'es'
          ? `Hybrid RAG · Caso de estudio ${projectContext.projectTitle}`
          : lang === 'de'
            ? `Hybrid RAG · Fallstudie ${projectContext.projectTitle}`
            : `Hybrid RAG · ${projectContext.projectTitle} Case Study`
      : ct.defaultSource

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsTyping(true)
    setLiveAnnouncement(ct.a11y.typing)

    const isStaticHosting =
      typeof window !== 'undefined' &&
      (window.location.hostname.includes('github.io') ||
        window.location.pathname.startsWith('/Portfolio'))

    if (isStaticHosting) {
      // Direct autonomous local RAG synthesis without network /api/chat 404 on static hosting
      const {
        synthesizeLocalRagAnswer,
        getRagSourceLabel,
        getRelevantProjectCards,
        isHireOrContactQuery,
        isStackComparisonQuery,
        isEstimateOrCalculatorQuery,
        getContextualFollowUps,
        resolveBlogFromQueryOrContext,
        resolveTargetProject,
        resolveTargetService,
      } = await import('../lib/ai/rag')
      const sourceLabel = getRagSourceLabel(textToSend, ragOptions)
      const projectCards = getRelevantProjectCards(textToSend, ragOptions)
      const showContact = isHireOrContactQuery(textToSend)
      const showStack = isStackComparisonQuery(textToSend)
      const showEstimate = isEstimateOrCalculatorQuery(textToSend)
      const targetService = resolveTargetService ? resolveTargetService(textToSend) : undefined
      const followUps = getContextualFollowUps(textToSend, ragOptions)

      const resolvedBlog = resolveBlogFromQueryOrContext(textToSend, ragOptions)
      if (resolvedBlog) {
        const blogTitle =
          (resolvedBlog.title as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>)[lang] ||
          resolvedBlog.title.en
        setProjectContext({
          projectSlug: resolvedBlog.slug,
          projectTitle: blogTitle,
        })
      } else {
        const resolvedProject = resolveTargetProject(textToSend, ragOptions)
        if (
          resolvedProject &&
          resolvedProject.slug !== projectContext?.projectSlug
        ) {
          setProjectContext({
            projectSlug: resolvedProject.slug,
            projectTitle: resolvedProject.project.title,
          })
        }
      }

      setTimeout(() => {
        setIsTyping(false)
        const localAnswer = synthesizeLocalRagAnswer(textToSend, ragOptions)
        const botMessage: Message = {
          id: `bot-${++chatModalMessageIdCounter}`,
          from: 'bot',
          text: localAnswer,
          source: sourceLabel,
          showContactCard: showContact,
          showStackComparison: showStack,
          showEstimateCalculator: showEstimate,
          serviceCard: targetService,
          followUps,
          projects: projectCards.length > 0 ? projectCards : undefined,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botMessage])
        setLiveAnnouncement(localAnswer)
      }, 350)
      return
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          messages: historyPayload,
          projectSlug: projectContext?.projectSlug,
          projectTitle: projectContext?.projectTitle,
          locale: lang,
        }),
      })

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`)
      }

      const rawMetaHeader = response.headers.get('X-Chat-Metadata')
      let serverMeta: {
        sourceLabel?: string
        showContactCard?: boolean
        showStackComparison?: boolean
        showEstimateCalculator?: boolean
        serviceCard?: ServiceItem
        followUps?: string[]
        projects?: ChatProjectCardItem[]
        activeContext?: { projectSlug: string; projectTitle: string }
      } | null = null

      if (rawMetaHeader) {
        try {
          serverMeta = JSON.parse(decodeURIComponent(rawMetaHeader))
        } catch {
          serverMeta = null
        }
      }

      const botMessageId = `bot-${++chatModalMessageIdCounter}`
      setIsTyping(false)

      if (response.body) {
        setIsStreaming(true)
        const reader = response.body.getReader()

        setMessages((prev) => [
          ...prev,
          {
            id: botMessageId,
            from: 'bot',
            text: '',
            source: serverMeta?.sourceLabel || initialSourceLabel,
            timestamp: new Date(),
          },
        ])

        const streamedText = await readStreamText(reader, (latestText) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === botMessageId ? { ...msg, text: latestText } : msg,
            ),
          )
        })
        setIsStreaming(false)
        setLiveAnnouncement(streamedText)
      } else {
        const text = await response.text()
        setMessages((prev) => [
          ...prev,
          {
            id: botMessageId,
            from: 'bot',
            text,
            source: serverMeta?.sourceLabel || initialSourceLabel,
            timestamp: new Date(),
          },
        ])
        setLiveAnnouncement(text)
      }

      if (serverMeta) {
        if (
          serverMeta.activeContext &&
          serverMeta.activeContext.projectSlug !== projectContext?.projectSlug
        ) {
          setProjectContext(serverMeta.activeContext)
        }
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId
              ? {
                  ...msg,
                  source: serverMeta.sourceLabel || msg.source,
                  showContactCard: serverMeta.showContactCard,
                  showStackComparison: serverMeta.showStackComparison,
                  showEstimateCalculator: serverMeta.showEstimateCalculator,
                  serviceCard: serverMeta.serviceCard,
                  followUps: serverMeta.followUps,
                  projects:
                    serverMeta.projects && serverMeta.projects.length > 0
                      ? serverMeta.projects
                      : msg.projects,
                }
              : msg,
          ),
        )
      } else {
        void import('../lib/ai/rag')
          .then(
            ({
              getRagSourceLabel,
              getRelevantProjectCards,
              isHireOrContactQuery,
              isStackComparisonQuery,
              isEstimateOrCalculatorQuery,
              getContextualFollowUps,
              resolveBlogFromQueryOrContext,
              resolveTargetProject,
              resolveTargetService,
            }) => {
              const sourceLabel = getRagSourceLabel(textToSend, ragOptions)
              const projectCards = getRelevantProjectCards(textToSend, ragOptions)
              const showContact = isHireOrContactQuery(textToSend)
              const showStack = isStackComparisonQuery(textToSend)
              const showEstimate = isEstimateOrCalculatorQuery(textToSend)
              const targetService = resolveTargetService ? resolveTargetService(textToSend) : undefined
              const followUps = getContextualFollowUps(textToSend, ragOptions)

              const resolvedBlog = resolveBlogFromQueryOrContext(
                textToSend,
                ragOptions,
              )
              if (resolvedBlog) {
                const blogTitle =
                  (resolvedBlog.title as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>)[lang] ||
                  resolvedBlog.title.en
                setProjectContext({
                  projectSlug: resolvedBlog.slug,
                  projectTitle: blogTitle,
                })
              } else {
                const resolvedProject = resolveTargetProject(
                  textToSend,
                  ragOptions,
                )
                if (
                  resolvedProject &&
                  resolvedProject.slug !== projectContext?.projectSlug
                ) {
                  setProjectContext({
                    projectSlug: resolvedProject.slug,
                    projectTitle: resolvedProject.project.title,
                  })
                }
              }

              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === botMessageId
                    ? {
                        ...msg,
                        source: sourceLabel,
                        showContactCard: showContact,
                        showStackComparison: showStack,
                        showEstimateCalculator: showEstimate,
                        serviceCard: targetService,
                        followUps,
                        projects:
                          projectCards.length > 0 ? projectCards : msg.projects,
                      }
                    : msg,
                ),
              )
            },
          )
          .catch(() => {})
      }
    } catch (err) {
      setIsStreaming(false)
      if (err instanceof DOMException && err.name === 'AbortError') {
        setIsTyping(false)
        return
      }

      // Fallback to local autonomous RAG synthesis engine
      const {
        synthesizeLocalRagAnswer,
        getRagSourceLabel,
        getRelevantProjectCards,
        isHireOrContactQuery,
        isStackComparisonQuery,
        isEstimateOrCalculatorQuery,
        getContextualFollowUps,
        resolveBlogFromQueryOrContext,
        resolveTargetProject,
        resolveTargetService,
      } = await import('../lib/ai/rag')
      const sourceLabel = getRagSourceLabel(textToSend, ragOptions)
      const projectCards = getRelevantProjectCards(textToSend, ragOptions)
      const showContact = isHireOrContactQuery(textToSend)
      const showStack = isStackComparisonQuery(textToSend)
      const showEstimate = isEstimateOrCalculatorQuery(textToSend)
      const targetService = resolveTargetService ? resolveTargetService(textToSend) : undefined
      const followUps = getContextualFollowUps(textToSend, ragOptions)

      const resolvedBlog = resolveBlogFromQueryOrContext(textToSend, ragOptions)
      if (resolvedBlog) {
        const blogTitle =
          (resolvedBlog.title as Partial<Record<'en' | 'ua' | 'es' | 'de', string>>)[lang] ||
          resolvedBlog.title.en
        setProjectContext({
          projectSlug: resolvedBlog.slug,
          projectTitle: blogTitle,
        })
      } else {
        const resolvedProject = resolveTargetProject(textToSend, ragOptions)
        if (
          resolvedProject &&
          resolvedProject.slug !== projectContext?.projectSlug
        ) {
          setProjectContext({
            projectSlug: resolvedProject.slug,
            projectTitle: resolvedProject.project.title,
          })
        }
      }

      setTimeout(() => {
        setIsTyping(false)
        const fallbackAnswer = synthesizeLocalRagAnswer(textToSend, ragOptions)
        const botMessage: Message = {
          id: `bot-${++chatModalMessageIdCounter}`,
          from: 'bot',
          text: fallbackAnswer,
          source: sourceLabel,
          showContactCard: showContact,
          showStackComparison: showStack,
          showEstimateCalculator: showEstimate,
          serviceCard: targetService,
          followUps,
          projects: projectCards.length > 0 ? projectCards : undefined,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botMessage])
        setLiveAnnouncement(fallbackAnswer)
      }, 300)
    }
  }

  const handleClearChat = () => {
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
    setIsStreaming(false)
    setIsTyping(false)
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        from: 'bot',
        text: ct.welcomeMessage,
        source: 'Hybrid RAG · 71-Project Knowledge Base',
        timestamp: new Date(),
      },
    ])
    setLiveAnnouncement(ct.a11y.cleared)
  }

  const displayedMessages = messages.map((msg) => {
    if (msg.id === 'welcome' || msg.id.startsWith('welcome-')) {
      if (projectContext && messages.length === 1) {
        const contextWelcome =
          lang === 'ua'
            ? `Повідомлення про ШІ (ст. 50 EU AI Act): Ви спілкуєтеся з автоматизованим ШІ-асистентом. Активний контекст: **${projectContext.projectTitle}**. Я завантажив його архітектуру, технічний стек, ключові функції та інженерні рішення. Оберіть швидкий запит нижче або поставте своє запитання щодо цього проєкту!`
            : lang === 'es'
              ? `Aviso de IA (Art. 50 EU AI Act): Está interactuando con un asistente automatizado de IA. Contexto activo: **${projectContext.projectTitle}**. He cargado su arquitectura, stack técnico, funcionalidades clave y soluciones de ingeniería. Elige una consulta rápida abajo o haz cualquier pregunta sobre este proyecto.`
              : lang === 'de'
                ? `KI-Hinweis (Art. 50 EU AI Act): Sie interagieren mit einem automatisierten KI-Assistenten. Aktiver Kontext: **${projectContext.projectTitle}**. Ich habe Architektur, Tech-Stack, Schlüsselfunktionen und Engineering-Details geladen. Wählen Sie unten eine Schnellabfrage oder stellen Sie Ihre konkrete Frage zu diesem Projekt!`
                : `Automated AI Assistant (EU AI Act Art. 50): You are interacting with an automated AI system. Active context: **${projectContext.projectTitle}**. I have loaded its architecture, tech stack, key features, and engineering case study. Pick a quick query below or ask any specific question about this project!`
        const activeSource =
          lang === 'ua'
            ? `Активний кейс · ${projectContext.projectTitle}`
            : lang === 'es'
              ? `Caso de estudio activo · ${projectContext.projectTitle}`
              : lang === 'de'
                ? `Aktive Fallstudie · ${projectContext.projectTitle}`
                : `Active Case Study · ${projectContext.projectTitle}`
        return {
          ...msg,
          text: contextWelcome,
          source: activeSource,
        }
      }
      return {
        ...msg,
        text: ct.welcomeMessage,
        source: ct.defaultSource,
      }
    }
    return msg
  })

  if (!isModalOpen) return null

  const projectQuickItems = projectContext
    ? lang === 'ua'
      ? [
          {
            icon: Layers,
            title: 'Технічний стек і версії',
            subtitle: ct.quickQueryStack,
            prompt: `Запитати про ${projectContext.projectTitle}: ${ct.quickQueryStack}`,
          },
          {
            icon: Cpu,
            title: 'Системна архітектура',
            subtitle: ct.quickQueryArchitecture,
            prompt: `Запитати про ${projectContext.projectTitle}: ${ct.quickQueryArchitecture}`,
          },
          {
            icon: Sparkles,
            title: 'Ключові функції та метрики',
            subtitle: ct.quickQueryFeatures,
            prompt: `Запитати про ${projectContext.projectTitle}: ${ct.quickQueryFeatures}`,
          },
          {
            icon: Wrench,
            title: 'Інженерні виклики та рішення',
            subtitle: 'Які технічні виклики було вирішено?',
            prompt: `Запитати про ${projectContext.projectTitle}: Які технічні виклики та рішення реалізовано в проєкті?`,
          },
        ]
      : lang === 'es'
        ? [
            {
              icon: Layers,
              title: 'Stack Técnico y Versiones',
              subtitle: ct.quickQueryStack,
              prompt: `Preguntar sobre ${projectContext.projectTitle}: ${ct.quickQueryStack}`,
            },
            {
              icon: Cpu,
              title: 'Arquitectura del Sistema',
              subtitle: ct.quickQueryArchitecture,
              prompt: `Preguntar sobre ${projectContext.projectTitle}: ${ct.quickQueryArchitecture}`,
            },
            {
              icon: Sparkles,
              title: 'Funciones Clave y Métricas',
              subtitle: ct.quickQueryFeatures,
              prompt: `Preguntar sobre ${projectContext.projectTitle}: ${ct.quickQueryFeatures}`,
            },
            {
              icon: Wrench,
              title: 'Retos y Soluciones',
              subtitle: '¿Qué retos de ingeniería se resolvieron?',
              prompt: `Preguntar sobre ${projectContext.projectTitle}: ¿Qué retos de ingeniería y soluciones se implementaron?`,
            },
          ]
        : lang === 'de'
          ? [
              {
                icon: Layers,
                title: 'Tech-Stack & Versionen',
                subtitle: ct.quickQueryStack,
                prompt: `Frage zu ${projectContext.projectTitle}: ${ct.quickQueryStack}`,
              },
              {
                icon: Cpu,
                title: 'Systemarchitektur',
                subtitle: ct.quickQueryArchitecture,
                prompt: `Frage zu ${projectContext.projectTitle}: ${ct.quickQueryArchitecture}`,
              },
              {
                icon: Sparkles,
                title: 'Funktionen & Metriken',
                subtitle: ct.quickQueryFeatures,
                prompt: `Frage zu ${projectContext.projectTitle}: ${ct.quickQueryFeatures}`,
              },
              {
                icon: Wrench,
                title: 'Herausforderungen & Lösungen',
                subtitle: 'Welche technischen Herausforderungen wurden gelöst?',
                prompt: `Frage zu ${projectContext.projectTitle}: Welche technischen Herausforderungen und Lösungen wurden im Projekt umgesetzt?`,
              },
            ]
          : [
            {
              icon: Layers,
              title: 'Tech Stack & Versions',
              subtitle: ct.quickQueryStack,
              prompt: `Ask about ${projectContext.projectTitle}: ${ct.quickQueryStack}`,
            },
            {
              icon: Cpu,
              title: 'System Architecture',
              subtitle: ct.quickQueryArchitecture,
              prompt: `Ask about ${projectContext.projectTitle}: ${ct.quickQueryArchitecture}`,
            },
            {
              icon: Sparkles,
              title: 'Key Features & Metrics',
              subtitle: ct.quickQueryFeatures,
              prompt: `Ask about ${projectContext.projectTitle}: ${ct.quickQueryFeatures}`,
            },
            {
              icon: Wrench,
              title: 'Challenges & Solutions',
              subtitle: 'What engineering challenges were solved?',
              prompt: `Ask about ${projectContext.projectTitle}: What engineering challenges and solutions were implemented?`,
            },
          ]
    : []

  const inputPlaceholder = projectContext
    ? lang === 'ua'
      ? `Введіть запитання про ${projectContext.projectTitle}...`
      : lang === 'es'
        ? `Escribe una pregunta sobre ${projectContext.projectTitle}...`
        : lang === 'de'
          ? `Frage zu ${projectContext.projectTitle} eingeben...`
          : `Type a question about ${projectContext.projectTitle}...`
    : ct.placeholder

  // Dynamic contextual follow-ups from the latest bot message, or fallback to unanswered FAQ items
  const lastBotMsg = [...messages].reverse().find((m) => m.from === 'bot')
  const fallbackSuggestions = FAQ.filter(
    (faq) =>
      !messages.some(
        (m) =>
          m.from === 'user' &&
          (m.text === faq.question ||
            m.text === faq.questionUa ||
            m.text === faq.questionEs ||
            m.text === faq.questionDe),
      ),
  )
    .slice(0, 3)
    .map((faq) =>
      lang === 'ua'
        ? faq.questionUa
        : lang === 'es'
          ? faq.questionEs
          : lang === 'de'
            ? faq.questionDe
            : faq.question,
    )

  const suggestionChips: string[] =
    lastBotMsg?.followUps && lastBotMsg.followUps.length > 0
      ? lastBotMsg.followUps
      : fallbackSuggestions

  const copyLabel = ct.copyMessage
  const stopLabel = ct.stopGenerating

  const modalNode = (
    <div className="fixed inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-[70] p-3 sm:p-6 text-left transition-all duration-300">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-modal-title"
        className={`relative w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-left transition-all duration-300 ${
          isMaximized
            ? 'max-w-[1550px] w-[96vw] h-[95vh] h-[95dvh] max-h-[95vh] max-h-[95dvh]'
            : 'max-w-3xl lg:max-w-5xl xl:max-w-6xl h-[740px] sm:h-[780px] max-h-[92vh] max-h-[92dvh]'
        }`}
      >
        {/* Polite Screen Reader Live Region for Streaming and Typing Announcements */}
        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {liveAnnouncement}
        </div>
        
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-6 sm:px-8 py-4 border-b border-slate-200/60 dark:border-white/5 bg-slate-50/50 dark:bg-slate-950/20">
          <div className="flex items-center space-x-3.5 min-w-0">
            <div className="w-11 h-11 rounded-full bg-purple-100 dark:bg-lime-500/10 flex items-center justify-center text-purple-600 dark:text-lime-400 shrink-0 border border-purple-200/50 dark:border-lime-500/20">
              <Bot className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 id="chat-modal-title" className="font-bold text-slate-800 dark:text-white text-base leading-none truncate">
                  {ct.assistantName}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 dark:bg-lime-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-lime-400 border border-purple-200/60 dark:border-lime-500/30">
                  <Database className="w-2.5 h-2.5" aria-hidden="true" />
                  RAG Engine
                </span>
              </div>
              <div className="flex items-center space-x-1.5 mt-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" aria-hidden="true" />
                <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider truncate">
                  {ct.online}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={handleClearChat}
              className="p-2.5 sm:p-2 min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/5 rounded-full text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              title={ct.clearButton}
              aria-label={ct.clearButton}
              type="button"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
            <button type="button"
              onClick={() => setIsMaximized((prev) => !prev)}
              className="p-2.5 sm:p-2 min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/5 rounded-full text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              title={isMaximized ? ct.restoreWindow : ct.maximizeWindow}
              aria-label={isMaximized ? ct.restoreWindow : ct.maximizeWindow}
              type="button"
            >
              {isMaximized ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              onClick={handleClose}
              className="p-2.5 sm:p-2 min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/5 rounded-full text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              title={ct.closeChat}
              aria-label={ct.closeChat}
              type="button"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* EU AI Act Art. 50(1) Persistent Non-Dismissible Disclosure */}
        <AiDisclosureNotice
          text={ct.aiDisclosureShort}
          privacyHref={`/${lang}/privacy-policy`}
          privacyLabel={ct.aiPrivacyLink}
        />

        {/* Pinned Active Project Context Bar */}
        {projectContext && (
          <div className="shrink-0 flex items-center justify-between px-6 sm:px-8 py-2.5 bg-purple-50/90 dark:bg-lime-500/10 border-b border-purple-200/60 dark:border-lime-500/20 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-purple-700 dark:text-lime-300 truncate">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{ct.activeContext}: {projectContext.projectTitle}</span>
            </div>
            <button
              type="button"
              onClick={() => setProjectContext(null)}
              className="ml-2 inline-flex items-center gap-1 rounded-full px-3 py-1 sm:px-2.5 sm:py-0.5 min-h-[28px] sm:min-h-0 text-[10px] font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              title={ct.clearContext}
            >
              <span>{ct.resetContext}</span>
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Message Area */}
        <div
          ref={messagesContainerRef}
          role="region"
          tabIndex={0}
          aria-label={ct.a11y.logLabel}
          className="relative flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-5 space-y-5 bg-slate-50/30 dark:bg-slate-950/10 custom-scrollbar focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
        >
          {displayedMessages.map((msg) => {
            const isBot = msg.from === 'bot'
            return (
              <div
                key={msg.id}
                data-chat-message={isBot ? 'bot' : 'user'}
                className={`flex items-start space-x-3 ${
                  isBot ? 'justify-start' : 'justify-end space-x-reverse'
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs ${
                    isBot
                      ? 'bg-purple-100 dark:bg-lime-500/10 text-purple-600 dark:text-lime-400'
                      : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                  }`}
                  aria-hidden="true"
                >
                  {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`relative px-5 py-3.5 text-left rounded-2xl text-sm shadow-sm leading-relaxed ${
                    msg.showStackComparison ||
                    msg.showEstimateCalculator ||
                    Boolean(msg.serviceCard) ||
                    (msg.projects && msg.projects.length > 0)
                      ? 'w-full max-w-full'
                      : 'max-w-[88%] sm:max-w-3xl'
                  } ${
                    isBot
                      ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-sm border border-slate-200/50 dark:border-white/5'
                      : 'bg-purple-600 dark:bg-lime-500 text-white dark:text-slate-900 rounded-tr-sm font-medium'
                  }`}
                >
                  <FormattedChatText
                    text={msg.text}
                    srPrefix={`${isBot ? ct.a11y.assistantLabel : ct.a11y.userLabel}: `}
                    isBot={isBot}
                  />

                  {msg.showContactCard && (
                    <ContactActionCard
                      locale={lang}
                      onNavigateToContact={handleClose}
                    />
                  )}

                  {msg.showStackComparison && (
                    <StackComparisonCard
                      locale={lang}
                      onNavigateToContact={handleClose}
                    />
                  )}

                  {msg.showEstimateCalculator && (
                    <ProjectEstimateCalculatorCard
                      locale={lang}
                      onNavigateToContact={handleClose}
                    />
                  )}

                  {msg.serviceCard && (
                    <ServiceRecommendationCard
                      service={msg.serviceCard}
                      locale={lang}
                      onNavigate={handleClose}
                    />
                  )}

                  {msg.projects && msg.projects.length > 0 && (
                    <div
                      className={`mt-3 gap-3 ${
                        msg.projects.length > 1
                          ? 'grid grid-cols-1 md:grid-cols-2'
                          : 'space-y-2'
                      }`}
                    >
                      {msg.projects.map((proj) => (
                        <ProjectToolCard
                          key={proj.slug}
                          project={proj}
                          locale={lang}
                          onNavigate={handleClose}
                        />
                      ))}
                    </div>
                  )}

                  {isBot && msg.source && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Database className="w-3 h-3 text-purple-600 dark:text-lime-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">{msg.source}</span>
                      </div>
                      {msg.text && !msg.id.startsWith('welcome') && (
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg.id, msg.text)}
                          aria-label={copyLabel}
                          title={copyLabel}
                          className="inline-flex items-center justify-center gap-1 px-2 py-1 sm:px-1.5 sm:py-0.5 min-w-[28px] min-h-[28px] sm:min-w-0 sm:min-h-0 rounded-md text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3 h-3" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}

          {/* Project Context Quick Prompts inside chat log (initial open only) */}
          {projectContext && messages.length === 1 && !isTyping && (
            <div className="mt-2 ml-11 p-4 bg-purple-50/70 dark:bg-slate-800/70 border border-purple-200/60 dark:border-lime-500/25 rounded-2xl animate-fade-in space-y-3">
              <div className="text-[10px] font-bold text-purple-600 dark:text-lime-400 uppercase tracking-wider flex items-center justify-between">
                <span>{ct.quickQueriesHeader}: {projectContext.projectTitle}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {projectQuickItems.map((item, idx) => {
                  const IconComponent = item.icon
                  return (
                    <button type="button"
                      key={idx}
                      onClick={() => handleSend(item.prompt)}
                      className="text-left px-3.5 py-2.5 bg-white hover:bg-purple-50/60 dark:bg-slate-900 dark:hover:bg-slate-800/90 rounded-xl border border-purple-100 dark:border-lime-500/20 shadow-sm transition-all flex items-start gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
                      type="button"
                    >
                      <span className="mt-0.5 p-1.5 rounded-lg bg-purple-100/80 dark:bg-lime-500/10 text-purple-700 dark:text-lime-400 shrink-0">
                        <IconComponent className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-bold text-slate-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-lime-300 transition-colors">
                          {item.title}
                        </span>
                        <span className="block text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1">
                          {item.subtitle}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Initial FAQ Grid inside the chat log (collapsed by default when projectContext is active) */}
          {messages.length === 1 && !isTyping && (
            <div className="mt-3 ml-11 space-y-2.5 animate-fade-in">
              {projectContext ? (
                <button
                  type="button"
                  onClick={() => setShowGeneralFaqs((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100/80 hover:bg-slate-200/70 dark:bg-slate-800/70 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-white/10 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
                >
                  <span>
                    {showGeneralFaqs ? ct.hideGeneralFaqs : ct.showGeneralFaqs}
                  </span>
                  {showGeneralFaqs ? (
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              ) : (
                <div className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  {ct.faqHeader}
                </div>
              )}

              {(!projectContext || showGeneralFaqs) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FAQ.slice(0, 10).map((faq, idx) => {
                    const questionText =
                      lang === 'ua'
                        ? faq.questionUa
                        : lang === 'es'
                          ? faq.questionEs
                          : lang === 'de'
                            ? faq.questionDe
                            : faq.question
                    return (
                      <button type="button"
                        key={idx}
                        onClick={() => handleSend(questionText)}
                        className="text-left px-4 py-2.5 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-xs font-semibold text-purple-600 dark:text-lime-400 hover:text-purple-700 dark:hover:text-lime-300 rounded-xl border border-slate-200/80 dark:border-white/5 shadow-sm transition-all duration-200 active:scale-[0.99] flex items-center justify-between group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
                        type="button"
                      >
                        <span className="line-clamp-2">{questionText}</span>
                        <span className="text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5 transition-transform ml-1.5 shrink-0" aria-hidden="true">→</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start space-x-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-lime-500/10 flex items-center justify-center text-purple-600 dark:text-lime-400 shrink-0" aria-hidden="true">
                <Bot className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-sm border border-slate-200/50 dark:border-white/5 shadow-sm flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" />
              </div>
            </div>
          )}
        </div>

        {/* Footer & Inputs */}
        <div className="shrink-0 px-6 sm:px-8 py-4 border-t border-slate-200/60 dark:border-white/5 bg-slate-50/50 dark:bg-slate-950/20 space-y-3">
          
          {/* Dynamic Contextual Suggestion Chips */}
          {suggestionChips.length > 0 && messages.length > 1 && (
            <div className="flex flex-wrap gap-2 pb-1">
              {suggestionChips.slice(0, 3).map((questionText, idx) => (
                <button type="button"
                  key={idx}
                  onClick={() => handleSend(questionText)}
                  className="px-3.5 py-1.5 bg-white dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-slate-700/80 text-xs font-semibold text-purple-700 dark:text-lime-400 rounded-full border border-purple-200/70 dark:border-lime-500/20 hover:border-purple-300 dark:hover:border-lime-400/40 shadow-sm transition-all active:scale-95 duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
                  type="button"
                >
                  {questionText}
                </button>
              ))}
            </div>
          )}

          {/* Form Input */}
          <div className="flex items-center space-x-2.5">
            <div className="flex-1 flex items-center bg-white dark:bg-slate-950 border border-slate-400/80 dark:border-white/20 rounded-full px-5 py-2 focus-within:border-purple-700 dark:focus-within:border-lime-400 focus-within:ring-2 focus-within:ring-purple-700 dark:focus-within:ring-lime-400 transition-all duration-200">
              <input
                ref={inputRef}
                className="flex-1 bg-transparent border-0 outline-none text-slate-800 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 text-sm py-1"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder={inputPlaceholder}
                aria-label={ct.a11y.inputLabel}
                autoComplete="off"
                enterKeyHint="send"
              />
            </div>
            {isStreaming && (
              <button
                onClick={handleStopGenerating}
                className="w-11 h-11 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center transition-all shadow-md active:scale-95 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
                title={stopLabel}
                aria-label={stopLabel}
                type="button"
              >
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              </button>
            )}
            <button type="button"
              onClick={() => handleSend(input)}
              className="w-11 h-11 rounded-full bg-purple-600 hover:bg-purple-700 dark:bg-lime-500 dark:hover:bg-lime-400 text-white dark:text-slate-900 flex items-center justify-center transition-all shadow-md active:scale-95 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:focus-visible:outline-lime-400"
              title={ct.sendButton}
              aria-label={ct.sendButton || 'Send message'}
              type="button"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

      </div>
    </div>
  )

  return typeof document !== 'undefined'
    ? createPortal(modalNode, document.body)
    : modalNode
}

export default ChatModal
