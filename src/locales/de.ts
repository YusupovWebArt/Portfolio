import { SITE_STATS } from '../lib/ai/generated/site-stats.generated'
import type { Translation } from './types'

export const de: Translation = {
  app: {
    loadingDetails: 'Projektdetails werden geladen...',
    skipToContent: 'Zum Hauptinhalt springen',
  },
  header: {
    nav: {
      home: 'Startseite',
      about: 'Über mich',
      aiWorkflow: 'AI-Workflow',
      projects: 'Projekte',
      skills: 'Kompetenzen',
      whyMe: 'Warum ich',
      services: 'Leistungen',
      blog: 'Blog',
      contact: 'Kontakt',
    },
    langToggle: 'Sprache wechseln',
    themeToggle: {
      toLight: 'Zu hellem Modus wechseln',
      toDark: 'Zu dunklem Modus wechseln',
    },
  },
  hero: {
    elevatorPitch:
      'Entwicklung von Headless-WordPress- und Jamstack-Architekturen sowie modernen React/Next.js-Anwendungen und maßgeschneiderten hybriden RAG-AI-Assistenten. Disziplinierter testgetriebener (TDD) und spezifikationsgesteuerter (SDD) AI-Workflow, optimiert für Core Web Vitals unter einer Sekunde und Generative Engine Optimization (GEO).',
    ctaPrimary: 'Mit RAG AI-Assistent chatten',
    ctaSecondary: 'Lebenslauf herunterladen',
  },
  about: {
    sectionTitle: 'Über mich',
    availableForProjects: 'Offen für Senior-Rollen & Consulting · Spanien / EU (NIE)',
    myJourney: 'Mein Werdegang',
    presentLabel: 'Heute',
    nowLabel: 'Jetzt',
    bio: {
      p1: 'Ich bin ein ergebnisorientierter Fullstack-Webentwickler mit mehr als 5 Jahren Erfahrung in der Entwicklung, Skalierung und technischen Optimierung hochbelasteter Plattformen mit tiefer Spezialisierung auf WordPress. Meine Kernkompetenz liegt an der Schnittstelle moderner Frontend-Ökosysteme (React, Next.js) und anspruchsvoller WordPress-Architekturen - von maßgeschneiderten PHP 8+ Architekturen und sicherer Plugin-Entwicklung bis hin zu hochperformanten Headless-CMS-Setups und umfassender Performance-Optimierung.',
      p2: 'Mein entscheidender Wettbewerbsvorteil ist eine fortschrittliche, AI-gestützte Entwicklungsphilosophie. Anstatt KI als oberflächlichen Code-Assistenten zu betrachten, integriere ich Next-Gen-Systeme - darunter Claude Code, Cursor, Google Antigravity und eigene Retrieval-Augmented Generation (RAG) Pipelines - direkt in den Software Development Life Cycle (SDLC). Nach der Methodik des Spec-Driven Development (SDD) erstelle ich zuerst die technische Spezifikation, nach der die KI den Code präzise umsetzt und verifiziert. Dies beschleunigt komplexe Refactorings, automatisiert Regressionstests und verkürzt die Time-to-Market drastisch - bei strengster Einhaltung von Codequalität, Sicherheit und architektonischer Integrität.',
      p3: 'Über die klassische Entwicklung hinaus wende ich diesen AI-First-Ansatz kontinuierlich beim Wissensmanagement an. Mit fortschrittlichen Werkzeugen wie Gemini Notebook analysiere ich komplexe Dokumentationen und beschleunige technische Recherchen. Um dieses Wissen zu festigen, entwickle ich eigene Bildungs- und Utility-Anwendungen. Dieser Kreislauf aus automatisierter Forschung, schnellem Prototyping und eigener Softwareentwicklung ermöglicht es mir, neue Technologien in beispiellosem Tempo zu meistern und Entwicklungsteams zukunftssichere Lösungen bereitzustellen.',
    },
    stats: {
      projects: 'Abgeschlossene Projekte',
      experience: 'Jahre Erfahrung',
    },
    highlights: {
      wpTitle: 'WordPress-Entwicklung',
      wpPoints: [
        'Individuelle Themes & Plugins (PHP 8.x OOP / WPCS)',
        'Headless-CMS-Architekturen mit React/Next.js',
        'Keine überladenen Page-Builder - reiner nativer Code',
      ],
      appTitle: 'App-Entwicklung',
      appPoints: [
        'Produktionsreifes React 19 & Next.js 16 (TypeScript)',
        'Schnelles Rendering durch Streaming- & Suspense-Muster',
        'Strikte Einhaltung von WCAG 2.2 Barrierefreiheit',
      ],
      seoTitle: 'SEO- & GEO-Optimierung',
      seoPoints: [
        'Marken-Zitierungsstrategien für ChatGPT, Claude und Gemini',
        'Fortschrittliche JSON-LD-Schemas & Core Web Vitals Audits',
        'Serverseitige Tracking-Implementierungen (sGTM)',
      ],
      aiTitle: 'AI- & RAG-Engineering',
      aiPoints: [
        'Individuelle hybride RAG-Pipelines & kontextbezogene AI-Assistenten',
        'Dreifache Entwicklungsgeschwindigkeit mit Claude Code & Cursor',
        'Spezifikationsgesteuerte AI-Workflows (SDD) & automatisierte TDD-Tests',
      ],
    },
    photoCaption: {
      role: 'Webentwickler',
      location: 'Spanien',
      experience: '5+ Jahre Erfahrung',
    },
    educationTitle: 'Meine Ausbildung',
    education: {
      item0: {
        title: 'Fortgeschrittene Webentwicklung & Neue Technologien',
        institution: 'Fokus auf skalierbare Ökosysteme und AI-Integration',
        badge: 'F&E / Technologieforschung',
        description: {
          soloRnd: {
            label: 'Solopreneur Produkt-F&E:',
            text: 'Erforschung und Prototyping von Kerntechnologien für eigene Produkte: Rust MDX-RS-Kompilierung, browsernatives WebAssembly-WordPress (PHP 8.4 / SQLite VFS) und autonome hybride RAG-Architekturen.',
          },
          wp: {
            label: 'WordPress-Backend:',
            text: 'Forschung zu individuellen Plugin-Hooks, OOP-Standards und Core-Architekturen.',
          },
          react: {
            label: 'React-Ökosystem:',
            text: 'Implementierung hochperformanter SSR-Muster und Headless-Verbindungen.',
          },
          ai: {
            label: 'RAG & AI SDLC-Integration:',
            text: 'Entwicklung hybrider RAG-Wissensdatenbanken und spezifikationsgesteuerter Workflows mit Claude Code, Antigravity und MCP.',
          },
          seoGeo: {
            label: 'SEO- & GEO-Evolution:',
            text: 'Strukturierte Schemas für AI-Suchzitierungen und LLM-Empfehlungen.',
          },
          emerging: {
            label: 'Aufkommende Technologien:',
            text: 'Aufbau praktischer Fähigkeiten bei der Erstellung von Telegram Mini Apps (TMA).',
          },
        },
      },
      item1: {
        title: 'Fachkurse & Selbststudium',
        institution: 'Plattformen für kontinuierliche Weiterbildung',
        badge: 'Weiterbildung',
        description: {
          intro: 'Kontinuierliche professionelle Weiterbildung auf führenden Plattformen:',
        },
      },
      item2: {
        title: 'Nationale Technische Universität (Ukraine)',
        institution: 'VNTU - Nationale Technische Universität Winnyzja (Ukraine)',
        badge: 'Akademischer Abschluss',
        description: {
          spec: {
            label: 'Spezialisierung:',
            text: 'Administratives Management in Informationssicherheit und Zugriffskontrolle.',
          },
          infra: {
            label: 'Infrastruktur:',
            text: 'Systemadministration, Netzwerksicherheitsprotokolle und Infrastrukturmanagement.',
          },
        },
      },
    },
    workTitle: 'Meine Berufserfahrung',
    work: {
      itemSolo: {
        title: 'Solopreneur & Solo-Produktentwickler',
        company: 'Unabhängige Produkte & AI Lab',
        desc: {
          solopreneur: {
            label: 'Solopreneurship:',
            text: 'Ganzheitliche Architektur, Entwicklung, Bereitstellung und Monetarisierung eigener Webprodukte und EdTech-Lösungen.',
          },
          fullstackAiLab: {
            label: 'Fullstack AI Lab (fullstackailab.com):',
            text: 'Interaktive EdTech-Plattform: React 19, Next.js 16, WASM WordPress Playground und Rust MDX-RS Kompilierung über 1.135+ Lektionen.',
          },
          unitrition: {
            label: 'Unitrition (unitrition.info):',
            text: 'Nährwertrechner & EU/FDA-Etiketten-Studio auf Basis von Headless WordPress, Next.js 16 App Router, Supabase und Express-API (USDA/CIQUAL/OFF).',
          },
          laboralcv: {
            label: 'LaboralCV España (laboralcv.com):',
            text: 'Zero-Knowledge-, Local-First-HRTech/LegalTech- & ATS-CV-Studio für Spanien (Next.js 16.5, React 19, TypeScript 6, Client-PII-Pseudonymisierung + Google Gemini 2.5 Flash, 6 serverseitige lineare React-PDF-Vorlagen + DOCX, Fail-Closed-Upstash-Redis-Lua, Stripe MoR, 9 Spanien-Rechner 2026/2027, 15-KB-Chrome-MV3 v1.0.3, 320 SSG-Seiten, 397 Tests, 0 Schwachstellen).',
          },
          portfolioPlatform: {
            label: 'Portfolio-Plattform (yusupovartur.com):',
            text: `Next.js 16 SSG-Plattform mit ${SITE_STATS.staticPagesCount} vorgerenderten statischen Seiten (${SITE_STATS.localizedUrlsCount} lokalisierte URLs) über ${SITE_STATS.projectsCount} Projekte und ${SITE_STATS.blogPostsCount} Artikel mit autonomem Hybrid-RAG und WCAG 2.2 AA.`,
          },
        },
      },
      item0: {
        title: 'Front-end Entwickler (Remote Vollzeit/Teilzeit)',
        desc: {
          wpWix: {
            label: 'Individuelle WordPress- & Wix-Entwicklung:',
            text: 'Entwicklung hochperformanter Themes & Plugins von Grund auf (PHP 8.x, OOP, WPCS) und Verwaltung fortschrittlicher Wix-Plattformen.',
          },
          lifecycle: {
            label: 'Lebenszyklus-Management:',
            text: 'Full-Cycle-Deployment, Datenbankmigrationen, Sicherheitspatches und technischer Support für US-Kunden bis 2026.',
          },
          uiux: {
            label: 'UI/UX-Modernisierung:',
            text: 'Redesign von Altsystemen und Umwandlung in moderne, responsive Benutzeroberflächen.',
          },
          perf: {
            label: 'Performance & SEO:',
            text: 'Layout-Optimierung für Core Web Vitals mit stabilen Lighthouse-Werten von 90+.',
          },
          agile: {
            label: 'Agile Entwicklung:',
            text: 'Arbeit in aktiven Scrum-Umgebungen und Zusammenarbeit mit internationalen Teams.',
          },
        },
      },
      item1: {
        title: 'Front-end Entwickler (Remote Teilzeit)',
        desc: {
          bespoke: {
            label: 'Maßgeschneiderte Theme-Entwicklung:',
            text: 'Erstellung schneller, leichtgewichtiger WordPress-Websites ohne überladene Standard-Templates.',
          },
          fullCycle: {
            label: 'Ganzheitliche Projektverantwortung:',
            text: 'Betreuung von Webprojekten vom Architekturentwurf bis zum Server-Launch und cPanel-Wartung.',
          },
          modernization: {
            label: 'Code-Modernisierung:',
            text: 'Refactoring von Legacy-Codebasen zur Verbesserung von Reaktionszeit und Standardkonformität.',
          },
        },
      },
      item2: {
        title: 'Freiberufliche und eigene Projekte',
        company: 'Webentwickler (WordPress, Shopify, WIX), SEO-Spezialist.',
        desc: {
          delivered: {
            label: '30+ Abgeschlossene Projekte:',
            text: 'Erfolgreiche Konzeption und Veröffentlichung von Websites auf internationalen Plattformen (Upwork, Freelancehunt).',
          },
          ecommerce: {
            label: 'E-Commerce & F&E:',
            text: 'Aufbau und Vermarktung eigener Shopify-E-Commerce-Shops mit Dropshipping- und Print-on-Demand (POD)-Methoden sowie Etsy-Verkäufe. Eigenverantwortliche Steuerung von SEO-, SMM- und Marketingstrategien.',
          },
        },
      },
    },
  },
  aiWorkflow: {
    sectionTitle: 'AI-Workflow',
    description: {
      before: 'Kein planloses Programmieren: Jedes Feature folgt einem klaren Pfad von der schriftlichen Spezifikation über den Compiler bis zur Testverifizierung - eine Methodik namens',
      methodology: 'Spec-Driven Development (SDD)',
      middle: '. Ich erledige Routine-, Architektur- und Optimierungsaufgaben schneller und zuverlässiger durch den gezielten Einsatz von AI-Werkzeugen wie',
      toolClaude: 'Claude Code',
      between: ' und',
      toolAntigravity: 'Google Antigravity',
      after: '.',
    },
    tabs: {
      nextStep: 'Nächster Schritt',
      prevStep: 'Vorheriger Schritt',
      step: 'Schritt',
      of: 'von',
      choosePhase: 'Entwicklungsphasen',
      swipe: 'Wischen',
      stepBreakdown: 'Schritt-für-Schritt-Details',
      techTools: 'Technologien & AI-Tools',
    },
    visualizer: {
      pipelineLabel: 'Spec-Driven SDLC Pipeline',
      simulatePipeline: 'Pipeline simulieren',
      stopSimulation: 'Simulation stoppen',
      gatePassed: 'Gate bestanden',
      activeStage: 'Aktive Phase',
      queuedStage: 'Warteschlange',
      liveArtifactTab: 'Live-Artefakt',
      stopGatesTab: 'Qualitäts-Gates',
      copySnippet: 'Snippet kopieren',
      copied: 'Kopiert!',
      askAiCta: 'KI-Assistent zu SDD & TDD fragen',
      inspectorTitle: 'Live-Artefakt & Gate-Inspektor',
      passBadge: 'PASS',
    },
    categories: [
      {
        title: 'Spezifikations-Engineering',
        description: 'Systemarchitektur, präzise Anforderungen und striktes Verifizierungsdesign',
        steps: [
          {
            title: 'Anforderungs- & Kontext-Audit',
            details: [
              {
                name: 'Anforderungsanalyse',
                description: 'Erfassung der Anforderungen und Analyse der Codebasis, Abhängigkeiten und APIs vor der Formulierung von Prompts.',
              },
              {
                name: 'Verhinderung von Halluzinationen',
                description: 'Präzise Definition von Systemgrenzen und Randbedingungen, um logische Fehler der KI von vornherein auszuschließen.',
              },
            ],
          },
          {
            title: 'Ausführbare Akzeptanzkriterien (EARS)',
            details: [
              {
                name: 'Von Text zu Tests',
                description: 'Übersetzung von Anforderungen in das EARS-Format (Easy Approach to Requirements Syntax) zur direkten Generierung automatisierter Tests.',
              },
              {
                name: 'Strukturiertes EARS-Beispiel',
                description: 'Eindeutige Bedingungen und Ergebnisse, anhand derer KI-Agenten die Korrektheit des Codes überprüfen können.',
              },
            ],
          },
        ],
      },
      {
        title: 'Agentische Ausführung',
        description: 'Agentische Codesynthese innerhalb streng konfigurierter Systemgrenzen',
        steps: [
          {
            title: 'Kontext-Engineering & Guardrails',
            details: [
              {
                name: 'Workspace-Konfiguration (.agents)',
                description: 'Festlegung von Arbeitsbereichsregeln (AGENTS.md) und Referenzspezifikationen (DESIGN_SYSTEM.md, SECURITY.md, ARCHITECTURE.md).',
              },
              {
                name: 'Model Context Protocol (MCP)',
                description: 'Direkte Anbindung von Agenten an Datenbanken, Codesuche und APIs, um Kontextverlust bei längeren Sitzungen zu vermeiden.',
              },
            ],
          },
          {
            title: 'Multi-Datei-Entwicklung mit Agenten',
            details: [
              {
                name: 'Parallele Branch-Arbeit',
                description: 'Gleichzeitige Bearbeitung komplexer Features über mehrere Dateien hinweg in isolierten Testumgebungen.',
              },
              {
                name: 'Menschliche Aufsicht (Human-in-the-Loop)',
                description: 'Klare Rollenverteilung: Artur entwirft die Architektur und prüft Kriterien, die KI beschleunigt die Syntaxerstellung.',
              },
            ],
          },
          {
            title: 'Migration von Legacy-Code',
            details: [
              {
                name: 'Inkrementelle Upgrades',
                description: 'Schrittweise Migration älterer Backend-Systeme (z.B. PHP 7 Skripte) auf moderne Standards (PHP 8+, React 19).',
              },
              {
                name: 'Sicherheitsnetze beim Refactoring',
                description: 'Charakterisierungstests erfassen das bestehende Verhalten vor Beginn des Refactorings, um Regressionen auszuschließen.',
              },
            ],
          },
        ],
      },
      {
        title: 'Hybride Verifizierung',
        description: 'Strenge statische Prüfungen, Compiler-Durchläufe und automatisierte Testschleifen',
        steps: [
          {
            title: 'Statische Analyse & Compiler-Prüfungen',
            details: [
              {
                name: 'TypeScript Strict Mode',
                description: 'Compiler-Audits (tsc --noEmit) decken Typkonflikte, Null-Werte und falsche Parameter sofort auf.',
              },
              {
                name: 'Linter-Standard-Gates',
                description: 'Strenge Code-Sauberkeitsregeln mit ESLint und WordPress Coding Standards ohne Ausnahmen für KI-generierten Code.',
              },
            ],
          },
          {
            title: 'Sicherheits-Audits & Testabdeckung',
            details: [
              {
                name: 'Abhängigkeits- & SAST-Audits',
                description: 'Überprüfung von Paketen auf Sicherheitslücken (pnpm audit) und Scans zur Vermeidung von Secret-Leaks in Commits.',
              },
              {
                name: 'Automatisierte Testläufe',
                description: 'Erstellung von Regressionstests und Playwright-Browser-Automatisierungen zur Überprüfung von Benutzerabläufen.',
              },
            ],
          },
        ],
      },
      {
        title: 'Optimierung & Deployment',
        description: 'Core Web Vitals Feinschliff, semantische Indexierung und automatisierte Pipelines',
        steps: [
          {
            title: 'Core Web Vitals & Semantisches SEO',
            details: [
              {
                name: 'Performance-Tuning',
                description: 'WebP-Komprimierung, Code-Splitting und Preloading für Ladezeiten unter einer Sekunde (TTFB/LCP).',
              },
              {
                name: 'Optimierung für KI-Crawler',
                description: 'Strukturierte JSON-LD-Schemas und optimierte llms.txt-Endpunkte für KI-Suchmaschinen (GEO).',
              },
            ],
          },
          {
            title: 'Deployment & Telemetrie',
            details: [
              {
                name: 'Automatisierte CI/CD-Pipelines',
                description: 'Pre-Commit-Hooks blockieren fehlerhafte Syntax, GitHub Actions deployen verifizierte Master-Builds.',
              },
              {
                name: 'Post-Launch-Audits',
                description: 'Echtzeit-Überwachung von Performance, serverseitigen Ereignissen und DSGVO-konformer Analytik.',
              },
            ],
          },
        ],
      },
    ],
  },
  skills: {
    sectionTitle: 'T-Shaped Spezialist',
    sectionDescription:
      'Fähigkeiten & Fachwissen - ein breit gefächertes Portfolio zur Entwicklung hochperformanter Web-Ökosysteme. Von Fullstack-WordPress und React/Next.js bis hin zu AI-unterstützten Workflows verbinde ich saubere Architektur mit SEO-Strategien für skalierbare digitale Lösungen.',
    chooseSpecialization: 'Fachbereich wählen:',
    swipe: 'Wischen',
    keySkillsLabel: 'Kernkompetenzen & Expertise',
    technologiesLabel: 'Technologien & Fachwissen',
    showMore: '+ {n} weitere',
    showLess: 'Weniger anzeigen',
    categories: {
      wp: {
        title: 'WordPress-Entwicklung',
        description: 'Individuelle Themes & Plugins. E-Commerce.',
        skillDetails: [
          {
            name: 'WordPress-Entwicklung',
            description:
              'Entwicklung maßgeschneiderter Themes, Plugin-Architektur, WordPress REST API, Custom Post Types und Customizer-Lösungen.',
          },
          {
            name: 'PHP & MySQL',
            description:
              'Objektorientiertes PHP, Datenbankdesign, Abfrageoptimierung und sichere Programmierpraktiken für stabile Backend-Systeme.',
          },
          {
            name: 'API-Entwicklung',
            description:
              'RESTful API-Design, Authentifizierungssysteme, Datenvalidierung und nahtlose Anbindung externer Dienste und Datenbanken.',
          },
          {
            name: 'Server-Management',
            description:
              'Linux-Serveradministration, Deployment-Strategien, Performance-Monitoring und Sicherheitsstandards für Webanwendungen.',
          },
        ],
      },
      app: {
        title: 'App-Entwicklung',
        description:
          'Entwicklung schneller, skalierbarer Webanwendungen mit React, Next.js, TypeScript und Tailwind CSS.',
        skillDetails: [
          {
            name: 'React-Ökosystem',
            description:
              'Umfassende Erfahrung mit React Hooks, Context API, Redux State Management und modernen Mustern für skalierbare Apps.',
          },
          {
            name: 'TypeScript-Expertise',
            description:
              'Strikte Typisierung, Schnittstellendesign, Generics und verbesserte Entwicklererfahrung für höchste Codequalität.',
          },
          {
            name: 'Modernes CSS',
            description:
              'CSS3-Animationen, Grid- und Flexbox-Layouts, Custom Properties und CSS-in-JS für dynamisches Styling.',
          },
          {
            name: 'Performance-Optimierung',
            description:
              'Code-Splitting, Lazy Loading, Memoization und Bundle-Optimierung für blitzschnelle Ladezeiten.',
          },
        ],
      },
      ai: {
        title: 'AI-Tools & Automatisierung',
        description: 'Moderne AI-Tools und Automatisierung für gesteigerte Entwicklungsproduktivität',
        skillDetails: [
          {
            name: 'AI-unterstützte Entwicklung (SDD)',
            description:
              'Direkte Integration von Next-Gen-Systemen (Claude Code, Cursor, Google Antigravity) in den SDLC nach der Spec-Driven Development Methodik für bis zu 3-fache Geschwindigkeit bei Routineaufgaben.',
          },
          {
            name: 'RAG-Architektur & Kontext-Engineering',
            description:
              'Entwicklung hybrider RAG-Pipelines mit lexikalischem und vektoriellem Scoring, Kontext-Boosting und deterministischen Leitplanken gegen Halluzinationen unter Nutzung von Model Context Protocol (MCP).',
          },
          {
            name: 'Multi-Datei-Agentenausführung',
            description:
              'Parallele Ausführung komplexer Feature-Updates über mehrere Dateien in isolierten Sandboxes unter strikter menschlicher Aufsicht (Human-in-the-Loop).',
          },
          {
            name: 'Hybride Verifizierung & Sicherheit',
            description:
              'Kombination aus statischer Analyse (tsc --noEmit), Linter-Regeln und Charakterisierungstests zur Vermeidung von Regressionen.',
          },
        ],
      },
      seo: {
        title: 'SEO & Performance',
        description: 'Suchmaschinenoptimierung und Steigerung der Web-Performance',
        skillDetails: [
          {
            name: 'Technisches SEO',
            description:
              'Optimierung der Websitestruktur, Crawlbarkeit, Meta-Tags und technische Audits für maximale Sichtbarkeit.',
          },
          {
            name: 'Performance-Optimierung',
            description:
              'Verbesserung der Core Web Vitals, Bildkomprimierung, Lazy Loading und Caching-Strategien für minimale Ladezeiten.',
          },
          {
            name: 'Analytics & Tracking',
            description:
              'Einrichtung von Google Analytics 4, Conversion-Tracking, Nutzerverhaltensanalysen und datengetriebene Optimierung.',
          },
          {
            name: 'Schema-Implementierung',
            description:
              'Strukturierte Daten, Rich Snippets und semantisches HTML für ein besseres Verständnis durch Suchmaschinen.',
          },
        ],
      },
      layout: {
        title: 'Website-Layout & Struktur',
        description: 'Moderne Layout-Systeme und responsive Design-Architektur',
        skillDetails: [
          {
            name: 'CSS Grid & Flexbox',
            description:
              'Fortgeschrittene Layout-Techniken, flexible Rastersysteme und moderne CSS-Methoden für responsive Oberflächen.',
          },
          {
            name: 'Responsive Design',
            description:
              'Mobile-First-Ansatz, Breakpoint-Strategien, fluide Typografie und anpassungsfähige Layouts für alle Bildschirmgrößen.',
          },
          {
            name: 'Layout-Architektur',
            description:
              'Skalierbare CSS-Architektur, komponentenbasiertes Styling und wartbare Code-Organisation nach Design-Systemen.',
          },
          {
            name: 'Barrierefreiheit (A11y)',
            description:
              'WCAG 2.2 AA Konformität, semantisches HTML, Tastaturnavigation und Screen-Reader-Optimierung.',
          },
        ],
      },
      design: {
        title: 'Design-Verständnis',
        description: 'Visuelle Gestaltungsprinzipien und UX-Optimierung',
        skillDetails: [
          {
            name: 'Visuelle Gestaltungsprinzipien',
            description:
              'Balance, Kontrast, visuelle Hierarchie und Komposition für ansprechende und funktionale Benutzeroberflächen.',
          },
          {
            name: 'Typografie & Farbe',
            description:
              'Schriftauswahl, Farbtheorie, Barrierefreiheitskontraste und harmonische Gestaltungssysteme.',
          },
          {
            name: 'UI/UX-Muster',
            description:
              'Gängige Interaktionsmuster, Optimierung von User Flows und Gestaltung intuitiver Benutzererlebnisse.',
          },
          {
            name: 'Design-Systeme',
            description:
              'Aufbau und Pflege von Komponentenbibliotheken, Styleguides und durchgängige Design-Konsistenz.',
          },
        ],
      },
    },
    workTools: {
      sectionLabel: 'Arbeitsumgebung',
      sectionTitle: 'Tools zur Arbeitsorganisation',
      items: [
        {
          name: 'AI-IDEs & Copilots',
          description: 'Claude Code, Google Antigravity, Cursor, Devin, Windsurf',
        },
        {
          name: 'Figma, Pencil & Claude Design',
          description: 'UI/UX-Design, Wireframing & Prototyping',
        },
        {
          name: 'Redmine & Jira',
          description: 'Agiles Aufgaben-Tracking & Projektmanagement',
        },
        {
          name: 'Notion, Miro & NotebookLM',
          description: 'Zusammenarbeit, Mindmapping & KI-Recherche',
        },
        {
          name: 'Slack, MS Teams & Workspace',
          description: 'Teamkommunikation & Cloud-Arbeitsbereich',
        },
        {
          name: 'GitHub & GitLab',
          description: 'Git-Workflows & CI/CD-Automatisierung',
        },
        {
          name: 'Vercel & Netlify',
          description: 'Serverless-Cloud-Hosting-Plattformen',
        },
        {
          name: 'Local WP, XAMPP & Docker',
          description: 'Lokale Entwicklung & Serverumgebungen',
        },
      ],
    },
    softSkills: {
      sectionLabel: 'Persönliche Stärken',
      sectionTitle: 'Soft Skills',
      items: [
        {
          name: 'Problemlösungskompetenz',
          description: 'Analytisches Denken und kreative Lösungen für komplexe technische Herausforderungen',
        },
        {
          name: 'Kommunikation',
          description: 'Präzise technische Kommunikation mit Kunden, Entwicklungsteams und Stakeholdern',
        },
        {
          name: 'Projektmanagement',
          description: 'Agile Methoden, verlässliche Zeitplanung und koordinierte Umsetzung',
        },
        {
          name: 'Anpassungsfähigkeit',
          description: 'Schnelle Einarbeitung in neue Technologien und flexible Anpassung an wechselnde Anforderungen',
        },
        {
          name: 'Kundenorientierung',
          description: 'Vertrauensvoller Umgang, Erwartungsmanagement und erstklassiger Service',
        },
        {
          name: 'Teamzusammenarbeit',
          description: 'Interdisziplinäre Zusammenarbeit, Mentoring und kontinuierlicher Wissensaustausch',
        },
      ],
    },
  },
  projects: {
    sectionTitle: 'Ausgewählte Projekte',
    sectionDescription:
      'Entwicklung hochperformanter digitaler Produkte durch die Verbindung fundierter Entwicklungsexpertise mit AI-gestützter Umsetzungsgeschwindigkeit - von maßgeschneiderten WordPress-Architekturen bis zu produktionsreifen Next.js-Anwendungen.',
    filterAll: 'Alle Projekte',
    viewDetails: 'Details ansehen',
    liveSite: 'Live ansehen',
    page: 'Seite',
    of: 'von',
    prev: 'Zurück',
    next: 'Weiter',
    backToProjects: 'Zurück zu den Projekten',
    zoom: 'Vergrößern',
    fullPageLayout: 'Vollständiges Seitenlayout',
    breadcrumb: 'Brotkrümelnavigation',
    home: 'Startseite',
    tabsLabel: 'Projektdetails',
    close: 'Schließen',
    previousImage: 'Vorheriges Bild',
    nextImage: 'Nächstes Bild',
    screenshot: 'Bildschirmfoto',
    scrollThumbsLeft: 'Vorschaubilder nach links scrollen',
    scrollThumbsRight: 'Vorschaubilder nach rechts scrollen',
    tabs: {
      stack: 'Technologie-Stack',
      features: 'Hauptmerkmale',
      architecture: 'Architektur',
      caseStudy: 'Fallstudie',
    },
  },
  b2bServices: {
    badge: 'B2B-Services & Partnerschaften',
    title: {
      before: 'Digitale Lösungen &',
      highlight: 'White-Label-Partnerschaften',
      after: 'in Europa',
    },
    subtitle: 'Von der Web-Modernisierung bis zur AI-Automatisierung: messbarer ROI für kleine Unternehmen, lokale Dienstleister und Digitalagenturen.',
    tabs: {
      pymes: 'Für KMU & Selbstständige',
      agencies: 'Für Digitalagenturen (White Label)',
    },
    pymesContent: {
      title: 'Hochperformante Weblösungen für Ihr Unternehmen',
      subtitle: 'Verwandeln Sie Ihre digitale Präsenz (Privatkliniken, B2B-SaaS, E-Commerce-Marken, Kanzleien & Beratungen) in einen planbaren Kanal für qualifizierte Kundenanfragen und Buchungen.',
      cards: [
        {
          title: 'Web-Redesign & Modernisierung',
          subtitle: 'Höhere Conversion-Rate von Besuchern zu Kunden',
          body: 'Ich verwandle veraltete Websites in moderne, mobile-optimierte Plattformen, die sofortiges Vertrauen aufbauen und Besucher zu Anrufen und Terminbuchungen motivieren.',
          benefitLabel: 'Geschäftlicher Vorteil',
          benefit: 'Höhere Conversion-Rate und spürbar mehr qualifizierte Kundenanfragen.',
        },
        {
          title: 'Geschwindigkeit & Google Ads Optimierung',
          subtitle: 'Ladezeiten unter 1 Sekunde (PageSpeed 95+)',
          body: 'Ich beschleunige Ihre Website auf Ladezeiten unter einer Sekunde. Dies steigert Ihren Qualitätsfaktor in Google Ads, senkt Klickpreise und verhindert Absprünge auf Mobilgeräten.',
          benefitLabel: 'Geschäftlicher Vorteil',
          benefit: 'Geringere Werbekosten und keine verlorenen Leads durch langsame Ladezeiten.',
        },
        {
          title: 'RAG AI-Assistenten & Automatisierung',
          subtitle: '24/7 KI-Assistenten & Online-Terminbuchung',
          body: 'Ich implementiere maßgeschneiderte RAG-AI-Assistenten, die strikt auf Ihrem verifizierten Leistungskatalog basieren - mit Quellenangaben und deterministischem Fallback sowie automatisierter Terminbuchung rund um die Uhr.',
          benefitLabel: 'Geschäftlicher Vorteil',
          benefit: 'Automatisierte 24/7 Kundenbetreuung und präzise Lead-Qualifizierung.',
        },
        {
          title: 'Lokales SEO & KI-Suchsichtbarkeit',
          subtitle: 'Top-Platzierungen in Google Maps & KI-Antworten',
          body: 'Ich integriere strukturierte JSON-LD-Daten für Spitzenplatzierungen in Google Maps und KI-Suchmaschinen (ChatGPT, Claude, Google AI Overviews) bei lokalen Suchanfragen.',
          benefitLabel: 'Geschäftlicher Vorteil',
          benefit: 'Hohe regionale Sichtbarkeit, wenn Kunden nach Dienstleistungen in Ihrer Nähe suchen.',
        },
        {
          title: 'E-Commerce & Online-Shops',
          subtitle: 'Reibungsloser Checkout & Zahlungsintegration',
          body: 'Ich entwickle extrem schnelle Online-Shops (Shopify / WooCommerce) mit integrierter Zahlungsabwicklung und automatisierten Abläufen für kontinuierliche Verkäufe.',
          benefitLabel: 'Geschäftlicher Vorteil',
          benefit: 'Automatisierte Verkäufe und ein reibungsloser Checkout-Prozess für Ihre Kunden.',
        },
        {
          title: 'DSGVO-Konformität & Rechtssicherheit',
          subtitle: '100% europäischer Datenschutz nach DSGVO',
          body: 'Ich passe Ihre Website an alle europäischen Datenschutzvorgaben an (verschlüsselte Formulare, rechtssichere Cookie-Banner, Impressum), um Abmahnungen und Bußgelder zu verhindern.',
          benefitLabel: 'Geschäftlicher Vorteil',
          benefit: 'Umfassende Rechtssicherheit und vollständiger Schutz vor Datenschutzstrafen.',
        },
      ],
    },
    agenciesContent: {
      title: 'Senior White-Label-Technologiepartner für Agenturen',
      subtitle: 'Erweitern Sie Ihre Agenturkapazitäten mit erfahrener Senior-Entwicklung unter Ihrer eigenen Marke - ohne feste Personalkosten.',
      cards: [
        {
          title: 'White-Label-Entwicklung (NDA)',
          subtitle: '100% Vertraulichkeit & kein Kundenkontakt',
          body: 'Ich setze Webprojekte vollständig unter Ihrer Agentur-Identität um. Strikte Geheimhaltung (NDA) und kein direkter Kontakt zu Ihren Endkunden garantiert.',
          benefitLabel: 'Agenturvorteil',
          benefit: 'Realisierung anspruchsvoller Kundenprojekte unter Ihrer Marke in absoluter Diskretion.',
        },
        {
          title: 'Code-Modernisierung & Refactoring',
          subtitle: 'Sauberer React 19 & nativer WordPress-Stack',
          body: 'Ich überarbeite überladene Kunden-Websites und ersetze langsame Page-Builder durch saubere, moderne Architekturen, die wartbar, sicher und blitzschnell sind.',
          benefitLabel: 'Agenturvorteil',
          benefit: 'Hochperformante Codebasen, die den technischen Ruf Ihrer Agentur stärken.',
        },
        {
          title: 'RAG- & AI-Lösungen für Agenturkunden',
          subtitle: 'Neues margenstarkes Leistungsangebot',
          body: 'Ergänzen Sie Ihr Leistungsportfolio um maßgeschneiderte RAG-AI-Assistenten. Ich entwickle intelligente Chatbots und Automatisierungen auf Basis von Kundendaten.',
          benefitLabel: 'Agenturvorteil',
          benefit: 'Erschließung lukrativer Zusatzumsätze mit modernen RAG-AI-Services.',
        },
        {
          title: 'Technische Audits & Core Web Vitals',
          subtitle: 'Lighthouse 90+ Optimierung',
          body: 'Ich behebe tiefliegende technische SEO-, Geschwindigkeits- und Barrierefreiheits-Probleme bei Ihren Kunden-Websites für beste Performance-Werte.',
          benefitLabel: 'Agenturvorteil',
          benefit: 'Mühelose Lösung komplexer Performance-Herausforderungen ohne internen Stress.',
        },
        {
          title: 'Flexible Zusammenarbeit & Schnelle Angebote',
          subtitle: 'Sicherung der Agenturmargen',
          body: 'Maximale Flexibilität: Stundenpakete, Festpreise oder kontinuierliche Sprint-Unterstützung mit transparenten Kostenvoranschlägen innerhalb von 24-48 Stunden.',
          benefitLabel: 'Agenturvorteil',
          benefit: 'Kalkulierbare Kosten und flexible Modelle zur Sicherung Ihrer Projektmargen.',
        },
      ],
    },
    pricingTransparency: {
      badge: 'Projektumfang & Kalkulation',
      title: 'Wie Projektumfang & Kalkulation funktionieren',
      subtitle: 'Jedes Engineering-Projekt wird transparent anhand messbarer Ergebnisse, technischer Komplexität und realistischer Zeitpläne strukturiert - ohne versteckte Gebühren oder unklare Aufschläge.',
      modelsTitle: '3 Zusammenarbeitsmodelle',
      models: [
        'Festpreis-Meilensteine - klare schriftliche Spezifikation, gestaffelte Abnahmen und ein vor Projektstart verbindlich abgestimmter Rahmen.',
        'Dedizierte Engineering-Sprints - wöchentliche oder zweiwöchentliche Zyklen in React 19, Next.js 16 oder Custom WordPress für wachsende Produkte.',
        'White-Label-Agenturpartner (NDA) - vertrauliche Senior-Kapazität für Digitalagenturen und Beratungen zu planbaren Partnerkonditionen.',
      ],
      factorsTitle: 'Was den Aufwand bestimmt',
      factors: [
        'Architektur & Integrationen - statisches/SSR Next.js 16 gegenüber individuellem WooCommerce/Shopify-Checkout, CRM-, ERP- oder Zahlungsanbindungen.',
        'Mehrsprachigkeit, SEO/GEO & Compliance - Anzahl der Sprachen, strukturierte JSON-LD-Daten, WCAG 2.2 AA / EAA (Ley 11/2023, EN 301 549) Barrierefreiheit und DSGVO / EU AI Act (VO 2026/1744 Art. 50).',
        'Datenmigration & Custom KI - Umfang bestehender Inhalte, Indexierung eigener Hybrid-RAG-Wissensdatenbanken und automatisierte Tests.',
      ],
      promise: 'Senden Sie Ihre URL oder Ihr Kurzbriefing per WhatsApp, E-Mail oder über den KI-Projektkalkulator - Sie erhalten innerhalb von 24-48 Stunden eine schriftliche Aufschlüsselung von Leistungen und Zeitplan.',
      ctaEstimator: 'Interaktiven KI-Projektkalkulator starten',
    },
  },
  contact: {
    badge: 'Kontakt aufnehmen',
    title: {
      before: 'Lassen Sie uns etwas',
      highlight: 'Außergewöhnliches',
    },
    description:
      `Bereit für Ihr nächstes Projekt? Wählen Sie unten einen direkten 1-Klick-Kanal oder fragen Sie meinen hybriden RAG-KI-Assistenten, trainiert auf allen ${SITE_STATS.projectsCount} Projekten und ${SITE_STATS.blogPostsCount} Fachartikeln.`,
    directChannels: 'Direkte Kanäle',
    followCredentials: 'Profile & Nachweise',
    reveal: {
      email: 'E-Mail senden (1 Klick)',
      phone: 'Auf WhatsApp schreiben (1 Klick)',
      telegram: 'Auf Telegram schreiben (1 Klick)',
      revealLabel: 'Direktkanal öffnen',
      noscript: 'JavaScript wird benötigt, um Kontaktdaten anzuzeigen. Sie können mich direkt über LinkedIn erreichen: linkedin.com/in/artur-iusupov/',
    },
    contactTags: {
      email: 'Für offizielle Anfragen & Projekte',
      phone: 'Ideal für kurze Absprachen',
      telegram: 'Schneller asynchroner Chat',
    },
    emailLabel: 'E-Mail',
    locationLabel: 'Standort',
    locationValue: 'Sevilla, Spanien',
    locationTag: 'Remote / Reisebereit',
    quickWhatsApp: 'Auf WhatsApp schreiben',
    faqSource: 'Direkte FAQ',
    chatbot: {
      title: 'RAG AI-Assistenten-Konsole',
      placeholder: 'Frage eingeben...',
      clearButton: 'Löschen',
      sendButton: 'Senden',
      welcomeMessage: `KI-Hinweis (Art. 50 EU AI Act): Hallo! Ich bin Arturs automatisierter Hybrid-RAG-KI-Assistent - Sie interagieren mit einem System künstlicher Intelligenz, nicht mit einem Menschen. Ich habe alle ${SITE_STATS.projectsCount} Fallstudien und ${SITE_STATS.blogPostsCount} Fachartikel indexiert. Fragen Sie mich gerne zu Architektur, Tech-Stack oder Projektumfang!`,
      aiDisclosureShort: 'Hinweis gem. Art. 50 EU AI Act: Sie interagieren mit einem automatisierten KI-Assistenten (Hybrid RAG), nicht mit einem Menschen.',
      aiDisclosure: 'Transparenzhinweis (Art. 50 EU AI Act): Antworten in dieser Konsole werden automatisch durch ein KI-System auf Basis der Portfolio-Dokumentation erzeugt und stellen kein verbindliches Vertragsangebot dar.',
      aiPrivacyLink: 'Datenschutz & KI',
      assistantName: 'Arturs RAG AI-Assistent',
      liveConsole: `Hybrid RAG · ${SITE_STATS.projectsCount} Fallstudien indexiert`,
      faqHeader: 'Häufig gestellte Fragen',
      online: `ONLINE · Hybrid RAG · ${SITE_STATS.projectsCount} Projekte DB`,
      closeChat: 'Chat schließen',
      activeContext: 'Aktiver RAG-Kontext',
      clearContext: 'Projektkontext zurücksetzen',
      resetContext: 'Zurücksetzen',
      quickQueriesHeader: 'Schnelle RAG-Fragen',
      quickQueryStack: 'Welcher Technologie-Stack wurde genutzt?',
      quickQueryFeatures: 'Was waren die Hauptfunktionen?',
      quickQueryArchitecture: 'Erzähle mir von der Architektur.',
      defaultSource: `Hybrid RAG · Wissensdatenbank mit ${SITE_STATS.projectsCount} Projekten`,
      copyMessage: 'Antwort kopieren',
      stopGenerating: 'Generierung stoppen',
      maximizeWindow: 'Fenster maximieren',
      restoreWindow: 'Fenster verkleinern',
      openFullModal: 'Im Vollbild-Modal öffnen',
      showGeneralFaqs: 'Allgemeine Portfolio-FAQs anzeigen (10)',
      hideGeneralFaqs: 'Allgemeine Portfolio-FAQs ausblenden',
      a11y: {
        inputLabel: 'Geben Sie Ihre Frage zu Projekten oder Fähigkeiten ein',
        typing: 'Assistent tippt eine Antwort...',
        assistantLabel: 'Assistent',
        userLabel: 'Sie',
        logLabel: 'Chatverlauf',
        cleared: 'Chatverlauf gelöscht',
      },
    },
  },
  footer: {
    tagline: 'Entwicklung hochperformanter Webprodukte mit AI-gestützter Geschwindigkeit.',
    legalNotice: 'Entwickelt unter Einhaltung der EU-DSGVO, des spanischen LOPDGDD, der Barrierefreiheit nach EAA (Ley 11/2023 / EN 301 549) sowie der Transparenzvorgaben des EU AI Act (VO 2026/1744 Art. 50).',
    copyright: 'Alle Rechte vorbehalten.',
    madeWith: 'Erstellt mit',
    techUsing: 'Next.js 16, React 19, TypeScript, Tailwind CSS & Hybrid RAG AI Assistant',
    cookieSettings: 'Cookie-Einstellungen',
    legalNoticeLink: 'Impressum',
    privacyPolicy: 'Datenschutzerklärung',
    cookiePolicy: 'Cookie-Richtlinie',
  },
  consent: {
    bannerTitle: 'Datenschutz & Cookie-Einwilligung',
    bannerText: 'Dieses Portfolio nutzt datenschutzfreundliche Google Analytics 4 Cookies ausschließlich zur anonymen Analyse von Besucherzahlen und Ladezeiten. Es werden keine Marketing- oder Profiling-Cookies eingesetzt. Skripte bleiben bis zu Ihrer ausdrücklichen Zustimmung blockiert.',
    acceptAll: 'Alle akzeptieren',
    decline: 'Ablehnen',
    cookiePolicy: 'Cookie-Richtlinie',
    cookieSettings: 'Cookie-Einstellungen',
    bannerAriaLabel: 'Cookie-Einwilligungsdialog',
    settingsTitle: 'Cookie- & Datenschutzeinstellungen',
    settingsDesc: 'Verwalten Sie Ihre Einstellungen für Cookies und Telemetrie. Notwendige Cookies sind für den Betrieb der Website erforderlich und können nicht deaktiviert werden.',
    essentialCookies: 'Technisch notwendig',
    essentialCookiesDesc: 'Grundlegende Cookies und Local-Storage-Werte für Website-Sicherheit, Spracheinstellungen und die Speicherung Ihrer Einwilligung.',
    alwaysActive: 'Immer aktiv',
    analyticsCookies: 'Performance & Analyse',
    analyticsCookiesDesc: 'Anonyme Google Analytics 4 Messungen zur Analyse von Besucherströmen und Geschwindigkeit. Standardmäßig deaktiviert bis zu Ihrer Zustimmung.',
    savePreferences: 'Einstellungen speichern',
    closeSettings: 'Cookie-Einstellungen schließen',
    policyModal: {
      title: 'Cookie-Richtlinie & Datenschutzdetails',
      subtitle: 'Transparenz bezüglich technischer Speicherung und Telemetrie gemäß EU-DSGVO',
      purposeHeader: 'Zweck und Rechtsgrundlage',
      purposeText: 'Wir verarbeiten anonyme Telemetriedaten nur nach Ihrer vorherigen Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können Ihre Einwilligung jederzeit ohne Funktionseinschränkungen der Website widerrufen.',
      tableHeaders: {
        cookie: 'Cookie-Bezeichnung',
        provider: 'Anbieter',
        purpose: 'Verwendungszweck',
        expiry: 'Speicherdauer',
        type: 'Klassifizierung',
      },
      gaRow: {
        cookie: '_ga, _ga_*',
        provider: 'Google LLC (Google Analytics 4)',
        purpose: 'Erfasst anonyme Besucher-, Sitzungs- und Kampagnendaten zur Optimierung der Website.',
        expiry: 'Bis zu 24 Monate (oder bis zum Widerruf der Einwilligung)',
        type: 'Analytik (Erstanbieter-Kontext)',
      },
      rightsHeader: 'Ihre Rechte & Widerruf',
      rightsText: 'Sie haben das Recht, Ihre Einwilligung jederzeit über den Link "Cookie-Einstellungen" in der Fußzeile zu widerrufen. Beim Widerruf werden analytische Cookies sofort gelöscht und das Tracking gestoppt.',
      closeButton: 'Schließen',
    },
  },
}
