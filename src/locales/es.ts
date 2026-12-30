import { SITE_STATS } from '../lib/ai/generated/site-stats.generated'
import type { Translation } from './types'

export const es: Translation = {
  app: {
    loadingDetails: 'Cargando detalles del proyecto...',
    skipToContent: 'Saltar al contenido principal',
  },
  header: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      aiWorkflow: 'AI Workflow',
      projects: 'Proyectos',
      skills: 'Habilidades',
      whyMe: 'Por Qué Yo',
      services: 'Servicios',
      blog: 'Blog',
      contact: 'Contacto',
    },
    langToggle: 'Cambiar idioma',
    themeToggle: {
      toLight: 'Cambiar a modo claro',
      toDark: 'Cambiar a modo oscuro',
    },
  },
  hero: {
    elevatorPitch:
      'Desarrollo arquitecturas Headless WordPress & Jamstack, aplicaciones modernas con React/Next.js y asistentes de IA con arquitectura Hybrid RAG, siguiendo un flujo de trabajo disciplinado Test-Driven (TDD) y Spec-Driven AI, optimizado para Core Web Vitals de carga instantánea y optimización en motores generativos (GEO).',
    ctaPrimary: 'Chat con Asistente RAG IA',
    ctaSecondary: 'Descargar CV',
  },
  about: {
    sectionTitle: 'Sobre mí',
    availableForProjects: 'Abierto a roles Senior y Consultoría · España / UE (NIE)',
    myJourney: 'Mi trayectoria',
    presentLabel: 'Actualidad',
    nowLabel: 'Ahora',
    bio: {
      p1: 'Soy un ingeniero web Fullstack orientado a resultados con más de 5 años de experiencia en el desarrollo, escalado y optimización técnica de plataformas de alta carga, con una profunda especialización arquitectónica en WordPress. Mi experiencia se sitúa en la intersección de los ecosistemas frontend modernos (React, Next.js) y la ingeniería empresarial de WordPress - desde arquitecturas PHP 8+ personalizadas y desarrollo seguro de plugins hasta configuraciones Headless CMS de alto rendimiento y optimización profunda del rendimiento.',
      p2: 'Mi principal ventaja competitiva es una sofisticada filosofía de ingeniería centrada en la IA. En lugar de tratar la IA como un simple asistente de código, integro sistemáticamente sistemas de próxima generación - incluyendo Claude Code, Cursor, Google Antigravity y pipelines personalizados de Retrieval-Augmented Generation (RAG) - directamente en el ciclo de vida del desarrollo de software (SDLC), siguiendo una metodología de Desarrollo Orientado a Especificaciones (SDD): primero defino la especificación técnica y luego la IA implementa y verifica contra ella en lugar de improvisar. Utilizo ampliamente la IA para crear asistentes RAG contextuales, automatizar flujos de trabajo de desarrollo complejos y realizar investigaciones técnicas profundas. Al combinar mi experiencia arquitectónica práctica con el desarrollo potenciado por IA, acelero refactorizaciones complejas, automatizo pruebas de regresión y comprimo drásticamente el tiempo de comercialización - todo ello manteniendo una estricta calidad del código, seguridad e integridad arquitectónica.',
      p3: 'Más allá del desarrollo principal, aplico activamente este marco de trabajo centrado en la IA al aprendizaje continuo y la gestión del conocimiento. Utilizo herramientas avanzadas como Gemini Notebook para sintetizar documentación técnica compleja y acelerar la investigación. Para consolidar este conocimiento, desarrollo mis propias aplicaciones educativas y de utilidad. Este ciclo continuo de investigación automatizada, prototipado rápido y desarrollo de aplicaciones autodidacta me permite dominar nuevas tecnologías a un ritmo sin precedentes y aportar constantemente soluciones de vanguardia a los equipos con los que trabajo.',
    },
    stats: {
      projects: 'Proyectos completados',
      experience: 'Años de experiencia',
    },
    highlights: {
      wpTitle: 'Desarrollo WordPress',
      wpPoints: [
        'Temas y plugins personalizados (PHP 8.x OOP / WPCS)',
        'Configuraciones Headless CMS con React/Next.js',
        'Cero constructores sobrecargados - código nativo puro',
      ],
      appTitle: 'Desarrollo de aplicaciones',
      appPoints: [
        'React 19 y Next.js 16 listo para producción (TypeScript)',
        'Renderizado rápido mediante patrones Streaming y Suspense',
        'Cumplimiento estricto de accesibilidad WCAG 2.2',
      ],
      seoTitle: 'Optimización SEO y GEO',
      seoPoints: [
        'Estrategias de citación de marca para ChatGPT, Claude y Gemini',
        'Esquemas JSON-LD avanzados y auditoría de Core Web Vitals',
        'Implementaciones de seguimiento del lado del servidor (sGTM)',
      ],
      aiTitle: 'Ingeniería IA y RAG',
      aiPoints: [
        'Pipelines Hybrid RAG personalizados y asistentes de IA contextuales',
        'Velocidad de desarrollo 3x con Claude Code y Cursor',
        'Ejecución de Spec-Driven AI Harnessing (SDD) y pruebas TDD',
      ],
    },
    photoCaption: {
      role: 'Desarrollador web',
      location: 'España',
      experience: '5+ años de experiencia',
    },
    educationTitle: 'Mi formación',
    education: {
      item0: {
        title: 'Ingeniería web avanzada y tecnologías emergentes',
        institution: 'Enfoque en ecosistemas escalables e integración de IA',
        badge: 'I+D / Investigación técnica',
        description: {
          soloRnd: {
            label: 'Solopreneur Product R&D:',
            text: 'Investigación y prototipado de tecnologías clave para productos propios: compilación Rust MDX-RS, WebAssembly WordPress en el navegador (PHP 8.4 / SQLite VFS) y arquitecturas autónomas Hybrid RAG.',
          },
          wp: {
            label: 'WordPress Backend:',
            text: 'Investigación de hooks personalizados de plugins, estándares OOP y arquitecturas de núcleo de bajo nivel.',
          },
          react: {
            label: 'React Ecosystem:',
            text: 'Implementación de patrones SSR de alto rendimiento y conexiones headless.',
          },
          ai: {
            label: 'RAG & AI SDLC Integration:',
            text: 'Diseño de motores de conocimiento Hybrid RAG y flujos Spec-Driven con Claude Code, Antigravity y MCP.',
          },
          seoGeo: {
            label: 'Evolución SEO y GEO:',
            text: 'Estudio e implementación de esquemas estructurados para citaciones en motores de IA y recomendaciones LLM.',
          },
          emerging: {
            label: 'Tecnologías emergentes:',
            text: 'Desarrollo de habilidades prácticas en la creación de Telegram Mini Apps (TMA).',
          },
        },
      },
      item1: {
        title: 'Cursos profesionales y autoformación',
        institution: 'Plataformas de aprendizaje continuo',
        badge: 'Formación continua',
        description: {
          intro: 'Desarrollo profesional continuo en plataformas líderes:',
        },
      },
      item2: {
        title: 'Universidad Técnica Nacional (Ucrania)',
        institution: 'VNTU - Universidad Técnica Nacional de Vinnytsia (Ucrania)',
        badge: 'Título universitario',
        description: {
          spec: {
            label: 'Especialización:',
            text: 'Gestión administrativa en seguridad informática y control de acceso.',
          },
          infra: {
            label: 'Infraestructura:',
            text: 'Administración de sistemas, protocolos de seguridad en redes y gestión de infraestructura.',
          },
        },
      },
    },
    workTitle: 'Mi experiencia laboral',
    work: {
      itemSolo: {
        title: 'Solopreneur y Solo Product Engineer',
        company: 'Productos propios y AI Lab',
        desc: {
          solopreneur: {
            label: 'Solopreneurship:',
            text: 'Ciclo completo de arquitectura, desarrollo, lanzamiento y monetización de productos web propios y soluciones EdTech.',
          },
          fullstackAiLab: {
            label: 'Fullstack AI Lab (fullstackailab.com):',
            text: 'Plataforma EdTech interactiva: React 19, Next.js 16, sandbox WASM WordPress y compilación Rust MDX-RS para más de 1.135 lecciones.',
          },
          unitrition: {
            label: 'Unitrition (unitrition.info):',
            text: 'Calculadora de composición alimentaria y estudio de etiquetas UE/FDA con Headless WordPress, Next.js 16 App Router, Supabase y API Express (USDA/CIQUAL/OFF).',
          },
          laboralcv: {
            label: 'LaboralCV España (laboralcv.com):',
            text: 'Ecosistema HRTech/LegalTech Zero-Knowledge y estudio de CV ATS para España (Next.js 16.5, React 19, TypeScript 6, seudonimización PII + Google Gemini 2.5 Flash, 6 plantillas PDF monocolumna en servidor + DOCX, Upstash Redis Lua fail-closed, Stripe MoR, 9 calculadoras 2026/2027, extensión Chrome MV3 v1.0.3 de 15 KB, 320 páginas SSG, 397 tests, 0 vulnerabilidades).',
          },
          portfolioPlatform: {
            label: 'Plataforma de portafolio (yusupovartur.com):',
            text: `Plataforma SSG Next.js 16 con ${SITE_STATS.staticPagesCount} páginas estáticas (${SITE_STATS.localizedUrlsCount} URLs localizadas) para ${SITE_STATS.projectsCount} proyectos y ${SITE_STATS.blogPostsCount} artículos, motor autónomo Hybrid RAG y accesibilidad WCAG 2.2 AA.`,
          },
        },
      },
      item0: {
        title: 'Desarrollador Front-end (Remoto a tiempo completo/parcial)',
        desc: {
          wpWix: {
            label: 'Desarrollo WordPress y Wix personalizado:',
            text: 'Desarrollé temas y plugins de alto rendimiento desde cero (PHP 8.x, OOP, WPCS) y gestioné plataformas Wix avanzadas.',
          },
          lifecycle: {
            label: 'Gestión del ciclo de vida:',
            text: 'Gestioné el ciclo completo de despliegue, migraciones de bases de datos, parches de seguridad y soporte de ingeniería para clientes de EE.UU. hasta 2026.',
          },
          uiux: {
            label: 'Reingeniería UI/UX:',
            text: 'Lideré rediseños de sitios heredados, convirtiéndolos en frontends modernos y adaptables.',
          },
          perf: {
            label: 'Rendimiento y SEO:',
            text: 'Optimicé estructuras de maquetación para Core Web Vitals, logrando puntuaciones estables de Lighthouse 90+.',
          },
          agile: {
            label: 'Entrega Ágil (Scrum):',
            text: 'Trabajé en entornos Scrum activos colaborando con equipos internacionales multifuncionales.',
          },
        },
      },
      item1: {
        title: 'Desarrollador Front-end (Remoto a tiempo parcial)',
        desc: {
          bespoke: {
            label: 'Desarrollo de temas a medida:',
            text: 'Creé sitios WordPress personalizados ligeros y rápidos, evitando completamente las plantillas prefabricadas sobrecargadas.',
          },
          fullCycle: {
            label: 'Gestión de ciclo completo:',
            text: 'Gestioné proyectos web desde el diseño arquitectónico hasta el lanzamiento final en servidor y mantenimiento con cPanel.',
          },
          modernization: {
            label: 'Modernización del código:',
            text: 'Refactoricé bases de código heredadas para mejorar la adaptabilidad de la interfaz y su conformidad con los estándares actuales.',
          },
        },
      },
      item2: {
        title: 'Proyectos freelance y personales',
        company: 'Desarrollador web (WordPress, Shopify, WIX), especialista SEO.',
        desc: {
          delivered: {
            label: 'Más de 30 proyectos entregados:',
            text: 'Diseñé y lancé sitios con éxito en plataformas de freelance globales (Upwork, Freelancehunt).',
          },
          ecommerce: {
            label: 'E-commerce e I+D:',
            text: 'Creé y promocioné tiendas Shopify propias utilizando metodologías de dropshipping y Print-on-Demand (POD), y gestioné ventas comerciales en Etsy. Responsable personal de la ejecución completa de SEO, SMM y estrategias de marketing digital.',
          },
        },
      },
    },
  },
  aiWorkflow: {
    sectionTitle: 'AI Workflow',
    description: {
      before: 'No es programación por intuición: cada funcionalidad recorre un camino estricto desde la especificación escrita hasta la compilación y verificación mediante pruebas - una metodología que la industria denomina',
      methodology: 'Spec-Driven Development (SDD)',
      middle: '. Ejecuto tareas rutinarias, arquitectónicas y de optimización de forma más rápida y fiable, potenciando mi experiencia con herramientas de IA especializadas como',
      toolClaude: 'Claude Code',
      between: ' y',
      toolAntigravity: 'Google Antigravity',
      after: '.',
    },
    tabs: {
      nextStep: 'Siguiente paso',
      prevStep: 'Paso anterior',
      step: 'Paso',
      of: 'de',
      choosePhase: 'Fases del flujo',
      swipe: 'Deslizar',
      stepBreakdown: 'Desglose de pasos',
      techTools: 'Tecnologías y herramientas de IA',
    },
    visualizer: {
      pipelineLabel: 'Pipeline Spec-Driven SDLC',
      simulatePipeline: 'Simular Pipeline',
      stopSimulation: 'Detener simulación',
      gatePassed: 'Control superado',
      activeStage: 'Fase activa',
      queuedStage: 'En cola',
      liveArtifactTab: 'Artefacto en vivo',
      stopGatesTab: 'Controles de calidad',
      copySnippet: 'Copiar código',
      copied: 'Copiado!',
      askAiCta: 'Preguntar al Asistente IA sobre SDD y TDD',
      inspectorTitle: 'Inspector de artefactos y controles',
      passBadge: 'PASS',
    },
    categories: [
      {
        title: 'Ingeniería de especificaciones (Spec Engineering)',
        description: 'Arquitectura de sistemas, requisitos precisos y diseño de verificación estricta',
        steps: [
          {
            title: 'Auditoría de requisitos y contexto',
            details: [
              {
                name: 'Recopilación y análisis',
                description: 'Captura de requisitos del usuario y auditoría a bajo nivel de la base de código, dependencias y endpoints de API antes de redactar instrucciones.',
              },
              {
                name: 'Prevención de alucinaciones',
                description: 'Perfilado explícito de restricciones y condiciones de contorno. La falta de guía arquitectónica humana en este paso es la causa principal de errores lógicos de la IA.',
              },
            ],
          },
          {
            title: 'Criterios de aceptación ejecutables (EARS)',
            details: [
              {
                name: 'Del texto a la verificación',
                description: 'Conversión de especificaciones ambiguas al formato EARS (Easy Approach to Requirements Syntax), estableciendo pautas claras compilables en pruebas automatizadas.',
              },
              {
                name: 'Ejemplo estructurado EARS',
                description: 'Definición de condiciones y resultados precisos para que el agente de IA los verifique, eliminando cualquier improvisación lógica.',
              },
            ],
          },
        ],
      },
      {
        title: 'Ejecución agéntica (Agentic Execution)',
        description: 'Síntesis agéntica de código dentro de límites estrictos preconfigurados',
        steps: [
          {
            title: 'Ingeniería de contexto y salvaguardas',
            details: [
              {
                name: 'Configuración del entorno (.agents)',
                description: 'Definición de reglas del espacio de trabajo (AGENTS.md) y especificaciones base (DESIGN_SYSTEM.md, SECURITY.md, ARCHITECTURE.md) con estándares de estilo, seguridad y configuración.',
              },
              {
                name: 'Protocolo de contexto de modelos (MCP)',
                description: 'Conexión directa de agentes con bases de datos, utilidades de búsqueda de código y APIs del entorno, manteniendo alineación y evitando la pérdida de contexto en sesiones largas.',
              },
            ],
          },
          {
            title: 'Codificación agéntica multifichero',
            details: [
              {
                name: 'Desarrollo en ramas paralelas',
                description: 'Ejecución de cambios complejos en múltiples ficheros de forma simultánea mediante agentes en entornos aislados sobre ramas concurrentes.',
              },
              {
                name: 'Supervisión humana continua (Human-in-the-Loop)',
                description: 'Separación estricta de roles: Artur diseña el sistema y aprueba los criterios, mientras la IA acelera la sintaxis y el código repetitivo.',
              },
            ],
          },
          {
            title: 'Migración de código heredado',
            details: [
              {
                name: 'Actualizaciones incrementales',
                description: 'Modernización de sistemas backend heredados (p. ej., scripts PHP 7) hacia estándares actuales (PHP 8+, React 19) en pasos pequeños y verificables.',
              },
              {
                name: 'Red de seguridad para refactorización',
                description: 'Creación de pruebas de caracterización para congelar el comportamiento base antes de refactorizar, eliminando riesgos de regresión.',
              },
            ],
          },
        ],
      },
      {
        title: 'Verificación híbrida (Hybrid Verification)',
        description: 'Análisis estático riguroso, fases de compilación y ciclos de pruebas automatizadas',
        steps: [
          {
            title: 'Análisis estático y chequeos del compilador',
            details: [
              {
                name: 'Modo estricto de TypeScript',
                description: 'Ejecución de auditorías del compilador (tsc --noEmit) para detectar discrepancias de tipos, valores nulos y errores de parámetros de inmediato.',
              },
              {
                name: 'Barreras de calidad con linters',
                description: 'Aplicación estricta de reglas de limpieza mediante ESLint y estándares específicos (como WordPress Coding Standards) sin excepciones para el código generado por IA.',
              },
            ],
          },
          {
            title: 'Auditoría de seguridad y cobertura de pruebas',
            details: [
              {
                name: 'Auditoría de dependencias y SAST',
                description: 'Escaneo de vulnerabilidades conocidas (pnpm audit) y análisis estático de seguridad para certificar la ausencia absoluta de claves o secretos en los commits.',
              },
              {
                name: 'Ejecución de pruebas agénticas',
                description: 'Creación de pruebas de regresión y automatización de navegadores (Playwright) para validar el renderizado y los flujos de usuario.',
              },
            ],
          },
        ],
      },
      {
        title: 'Optimización y despliegue (Optimization & Deploy)',
        description: 'Ajuste de Core Web Vitals, indexación semántica y canalizaciones automatizadas',
        steps: [
          {
            title: 'Core Web Vitals y SEO semántico',
            details: [
              {
                name: 'Optimización del rendimiento',
                description: 'Compresión a WebP, división de código (code splitting) y precarga de recursos clave para lograr tiempos de carga inferiores a un segundo (TTFB/LCP).',
              },
              {
                name: 'Optimización para rastreadores de IA',
                description: 'Implementación de esquemas JSON-LD y configuración de llms.txt para suministrar contexto directo a motores de búsqueda con IA (GEO).',
              },
            ],
          },
          {
            title: 'Despliegue y telemetría',
            details: [
              {
                name: 'Canalizaciones CI/CD automatizadas',
                description: 'Ejecución de hooks locales previos al commit para descartar sintaxis no válida y GitHub Actions para desplegar compilaciones verificadas de master.',
              },
              {
                name: 'Auditorías posteriores al lanzamiento',
                description: 'Monitorización de métricas de rendimiento en vivo, eventos en el servidor y analítica conforme al RGPD para certificar los resultados frente a la especificación.',
              },
            ],
          },
        ],
      },
    ],
  },
  skills: {
    sectionTitle: 'Especialista T-Shaped',
    sectionDescription:
      'Habilidades y experiencia - un conjunto de competencias multidisciplinar orientado a la construcción de ecosistemas web de alto rendimiento. Desde la ingeniería Full-stack con WordPress y React/Next.js hasta flujos de trabajo potenciados por IA, combino arquitectura limpia con estrategias orientadas al SEO para ofrecer soluciones digitales escalables y preparadas para el futuro.',
    chooseSpecialization: 'Elija especialización:',
    swipe: 'Deslizar',
    keySkillsLabel: 'Habilidades clave y experiencia',
    technologiesLabel: 'Tecnologías y conocimientos',
    showMore: '+ {n} más',
    showLess: 'Ver menos',
    categories: {
      wp: {
        title: 'Desarrollo WordPress',
        description: 'Temas y plugins personalizados. Comercio electrónico.',
        skillDetails: [
          {
            name: 'Desarrollo WordPress',
            description:
              'Desarrollo de temas personalizados, arquitectura de plugins, WordPress REST API, tipos de publicaciones personalizados e implementaciones avanzadas del personalizador.',
          },
          {
            name: 'PHP y MySQL',
            description:
              'Programación PHP orientada a objetos, diseño de bases de datos, optimización de consultas y codificación segura para sistemas backend robustos.',
          },
          {
            name: 'Desarrollo de API',
            description:
              'Diseño de API RESTful, sistemas de autenticación, validación de datos e integración con servicios y bases de datos de terceros.',
          },
          {
            name: 'Gestión de servidores',
            description:
              'Administración de servidores Linux, estrategias de despliegue, monitoreo del rendimiento y mejores prácticas de seguridad para aplicaciones web.',
          },
        ],
      },
      app: {
        title: 'Desarrollo de aplicaciones',
        description:
          'Desarrollo de aplicaciones web rápidas y escalables con React, Next.js, TypeScript y Tailwind CSS.',
        skillDetails: [
          {
            name: 'React Ecosystem',
            description:
              'Amplia experiencia en hooks de React, Context API, Redux para gestión de estado y patrones modernos de React para construir aplicaciones escalables.',
          },
          {
            name: 'TypeScript',
            description:
              'Tipado estricto, diseño de interfaces, programación genérica y uso de TypeScript para mejorar la calidad del código y la experiencia del desarrollador.',
          },
          {
            name: 'CSS Moderno',
            description:
              'Funciones avanzadas de CSS3, animaciones, maquetaciones Grid/Flexbox, propiedades personalizadas y soluciones CSS-in-JS para estilos dinámicos.',
          },
          {
            name: 'Optimización del rendimiento',
            description:
              'División de código, carga diferida, técnicas de memoización y optimización de paquetes para aplicaciones React de carga rápida.',
          },
        ],
      },
      ai: {
        title: 'Herramientas de IA y automatización',
        description: 'Herramientas modernas de IA y automatización para mayor productividad en el desarrollo',
        skillDetails: [
          {
            name: 'Ingeniería potenciada por IA (SDD)',
            description:
              'Integración de sistemas de próxima generación (Claude Code, Cursor, Google Antigravity) directamente en el SDLC. Aplicación de una metodología estricta de Spec-Driven Development (SDD): primero se definen las especificaciones técnicas y luego la IA escribe y verifica el código contra ellas, en lugar de improvisar. Se logra hasta 3x de velocidad de desarrollo en tareas rutinarias y de maquetación.',
          },
          {
            name: 'Arquitectura RAG y Context Engineering',
            description:
              'Diseño de pipelines Hybrid RAG (Retrieval-Augmented Generation) personalizados con puntuación léxica y vectorial, priorización contextual y barreras contra alucinaciones. Uso del Model Context Protocol (MCP) y especificaciones estrictas (AGENTS.md, DESIGN_SYSTEM.md, SECURITY.md) para mantener los sistemas de IA anclados en datos verificados.',
          },
          {
            name: 'Ejecución agéntica multifichero',
            description:
              'Ejecución de agentes paralelos y aislados para llevar a cabo actualizaciones complejas de funcionalidades en múltiples ficheros simultáneamente. Mantenimiento de una sólida estructura de «humano en el bucle» donde el ingeniero define la arquitectura del sistema, verifica los criterios y revisa las salidas del agente, mientras el agente se encarga de la ejecución sintáctica rápida.',
          },
          {
            name: 'Verificación híbrida y seguridad',
            description:
              'Combinación de análisis estático estricto (npx tsc --noEmit), linting automatizado (npm run lint) y pruebas de caracterización para capturar comportamientos de referencia y garantizar la seguridad de regresión durante las actualizaciones. Todo el código generado supera auditorías rigurosas del compilador antes de pasar a staging.',
          },
        ],
      },
      seo: {
        title: 'SEO y rendimiento',
        description: 'Optimización para motores de búsqueda y mejora del rendimiento web',
        skillDetails: [
          {
            name: 'SEO Técnico',
            description:
              'Optimización de la estructura del sitio, mejoras en la rastreabilidad, optimización de metaetiquetas y auditorías técnicas para mayor visibilidad en buscadores.',
          },
          {
            name: 'Optimización del rendimiento',
            description:
              'Mejora de Core Web Vitals, optimización de imágenes, carga diferida, estrategias de caché y optimización de recursos para tiempos de carga más rápidos.',
          },
          {
            name: 'Analítica y seguimiento',
            description:
              'Configuración de Google Analytics, seguimiento de conversiones, análisis del comportamiento de usuarios y estrategias de optimización basadas en datos.',
          },
          {
            name: 'Implementación de Schema',
            description:
              'Marcado de datos estructurados, optimización de fragmentos enriquecidos y HTML semántico para mejorar la comprensión por parte de los motores de búsqueda.',
          },
        ],
      },
      layout: {
        title: 'Maquetación y estructura web',
        description: 'Sistemas de maquetación modernos y arquitectura de diseño adaptable',
        skillDetails: [
          {
            name: 'CSS Grid y Flexbox',
            description:
              'Técnicas de maquetación avanzadas, sistemas de cuadrícula complejos, maquetaciones flexibles y métodos modernos de CSS para diseño adaptable.',
          },
          {
            name: 'Diseño adaptable',
            description:
              'Enfoque mobile-first, estrategias de puntos de ruptura, tipografía fluida y maquetaciones adaptativas que funcionan en todos los tamaños de dispositivo.',
          },
          {
            name: 'Arquitectura de maquetación',
            description:
              'Arquitectura CSS escalable, estilizado basado en componentes, implementación de sistemas de diseño y organización del código mantenible.',
          },
          {
            name: 'Accesibilidad',
            description:
              'Cumplimiento WCAG, HTML semántico, navegación con teclado, optimización para lectores de pantalla y prácticas de diseño inclusivo.',
          },
        ],
      },
      design: {
        title: 'Comprensión del diseño',
        description: 'Principios de diseño visual y optimización de la experiencia de usuario',
        skillDetails: [
          {
            name: 'Principios de diseño visual',
            description:
              'Comprensión del equilibrio, contraste, jerarquía y composición para crear interfaces de usuario visualmente atractivas y eficaces.',
          },
          {
            name: 'Tipografía y color',
            description:
              'Selección de tipografías, estrategias de combinación, aplicación de la teoría del color, consideraciones de accesibilidad y creación de sistemas visuales coherentes.',
          },
          {
            name: 'Patrones UI/UX',
            description:
              'Patrones de interfaz comunes, optimización del flujo de usuario, diseño de interacciones y creación de experiencias de usuario intuitivas.',
          },
          {
            name: 'Sistemas de diseño',
            description:
              'Creación y mantenimiento de sistemas de diseño, bibliotecas de componentes, guías de estilo y garantía de consistencia del diseño entre proyectos.',
          },
        ],
      },
    },
    workTools: {
      sectionLabel: 'Entorno de trabajo',
      sectionTitle: 'Herramientas de organización del trabajo',
      items: [
        {
          name: 'IDEs y copilotos de IA',
          description: 'Claude Code, Google Antigravity, Cursor, Devin, Windsurf',
        },
        {
          name: 'Figma, Pencil y Claude Design',
          description: 'Diseño UI/UX, wireframing y prototipado',
        },
        {
          name: 'Redmine y Jira',
          description: 'Seguimiento ágil de tareas y gestión de proyectos',
        },
        {
          name: 'Notion, Miro y NotebookLM',
          description: 'Colaboración, mapas mentales e investigación con IA',
        },
        {
          name: 'Slack, MS Teams y Workspace',
          description: 'Comunicación en equipo y entorno de trabajo en la nube',
        },
        {
          name: 'GitHub y GitLab',
          description: 'Flujos de trabajo Git y automatización CI/CD',
        },
        {
          name: 'Vercel y Netlify',
          description: 'Plataformas de alojamiento cloud serverless',
        },
        {
          name: 'Local WP, XAMPP y Docker',
          description: 'Desarrollo local y entornos de servidor',
        },
      ],
    },
    softSkills: {
      sectionLabel: 'Atributos personales',
      sectionTitle: 'Habilidades blandas',
      items: [
        {
          name: 'Resolución de problemas',
          description: 'Pensamiento analítico y soluciones creativas para desafíos técnicos complejos',
        },
        {
          name: 'Comunicación',
          description: 'Comunicación técnica clara con clientes, equipos y partes interesadas',
        },
        {
          name: 'Gestión de proyectos',
          description: 'Metodologías ágiles, gestión de plazos y coordinación de entregables',
        },
        {
          name: 'Adaptabilidad',
          description: 'Aprendizaje rápido de nuevas tecnologías y adaptación a requisitos cambiantes',
        },
        {
          name: 'Relaciones con clientes',
          description: 'Generar confianza, gestionar expectativas y ofrecer un servicio excepcional',
        },
        {
          name: 'Trabajo en equipo',
          description: 'Trabajo en equipo multifuncional, mentoría e intercambio de conocimientos',
        },
      ],
    },
  },
  projects: {
    sectionTitle: 'Proyectos destacados',
    sectionDescription:
      'Desarrollo de productos digitales de alto rendimiento combinando experiencia en ingeniería fundamental con velocidad potenciada por IA, desde arquitecturas WordPress personalizadas hasta aplicaciones Next.js listas para producción.',
    filterAll: 'Todos los proyectos',
    viewDetails: 'Ver detalles',
    liveSite: 'En vivo',
    page: 'Página',
    of: 'de',
    prev: 'Anterior',
    next: 'Siguiente',
    backToProjects: 'Volver a proyectos destacados',
    zoom: 'Ampliar',
    fullPageLayout: 'Diseño de página completa',
    breadcrumb: 'Ruta de navegación',
    home: 'Inicio',
    tabsLabel: 'Detalles del proyecto',
    close: 'Cerrar',
    previousImage: 'Imagen anterior',
    nextImage: 'Siguiente imagen',
    screenshot: 'Captura de pantalla',
    scrollThumbsLeft: 'Desplazar miniaturas a la izquierda',
    scrollThumbsRight: 'Desplazar miniaturas a la derecha',
    tabs: {
      stack: 'Stack técnico',
      features: 'Características clave',
      architecture: 'Arquitectura',
      caseStudy: 'Caso de estudio',
    },
  },
  b2bServices: {
    badge: 'Servicios B2B y Alianzas',
    title: {
      before: 'Soluciones Digitales y',
      highlight: 'Desarrollo Marca Blanca',
      after: 'en España',
    },
    subtitle: 'Desde la modernización web hasta la integración de Inteligencia Artificial: retorno de inversión tangible para Pymes, Autónomos y Agencias Digitales en España.',
    tabs: {
      pymes: 'Para Pymes y Autónomos',
      agencies: 'Para Agencias Digitales (Marca Blanca)',
    },
    pymesContent: {
      title: 'Soluciones Web de Alto Rendimiento para Tu Negocio',
      subtitle: 'Transformo la presencia digital de tu empresa (clínicas privadas, despachos legales y consultoras, marcas e-commerce y empresas B2B) en un canal predecible de captación de clientes y reservas.',
      cards: [
        {
          title: 'Rediseño y Modernización Web',
          subtitle: 'Mayor Conversión de Visitas a Clientes Reales',
          body: 'Convierto sitios web obsoletos en escaparates digitales modernos, adaptados a móviles, que generan confianza inmediata y transforman visitas en llamadas y reservas activas.',
          benefitLabel: 'Beneficio Clave para Tu Negocio',
          benefit: 'Aumento directo de la tasa de conversión y mayor volumen de clientes.',
        },
        {
          title: 'Optimización de Velocidad y Anuncios',
          subtitle: 'Carga en Menos de 1 Segundo (PageSpeed 95+)',
          body: 'Acelero tu web para que cargue en menos de 1 segundo. Esto mejora el nivel de calidad en Google Ads, reduciendo el coste por clic y evitando que los usuarios móviles se vayan a la competencia.',
          benefitLabel: 'Beneficio Clave para Tu Negocio',
          benefit: 'Menor coste publicitario y cero fuga de clientes móviles por lentitud.',
        },
        {
          title: 'Asistentes IA con RAG y Automatización',
          subtitle: 'Asistentes Contextuales 24/7 y Reservas Directas',
          body: 'Implemento asistentes virtuales de IA con arquitectura RAG estrictamente anclados en tu catálogo real de servicios y tarifas, con citas verificables y fallback determinista, junto con widgets de reserva directa (WhatsApp / Doctoralia) 24/7.',
          benefitLabel: 'Beneficio Clave para Tu Negocio',
          benefit: 'Captación automática de clientes 24/7 y calificación precisa con RAG.',
        },
        {
          title: 'SEO Local y Búsqueda con IA',
          subtitle: 'Top en Google Maps y Motores de IA (ChatGPT/Gemini)',
          body: 'Incorporo microdatos estructurados JSON-LD para posicionar tu negocio en los primeros lugares de Google Maps y respuestas de IA cuando busquen servicios especializados en tu ciudad (ej. "clínica dental en Sevilla", "consultora B2B en Madrid").',
          benefitLabel: 'Beneficio Clave para Tu Negocio',
          benefit: 'Máxima visibilidad local cuando los clientes buscan tus servicios en tu zona.',
        },
        {
          title: 'E-Commerce y Tiendas Online',
          subtitle: 'Venta Directa y Pasarelas de Pago Automáticas',
          body: 'Desarrollo tiendas online ultra-rápidas (Shopify / WordPress) con pasarelas de pago integradas y catálogos optimizados para vender tus productos o servicios de forma ininterrumpida.',
          benefitLabel: 'Beneficio Clave para Tu Negocio',
          benefit: 'Ventas digitales automáticas y proceso de compra sin fricciones.',
        },
        {
          title: 'Seguridad Legal RGPD y LOPDGDD',
          subtitle: 'Protección 100% Adaptada a la Normativa AEPD',
          body: 'Adapto tu sitio web al 100% con las exigencias legales españolas de protección de datos (formularios encriptados, avisos de cookies y cláusulas legales), protegiendo tu negocio frente a sanciones.',
          benefitLabel: 'Beneficio Clave para Tu Negocio',
          benefit: 'Tranquilidad total y protección completa frente a multas de privacidad.',
        },
      ],
    },
    agenciesContent: {
      title: 'Partner Técnico Senior en Marca Blanca para Agencias',
      subtitle: 'Amplía la capacidad técnica de tu agencia con ingeniería de alto nivel bajo tu marca - sin costes fijos de nómina.',
      cards: [
        {
          title: 'Desarrollo a Medida bajo NDA (Marca Blanca)',
          subtitle: '100% Confidencialidad y Cero Contacto con el Cliente',
          body: 'Ejecuto proyectos web completos bajo la identidad corporativa de tu agencia. Garantía estricta de cumplimiento de NDA y cero contacto directo con tu cliente final.',
          benefitLabel: 'Beneficio para Tu Agencia',
          benefit: 'Entrega proyectos complejos bajo tu marca con privacidad total.',
        },
        {
          title: 'Rediseño y Refactorización de Código',
          subtitle: 'Stack Limpio en React 19 y Custom WordPress',
          body: 'Refactorizo sitios web pesados de tus clientes en arquitecturas modernas y limpias sin maquetadores lentos, entregando código rápido, seguro y fácil de mantener por tu equipo.',
          benefitLabel: 'Beneficio para Tu Agencia',
          benefit: 'Entregables de alto rendimiento que elevan el prestigio de tu agencia.',
        },
        {
          title: 'Soluciones RAG e IA para Clientes de tu Agencia',
          subtitle: 'Nueva Oferta de Servicios de Alto Margen',
          body: 'Añade asistentes de IA con arquitectura RAG al catálogo de tu agencia. Desarrollo chatbots basados en los datos reales de tus clientes y herramientas de automatización de leads, aumentando tu ticket medio.',
          benefitLabel: 'Beneficio para Tu Agencia',
          benefit: 'Amplía tu catálogo con servicios RAG IA innovadores de alta rentabilidad.',
        },
        {
          title: 'Auditoría Técnica y Core Web Vitals',
          subtitle: 'Optimización y Puntuaciones Lighthouse 90+',
          body: 'Resuelvo cuellos de botella de SEO técnico, velocidad de carga y accesibilidad en la cartera de sitios web de tu agencia, garantizando los máximos estándares de rendimiento.',
          benefitLabel: 'Beneficio para Tu Agencia',
          benefit: 'Soluciona problemas de rendimiento de tus clientes sin sobrecargar a tu equipo.',
        },
        {
          title: 'Modelos de Colaboración Flexibles y Presupuestos Rápidos',
          subtitle: 'Protección de Márgenes de Beneficio',
          body: 'Flexibilidad total de trabajo (bolsas de horas, proyectos a precio cerrado o colaboración continuada por sprints) con estimaciones de presupuesto entregadas en 24-48 horas.',
          benefitLabel: 'Beneficio para Tu Agencia',
          benefit: 'Modelos adaptables y costes predecibles diseñados para proteger tus márgenes.',
        },
      ],
    },
    pricingTransparency: {
      badge: 'Marco de Alcance y Estimación',
      title: 'Cómo Definimos el Alcance y el Presupuesto',
      subtitle: 'Cada proyecto técnico se dimensiona de forma transparente según entregables medibles, complejidad arquitectónica y plazos reales - sin cuotas ocultas ni recargos opacos.',
      modelsTitle: '3 Formatos de Colaboración',
      models: [
        'Hitos a Alcance Cerrado - especificación técnica por escrito, entregas validadas por fases y presupuesto acordado antes de iniciar.',
        'Sprints Técnicos Dedicados - ciclos semanales o quincenales en React 19, Next.js 16 o WordPress a medida para productos en evolución.',
        'Partner Marca Blanca para Agencias (NDA) - capacidad senior confidencial para estudios y consultoras con tarifas predecibles.',
      ],
      factorsTitle: 'Qué Determina la Estimación',
      factors: [
        'Arquitectura e Integraciones - sitio Next.js 16 estático/SSR frente a checkout WooCommerce/Shopify, CRM, ERP o pasarelas de pago.',
        'Idiomas, SEO/GEO y Normativa - número de idiomas, datos estructurados JSON-LD, accesibilidad WCAG 2.2 AA / EAA (Ley 11/2023, EN 301 549) y RGPD / EU AI Act (Reg. 2026/1744 Art. 50).',
        'Migración de Datos e IA a Medida - volumen de contenido histórico, indexación de conocimiento Hybrid RAG y pruebas automatizadas.',
      ],
      promise: 'Envíe su URL o resumen por WhatsApp, Email o el Estimador IA - recibirá un desglose técnico por escrito con entregables y plazos en 24-48 horas.',
      ctaEstimator: 'Abrir Estimador Interactivo de Alcance IA',
    },
  },
  contact: {
    badge: 'Contacto',
    title: {
      before: 'Construyamos algo',
      highlight: 'extraordinario',
    },
    description:
      `¿Listo para dar vida a su proyecto? Elija un canal directo en un clic a continuación o consulte a mi asistente Hybrid RAG IA entrenado con los ${SITE_STATS.projectsCount} proyectos y ${SITE_STATS.blogPostsCount} artículos técnicos del portfolio.`,
    directChannels: 'Canales directos',
    followCredentials: 'Redes sociales y perfiles',
    reveal: {
      email: 'Enviar email (1 clic)',
      phone: 'Escribir por WhatsApp (1 clic)',
      telegram: 'Escribir por Telegram (1 clic)',
      revealLabel: 'Abrir canal directo',
      noscript: 'Se requiere JavaScript para mostrar enlaces de contacto directo. Puede contactar a traves de LinkedIn: linkedin.com/in/artur-iusupov/',
    },
    contactTags: {
      email: 'Para solicitudes oficiales y proyectos',
      phone: 'Ideal para conversaciones rápidas',
      telegram: 'Mensajería asíncrona rápida',
    },
    emailLabel: 'Correo electrónico',
    locationLabel: 'Ubicación',
    locationValue: 'Sevilla, España',
    locationTag: 'Remoto / Disponible para traslado',
    quickWhatsApp: 'Escribir por WhatsApp',
    faqSource: 'FAQ directo',
    chatbot: {
      title: 'Consola RAG AI Assistant',
      placeholder: 'Escriba su pregunta...',
      clearButton: 'Limpiar',
      sendButton: 'Enviar',
      welcomeMessage: `Aviso de IA (Art. 50 Reglamento Europeo de IA): ¡Hola! Soy el asistente automatizado Hybrid RAG de Artur - está interactuando con un sistema de inteligencia artificial, no con una persona. He indexado los ${SITE_STATS.projectsCount} casos de estudio y ${SITE_STATS.blogPostsCount} artículos de ingeniería. ¡Pregúnteme sobre arquitecturas, stacks o estimación de alcance!`,
      aiDisclosureShort: 'Aviso Art. 50 EU AI Act: Está interactuando con un asistente automatizado de IA (Hybrid RAG), no con una persona.',
      aiDisclosure: 'Nota de transparencia (Art. 50 EU AI Act): Las respuestas de esta consola son generadas automáticamente por un sistema de inteligencia artificial basado en la documentación del portfolio y no constituyen una oferta contractual vinculante.',
      aiPrivacyLink: 'Privacidad e IA',
      assistantName: 'Asistente RAG IA de Artur',
      liveConsole: `Hybrid RAG · ${SITE_STATS.projectsCount} proyectos indexados`,
      faqHeader: 'Preguntas frecuentes',
      online: `EN LÍNEA · Hybrid RAG · ${SITE_STATS.projectsCount} Proyectos`,
      closeChat: 'Cerrar chat',
      activeContext: 'Contexto RAG activo',
      clearContext: 'Restablecer contexto del proyecto',
      resetContext: 'Restablecer',
      quickQueriesHeader: 'Consultas rápidas RAG',
      quickQueryStack: '¿Qué stack tecnológico se utilizó?',
      quickQueryFeatures: '¿Cuáles fueron las funciones principales?',
      quickQueryArchitecture: 'Háblame de la arquitectura.',
      defaultSource: `Hybrid RAG · Base de conocimiento de ${SITE_STATS.projectsCount} proyectos`,
      copyMessage: 'Copiar respuesta',
      stopGenerating: 'Detener generación',
      maximizeWindow: 'Maximizar ventana',
      restoreWindow: 'Restaurar ventana',
      openFullModal: 'Abrir en modal completo',
      showGeneralFaqs: 'Mostrar preguntas generales del portfolio (10)',
      hideGeneralFaqs: 'Ocultar preguntas generales del portfolio',
      a11y: {
        inputLabel: 'Escribe tu pregunta sobre proyectos o habilidades',
        typing: 'El asistente está escribiendo una respuesta...',
        assistantLabel: 'Asistente',
        userLabel: 'Tú',
        logLabel: 'Historial de conversación del chat',
        cleared: 'Historial de chat borrado',
      },
    },
  },
  footer: {
    tagline: 'Ingeniería de productos web de alto rendimiento con velocidad potenciada por IA.',
    legalNotice: 'Desarrollado conforme a los estándares europeos RGPD, LOPDGDD española, accesibilidad EAA (Ley 11/2023 / EN 301 549) y transparencia del Reglamento Europeo de IA (Reg. 2026/1744 Art. 50).',
    copyright: 'Todos los derechos reservados.',
    madeWith: 'Desarrollado con',
    techUsing: 'Next.js 16, React 19, TypeScript, Tailwind CSS y Asistente de IA RAG Híbrido',
    cookieSettings: 'Configuración de cookies',
    legalNoticeLink: 'Aviso Legal',
    privacyPolicy: 'Política de Privacidad',
    cookiePolicy: 'Política de Cookies',
  },
  consent: {
    bannerTitle: 'Privacidad y consentimiento de cookies',
    bannerText: 'Este portfolio utiliza cookies analíticas de Google Analytics 4 únicamente para comprender el tráfico agregado y el rendimiento del sitio. No se utilizan cookies publicitarias ni de elaboración de perfiles. Los scripts permanecen bloqueados hasta su consentimiento explícito.',
    acceptAll: 'Aceptar todas',
    decline: 'Rechazar',
    cookiePolicy: 'Política de cookies',
    cookieSettings: 'Configuración de cookies',
    bannerAriaLabel: 'Diálogo de consentimiento de cookies',
    settingsTitle: 'Preferencias de cookies y privacidad',
    settingsDesc: 'Gestione sus preferencias de cookies y telemetría. El almacenamiento esencial es necesario para el funcionamiento básico del sitio y no se puede desactivar.',
    essentialCookies: 'Estrictamente necesarias',
    essentialCookiesDesc: 'Cookies técnicas y almacenamiento local necesarios para la seguridad del sitio, preferencias de tema y persistencia del consentimiento.',
    alwaysActive: 'Siempre activo',
    analyticsCookies: 'Rendimiento y analítica',
    analyticsCookiesDesc: 'Telemetría anónima de Google Analytics 4 para medir el tráfico agregado y la velocidad del sitio. Desactivado por defecto hasta su consentimiento.',
    savePreferences: 'Guardar preferencias',
    closeSettings: 'Cerrar ajustes de cookies',
    policyModal: {
      title: 'Política de cookies y detalles de privacidad',
      subtitle: 'Transparencia sobre almacenamiento técnico y telemetría conforme al RGPD / LSSI-CE',
      purposeHeader: 'Finalidad y base jurídica',
      purposeText: 'Solo tratamos datos de telemetría anónimos con su consentimiento previo (art. 6(1)(a) RGPD y art. 22.2 LSSI-CE). Puede revocar su consentimiento en cualquier momento sin degradar la funcionalidad del sitio.',
      tableHeaders: {
        cookie: 'Identificador de cookie',
        provider: 'Proveedor',
        purpose: 'Finalidad específica',
        expiry: 'Plazo de conservación',
        type: 'Clasificación',
      },
      gaRow: {
        cookie: '_ga, _ga_*',
        provider: 'Google LLC (Google Analytics 4)',
        purpose: 'Calcula métricas agregadas de visitantes, sesiones y optimización del rendimiento del sitio web.',
        expiry: 'Hasta 24 meses (o hasta la revocación del consentimiento)',
        type: 'Analítica (primera parte)',
      },
      rightsHeader: 'Sus derechos y revocación',
      rightsText: 'Tiene derecho a retirar su consentimiento en cualquier momento pulsando el enlace "Configuración de cookies" situado en el pie de página. La revocación elimina instantáneamente las cookies analíticas y detiene la recopilación de datos.',
      closeButton: 'Cerrar',
    },
  },
}
