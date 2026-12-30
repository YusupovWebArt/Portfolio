import { SITE_STATS } from '../lib/ai/generated/site-stats.generated'
import type { Translation } from './types'

export const en: Translation = {
  app: {
    loadingDetails: 'Loading project details...',
    skipToContent: 'Skip to main content',
  },
  header: {
    nav: {
      home: 'Home',
      about: 'About Me',
      aiWorkflow: 'AI Workflow',
      projects: 'Projects',
      skills: 'Skills',
      whyMe: 'Why Me',
      services: 'Services',
      blog: 'Blog',
      contact: 'Contact',
    },
    langToggle: 'Switch language',
    themeToggle: {
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
    },
  },
  hero: {
    elevatorPitch:
      'Engineering Headless WordPress & Jamstack architectures alongside modern React/Next.js applications and custom Hybrid RAG AI assistants, using a disciplined Test-Driven (TDD) & Spec-Driven AI workflow optimized for sub-second Core Web Vitals and Generative Engine Optimization (GEO).',
    ctaPrimary: 'Chat with RAG AI Assistant',
    ctaSecondary: 'Download CV',
  },
  about: {
    sectionTitle: 'About Me',
    availableForProjects: 'Open to Senior Roles & Consulting · Spain / EU (NIE)',
    myJourney: 'My Journey',
    presentLabel: 'Present',
    nowLabel: 'Now',
    bio: {
      p1: 'I am a results-driven Fullstack Web Engineer with 5+ years of experience engineering, scaling, and technically optimizing high-load platforms, with a deep architectural specialization in WordPress. My expertise lies at the sharp intersection of modern frontend ecosystems (React, Next.js) and enterprise-grade WordPress engineering - ranging from custom PHP 8+ architectures and secure plugin development to high-performance Headless CMS configurations and deep performance engineering.',
      p2: 'My core competitive edge is a sophisticated, AI-first engineering philosophy. Rather than treating AI as a superficial coding assistant, I systematically integrate next-generation systems - including Claude Code, Cursor, Google Antigravity, and custom Retrieval-Augmented Generation (RAG) pipelines - directly into the Software Development Life Cycle (SDLC), following a Spec-Driven Development (SDD) methodology: I define the technical specification first, then have AI implement and verify against it rather than improvise. I heavily leverage AI to build context-aware RAG assistants, automate complex development workflows, and conduct deep technical research. By blending my practical architectural experience with AI-augmented development, I fast-track complex refactoring, automate regression checks, and drastically compress Time-to-Market - all while enforcing strict code quality, security, and architectural integrity.',
      p3: 'Beyond core development, I actively apply this AI-first framework to continuous learning and knowledge management. I utilize advanced tools like Gemini Notebook for synthesizing complex technical documentation and accelerating research. To anchor this knowledge, I build my own custom educational and utility applications. This continuous loop of automated research, rapid prototyping, and self-directed application development allows me to master new technologies at an unprecedented pace and consistently bring cutting-edge solutions to the teams I work with.',
    },
    stats: {
      projects: 'Projects Completed',
      experience: 'Years Experience',
    },
    highlights: {
      wpTitle: 'WordPress Development',
      wpPoints: [
        'Custom themes & plugins (PHP 8.x OOP / WPCS)',
        'Headless CMS setups with React/Next.js',
        'Zero bloated builders - pure native code',
      ],
      appTitle: 'App Development',
      appPoints: [
        'Production-ready React 19 & Next.js 16 (TypeScript)',
        'Fast rendering via Streaming & Suspense patterns',
        'Rigid compliance with WCAG 2.2 accessibility',
      ],
      seoTitle: 'SEO & GEO Optimization',
      seoPoints: [
        'Brand citation strategies for ChatGPT, Claude, and Gemini',
        'Advanced JSON-LD schemas & Core Web Vitals audit',
        'Server-side tracking deployments (sGTM)',
      ],
      aiTitle: 'AI & RAG Engineering',
      aiPoints: [
        'Custom Hybrid RAG pipelines & context-aware AI assistants',
        '3x engineering velocity using Claude Code & Cursor',
        'Spec-Driven AI Harnessing (SDD) & automated TDD checks',
      ],
    },
    photoCaption: {
      role: 'Web developer',
      location: 'Spain',
      experience: '5+ Years Experience',
    },
    educationTitle: 'My Education',
    education: {
      item0: {
        title: 'Advanced Web Engineering & Emerging Tech',
        institution: 'Focus on Scalable Ecosystems and AI Integration',
        badge: 'R&D / Tech Research',
        description: {
          soloRnd: {
            label: 'Solopreneur Product R&D:',
            text: 'Researching and prototyping core technologies for personal products: Rust MDX-RS compilation, in-browser WebAssembly WordPress (PHP 8.4 / SQLite VFS), and autonomous Hybrid RAG architectures.',
          },
          wp: {
            label: 'WordPress Backend:',
            text: 'Researching custom plugin hooks, OOP standards, and low-level core architectures.',
          },
          react: {
            label: 'React Ecosystem:',
            text: 'Implementing high-performance Server-Side Rendered (SSR) patterns and headless connections.',
          },
          ai: {
            label: 'RAG & AI SDLC Integration:',
            text: 'Engineering Hybrid RAG knowledge engines and Spec-Driven workflows using Claude Code, Antigravity, and MCP.',
          },
          seoGeo: {
            label: 'SEO & GEO Evolution:',
            text: 'Studying and deploying structured schemas for AI search citations and LLM recommendations.',
          },
          emerging: {
            label: 'Emerging Tech:',
            text: 'Evolving practical skills in building Telegram Mini Apps (TMA).',
          },
        },
      },
      item1: {
        title: 'Professional Courses & Self-Study',
        institution: 'Continuous Learning Platforms',
        badge: 'Continuing Education',
        description: {
          intro:
            'Consistent professional development across leading platforms:',
        },
      },
      item2: {
        title: 'National Technical University (Ukraine)',
        institution: 'VNTU - Vinnitsa National Technical University (Ukraine)',
        badge: 'Academic Degree',
        description: {
          spec: {
            label: 'Specialization:',
            text: 'Administrative management in information security and access control.',
          },
          infra: {
            label: 'Infrastructure:',
            text: 'Systems administration, network security protocols, and infrastructure management.',
          },
        },
      },
    },
    workTitle: 'My Work Experience',
    work: {
      itemSolo: {
        title: 'Solopreneur & Solo Product Engineer',
        company: 'Independent Products & AI Lab',
        desc: {
          solopreneur: {
            label: 'Solopreneurship:',
            text: 'End-to-end architecture, development, deployment, and monetization of personal production web products and EdTech solutions.',
          },
          fullstackAiLab: {
            label: 'Fullstack AI Lab (fullstackailab.com):',
            text: 'Interactive EdTech platform: React 19, Next.js 16, WASM WordPress Playground, and Rust MDX-RS compilation across 1,135+ lessons.',
          },
          unitrition: {
            label: 'Unitrition (unitrition.info):',
            text: 'Food composition calculator & EU/FDA nutrition label studio built on Headless WordPress, Next.js 16 App Router, Supabase, and Express API (USDA/CIQUAL/OFF).',
          },
          laboralcv: {
            label: 'LaboralCV España (laboralcv.com):',
            text: 'Zero-Knowledge, local-first HRTech/LegalTech & ATS CV studio for Spain (Next.js 16.5, React 19, TypeScript 6, client PII pseudonymizer + Google Gemini 2.5 Flash, 6 server-side linear React-PDF templates + DOCX, fail-closed Upstash Redis Lua, Stripe MoR, 9 Spain 2026/2027 calculators, 15 KB Chrome MV3 v1.0.3, 320 SSG pages, 397 tests, 0 prod vulnerabilities).',
          },
          portfolioPlatform: {
            label: 'Portfolio Platform (yusupovartur.com):',
            text: `Next.js 16 SSG platform pre-rendering ${SITE_STATS.staticPagesCount} static pages (${SITE_STATS.localizedUrlsCount} localized URLs) across ${SITE_STATS.projectsCount} projects and ${SITE_STATS.blogPostsCount} articles with autonomous Hybrid RAG and WCAG 2.2 AA.`,
          },
        },
      },
      item0: {
        title: 'Front-end Developer (Remote Full-time/Part-time)',
        desc: {
          wpWix: {
            label: 'Custom WordPress & Wix Dev:',
            text: 'Engineered high-performance themes & plugins from scratch (PHP 8.x, OOP, WPCS) and managed advanced Wix platforms.',
          },
          lifecycle: {
            label: 'Lifecycle Management:',
            text: 'Handled full-cycle deployment, database migrations, security patches, and engineering support for US clients through 2026.',
          },
          uiux: {
            label: 'UI/UX Re-engineering:',
            text: 'Led redesigns of legacy sites, converting them into modern, responsive frontends.',
          },
          perf: {
            label: 'Performance & SEO:',
            text: 'Optimized layout structures for Core Web Vitals, achieving stable 90+ Lighthouse scores.',
          },
          agile: {
            label: 'Agile Delivery:',
            text: 'Worked inside active Scrum environments collaborating with international cross-functional teams.',
          },
        },
      },
      item1: {
        title: 'Front-end Developer (Remote Part-time)',
        desc: {
          bespoke: {
            label: 'Bespoke Theme Development:',
            text: 'Created light, fast custom WordPress sites, completely avoiding bloated pre-made templates.',
          },
          fullCycle: {
            label: 'Full-Cycle Ownership:',
            text: 'Owned web projects from architectural drafting to final server launch and cPanel maintenance.',
          },
          modernization: {
            label: 'Code Modernization:',
            text: 'Refactored legacy codebases to improve UI responsiveness and alignment with current standards.',
          },
        },
      },
      item2: {
        title: 'Freelance and Personal projects',
        company: 'Web-developer (WordPress, Shopify, WIX), SEO-specialist.',
        desc: {
          delivered: {
            label: '30+ Delivered Projects:',
            text: 'Successfully designed and launched sites on global freelancing platforms (Upwork, Freelancehunt).',
          },
          ecommerce: {
            label: 'E-commerce & R&D:',
            text: 'Created and promoted personal Shopify e-commerce stores utilizing dropshipping and Print-on-Demand (POD) methodologies, and managed commercial sales on Etsy. Personally owned full-stack execution of SEO, SMM, and digital marketing strategies.',
          },
        },
      },
    },
  },
  aiWorkflow: {
    sectionTitle: 'AI Workflow',
    description: {
      before: 'Not vibe coding: every feature travels a strict path from written specification to compiler pass and test verification - a methodology the industry calls',
      methodology: 'Spec-Driven Development (SDD)',
      middle: '. I execute routine, architectural, and optimization tasks faster and more reliably by amplifying my expertise with specialized AI tools like',
      toolClaude: 'Claude Code',
      between: ' and',
      toolAntigravity: 'Google Antigravity',
      after: '.',
    },
    tabs: {
      nextStep: 'Next step',
      prevStep: 'Previous step',
      step: 'Step',
      of: 'of',
      choosePhase: 'Development Phases',
      swipe: 'Swipe',
      stepBreakdown: 'Step Breakdown',
      techTools: 'Technologies & AI Tools',
    },
    visualizer: {
      pipelineLabel: 'Spec-Driven SDLC Pipeline',
      simulatePipeline: 'Simulate Pipeline',
      stopSimulation: 'Stop Simulation',
      gatePassed: 'Gate Passed',
      activeStage: 'Active Stage',
      queuedStage: 'Queued',
      liveArtifactTab: 'Live Artifact',
      stopGatesTab: 'Quality Stop-Gates',
      copySnippet: 'Copy snippet',
      copied: 'Copied!',
      askAiCta: 'Ask AI Assistant about SDD & TDD',
      inspectorTitle: 'Live Artifact & Gate Inspector',
      passBadge: 'PASS',
    },
    categories: [
      {
        title: 'Spec Engineering',
        description: 'System architecture, precise requirements, and strict verification design',
        steps: [
          {
            title: 'Requirements & Context Auditing',
            details: [
              {
                name: 'Sourcing & Discovery',
                description: 'Gathering raw user requirements and conducting a low-level audit of the existing codebase, dependencies, and API endpoints before formulating instructions.',
              },
              {
                name: 'Preventing Hallucinations',
                description: 'Explicitly profiling constraints and boundary conditions. A lack of human architectural guidance on this step is the primary cause of AI logic errors.',
              },
            ],
          },
          {
            title: 'Executable Acceptance Criteria (EARS)',
            details: [
              {
                name: 'From Text to Verification',
                description: 'Translating loose specifications into EARS (Easy Approach to Requirements Syntax) format, providing unambiguous guidelines that can be compiled directly into automated tests.',
              },
              {
                name: 'Structured EARS Example',
                description: 'Defining precise conditions and outcomes for the AI agent to verify against, rather than improvising logic.',
              },
            ],
          },
        ],
      },
      {
        title: 'Agentic Execution',
        description: 'Agentic code synthesis inside strict pre-configured system boundaries',
        steps: [
          {
            title: 'Context Engineering & Guardrails',
            details: [
              {
                name: 'Workspace Config (.agents)',
                description: 'Establishing workspace rules (AGENTS.md) and reference specs (DESIGN_SYSTEM.md, SECURITY.md, ARCHITECTURE.md) detailing styling standards, security bounds, and system configurations.',
              },
              {
                name: 'Model Context Protocol (MCP)',
                description: 'Plugging agents directly into databases, code search utilities, and environment APIs. This keeps models aligned and stops context drift over long sessions.',
              },
            ],
          },
          {
            title: 'Multi-File Agentic Coding',
            details: [
              {
                name: 'Parallel Branch Writing',
                description: 'Executing complex feature updates across multiple files simultaneously, leveraging sandboxed agents working in concurrent branches.',
              },
              {
                name: 'Human-in-the-Loop Supervision',
                description: 'Maintaining clear role separation: Artur designs the system and signs off on criteria, while AI speeds up syntax and boilerplate generation.',
              },
            ],
          },
          {
            title: 'Legacy Code Migration',
            details: [
              {
                name: 'Incremental Upgrades',
                description: 'Migrating legacy backend systems (e.g. PHP 7 custom scripts) to modern standards (PHP 8+, React 19) in small, testable chunks.',
              },
              {
                name: 'Refactoring Safety Nets',
                description: 'Writing quick characterization tests to capture the baseline behavior before refactoring begins, eliminating regression risks.',
              },
            ],
          },
        ],
      },
      {
        title: 'Hybrid Verification',
        description: 'Strict static checks, compiler passes, and automated test loops',
        steps: [
          {
            title: 'Static Analysis & Compiler Checks',
            details: [
              {
                name: 'TypeScript Strict Mode',
                description: 'Running compiler audits (tsc --noEmit) to catch type mismatches, null values, and parameter mismatches instantly.',
              },
              {
                name: 'Linter Standard Gates',
                description: 'Enforcing strict code cleanliness rules using ESLint and custom coding standards (like WordPress Coding Standards) with no exemptions for AI code.',
              },
            ],
          },
          {
            title: 'Security Auditing & Test Coverage',
            details: [
              {
                name: 'Dependency & SAST Audits',
                description: 'Scanning packages for known vulnerabilities (pnpm audit) and running static security analyzers to ensure zero secret/key leakage in commits.',
              },
              {
                name: 'Agentic Test Runs',
                description: 'Writing regression tests and running browser automation scripts (Playwright) to capture screen execution and verify user flows.',
              },
            ],
          },
        ],
      },
      {
        title: 'Optimization & Deploy',
        description: 'Core Web Vitals tuning, semantic indexing, and automated pipelines',
        steps: [
          {
            title: 'Core Web Vitals & Semantic SEO',
            details: [
              {
                name: 'Performance Tuning',
                description: 'Compressing assets to WebP, enabling code splitting, and preloading hero assets to achieve sub-second loading speeds (TTFB/LCP).',
              },
              {
                name: 'AI-Crawler Optimization',
                description: 'Deploying structured JSON-LD schemas and configuring optimized llms.txt endpoints to feed context directly to AI search engines (GEO).',
              },
            ],
          },
          {
            title: 'Deployment & Telemetry',
            details: [
              {
                name: 'Automated CI/CD Pipelines',
                description: 'Running pre-commit hooks locally to reject invalid syntax and using GitHub Actions to automatically deploy verified master builds.',
              },
              {
                name: 'Post-Launch Audits',
                description: 'Tracking live performance baselines, server-side events, and GDPR-compliant analytics to verify optimization results against specs.',
              },
            ],
          },
        ],
      },
    ],
  },
  skills: {
    sectionTitle: 'T-Shaped Specialist',
    sectionDescription:
      'Skills & Expertise - a multi-disciplinary skill set focused on building high-performance web ecosystems. From Full-stack WordPress and React/Next.js engineering to AI-augmented workflows, I combine clean architecture with SEO-driven strategies to deliver scalable, future-proof digital solutions.',
    chooseSpecialization: 'Choose Specialization:',
    swipe: 'Swipe',
    keySkillsLabel: 'Key Skills & Expertise',
    technologiesLabel: 'Technologies & Knowledge',
    showMore: '+ {n} more',
    showLess: 'Show less',
    categories: {
      wp: {
        title: 'WordPress Development',
        description: 'Custom Themes & Plugins. Ecommerce.',
        skillDetails: [
          {
            name: 'WordPress Development',
            description:
              'Custom theme development, plugin architecture, WordPress REST API, custom post types, and advanced customizer implementations.',
          },
          {
            name: 'PHP & MySQL',
            description:
              'Object-oriented PHP programming, database design, query optimization, and secure coding practices for robust backend systems.',
          },
          {
            name: 'API Development',
            description:
              'RESTful API design, authentication systems, data validation, and integration with third-party services and databases.',
          },
          {
            name: 'Server Management',
            description:
              'Linux server administration, deployment strategies, performance monitoring, and security best practices for web applications.',
          },
        ],
      },
      app: {
        title: 'App Development',
        description:
          'Building fast, scalable web applications using React, Next.js, TypeScript, and Tailwind CSS.',
        skillDetails: [
          {
            name: 'React Ecosystem',
            description:
              'Deep expertise in React hooks, context API, Redux for state management, and modern React patterns for building scalable applications.',
          },
          {
            name: 'TypeScript Mastery',
            description:
              'Strong typing, interface design, generic programming, and leveraging TypeScript for better code quality and developer experience.',
          },
          {
            name: 'Modern CSS',
            description:
              'Advanced CSS3 features, animations, Grid/Flexbox layouts, custom properties, and CSS-in-JS solutions for dynamic styling.',
          },
          {
            name: 'Performance Optimization',
            description:
              'Code splitting, lazy loading, memoization techniques, and bundle optimization for fast-loading React applications.',
          },
        ],
      },
      ai: {
        title: 'AI Tools & Automation',
        description: 'Modern AI tools and automation for enhanced development productivity',
        skillDetails: [
          {
            name: 'AI-Augmented Engineering (SDD)',
            description:
              'Integrating next-generation systems (Claude Code, Cursor, Google Antigravity) directly into the SDLC. Following a strict Spec-Driven Development (SDD) methodology: defining technical specifications first, then having AI write and verify code against them instead of improvising. Achieving up to 3x engineering velocity on routine and layout tasks.',
          },
          {
            name: 'RAG Architecture & Context Engineering',
            description:
              'Engineering custom Hybrid RAG (Retrieval-Augmented Generation) pipelines with lexical and vector scoring, active context boosting, and deterministic anti-hallucination guardrails. Leveraging Model Context Protocol (MCP) and strict workspace specs (AGENTS.md, DESIGN_SYSTEM.md, SECURITY.md) to keep AI systems grounded in verified data.',
          },
          {
            name: 'Multi-File Agentic Execution',
            description:
              'Running concurrent, sandboxed agents to execute complex feature updates across multiple files simultaneously. Maintaining a strong "human-in-the-loop" structure where the engineer defines system architecture, verifies criteria, and reviews agent outputs, while the agent handles rapid syntax execution.',
          },
          {
            name: 'Hybrid Verification & Safety',
            description:
              'Combining strict static analysis (npx tsc --noEmit), automated lints (npm run lint), and characterization tests to capture baseline behaviors and guarantee regression safety during upgrades. Ensuring that all generated code passes rigorous compiler audits before staging.',
          },
        ],
      },
      seo: {
        title: 'SEO & Performance',
        description: 'Search engine optimization and web performance enhancement',
        skillDetails: [
          {
            name: 'Technical SEO',
            description:
              'Site structure optimization, crawlability improvements, meta tag optimization, and technical audits for better search visibility.',
          },
          {
            name: 'Performance Optimization',
            description:
              'Core Web Vitals improvement, image optimization, lazy loading, caching strategies, and resource optimization for faster load times.',
          },
          {
            name: 'Analytics & Tracking',
            description:
              'Google Analytics setup, conversion tracking, user behavior analysis, and data-driven optimization strategies.',
          },
          {
            name: 'Schema Implementation',
            description:
              'Structured data markup, rich snippets optimization, and semantic HTML for enhanced search engine understanding.',
          },
        ],
      },
      layout: {
        title: 'Website Layout & Structure',
        description: 'Modern layout systems and responsive design architecture',
        skillDetails: [
          {
            name: 'CSS Grid & Flexbox',
            description:
              'Advanced layout techniques, complex grid systems, flexible layouts, and modern CSS layout methods for responsive design.',
          },
          {
            name: 'Responsive Design',
            description:
              'Mobile-first approach, breakpoint strategies, fluid typography, and adaptive layouts that work across all device sizes.',
          },
          {
            name: 'Layout Architecture',
            description:
              'Scalable CSS architecture, component-based styling, design system implementation, and maintainable code organization.',
          },
          {
            name: 'Accessibility',
            description:
              'WCAG compliance, semantic HTML, keyboard navigation, screen reader optimization, and inclusive design practices.',
          },
        ],
      },
      design: {
        title: 'Design Understanding',
        description: 'Visual design principles and user experience optimization',
        skillDetails: [
          {
            name: 'Visual Design Principles',
            description:
              'Understanding of balance, contrast, hierarchy, and composition to create visually appealing and effective user interfaces.',
          },
          {
            name: 'Typography & Color',
            description:
              'Font selection, pairing strategies, color theory application, accessibility considerations, and creating cohesive visual systems.',
          },
          {
            name: 'UI/UX Patterns',
            description:
              'Common interface patterns, user flow optimization, interaction design, and creating intuitive user experiences.',
          },
          {
            name: 'Design Systems',
            description:
              'Creating and maintaining design systems, component libraries, style guides, and ensuring design consistency across projects.',
          },
        ],
      },
    },
    workTools: {
      sectionLabel: 'Work Environment',
      sectionTitle: 'Work Organization Tools',
      items: [
        {
          name: 'AI IDEs & Copilots',
          description: 'Claude Code, Google Antigravity, Cursor, Devin, Windsurf',
        },
        {
          name: 'Figma, Pencil & Claude Design',
          description: 'UI/UX Design, wireframing & prototyping',
        },
        {
          name: 'Redmine & Jira',
          description: 'Agile task tracking & project management',
        },
        {
          name: 'Notion, Miro & NotebookLM',
          description: 'Collaboration, mind mapping & AI research',
        },
        {
          name: 'Slack, MS Teams & Workspace',
          description: 'Team communication & cloud workspace',
        },
        {
          name: 'GitHub & GitLab',
          description: 'Git workflows & CI/CD automation',
        },
        {
          name: 'Vercel & Netlify',
          description: 'Serverless cloud hosting platforms',
        },
        {
          name: 'Local WP, XAMPP & Docker',
          description: 'Local development & server environments',
        },
      ],
    },
    softSkills: {
      sectionLabel: 'Personal Attributes',
      sectionTitle: 'Soft Skills',
      items: [
        {
          name: 'Problem Solving',
          description: 'Analytical thinking and creative solutions for complex technical challenges',
        },
        {
          name: 'Communication',
          description: 'Clear technical communication with clients, teams, and stakeholders',
        },
        {
          name: 'Project Management',
          description: 'Agile methodologies, timeline management, and deliverable coordination',
        },
        {
          name: 'Adaptability',
          description: 'Quick learning of new technologies and adapting to changing requirements',
        },
        {
          name: 'Client Relations',
          description: 'Building trust, managing expectations, and delivering exceptional service',
        },
        {
          name: 'Team Collaboration',
          description: 'Cross-functional teamwork, mentoring, and knowledge sharing',
        },
      ],
    },
  },
  projects: {
    sectionTitle: 'Featured Projects',
    sectionDescription:
      'Engineering high-performance digital products by blending foundational development expertise with AI-augmented speed, from custom WordPress architectures to production-ready Next.js applications.',
    filterAll: 'All Projects',
    viewDetails: 'View Details',
    liveSite: 'Live',
    page: 'Page',
    of: 'of',
    prev: 'Previous',
    next: 'Next',
    backToProjects: 'Back to Featured Projects',
    zoom: 'Zoom',
    fullPageLayout: 'Full Page Layout',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    tabsLabel: 'Project details',
    close: 'Close',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    screenshot: 'Screenshot',
    scrollThumbsLeft: 'Scroll thumbnails left',
    scrollThumbsRight: 'Scroll thumbnails right',
    tabs: {
      stack: 'Technical Stack',
      features: 'Key Features',
      architecture: 'Architecture',
      caseStudy: 'Case Study',
    },
  },
  b2bServices: {
    badge: 'B2B Services & Partnering',
    title: {
      before: 'Digital Solutions &',
      highlight: 'White Label Partnering',
      after: 'in Spain',
    },
    subtitle: 'From web modernization to AI automation: delivering tangible business ROI for small businesses, local services, and digital agencies across Spain.',
    tabs: {
      pymes: 'For SMEs & Freelancers',
      agencies: 'For Digital Agencies (White Label)',
    },
    pymesContent: {
      title: 'High-Performance Web Solutions for Your Business',
      subtitle: 'Transforming your web presence (private clinics, B2B SaaS, e-commerce brands, legal & consulting firms) into a predictable source of qualified inquiries and booked appointments.',
      cards: [
        {
          title: 'Web Redesign & Modernization',
          subtitle: 'Higher Visitor-to-Client Conversion',
          body: 'I convert outdated legacy websites into sleek, mobile-first digital storefronts that build immediate consumer trust and turn casual visitors into active phone calls and appointment bookings.',
          benefitLabel: 'Key Business Benefit',
          benefit: 'Increased conversion rate and higher volume of real client inquiries.',
        },
        {
          title: 'Speed & Google Ads Optimization',
          subtitle: 'Sub-second Load Times (PageSpeed 95+)',
          body: 'I accelerate your website to load in under 1 second. This improves your Quality Score in Google Ads, reducing cost-per-click while preventing mobile visitors from bouncing to competitors.',
          benefitLabel: 'Key Business Benefit',
          benefit: 'Lower ad campaign costs & zero lost mobile leads due to slowness.',
        },
        {
          title: 'RAG AI Assistants & Automation',
          subtitle: '24/7 Context-Aware Assistants & Online Booking',
          body: 'I deploy custom RAG AI virtual assistants strictly grounded in your verified service catalog and pricing with source citations and deterministic fallback, alongside automated booking widgets (WhatsApp / Doctoralia) that handle client inquiries 24/7.',
          benefitLabel: 'Key Business Benefit',
          benefit: 'Automated 24/7 client booking and accurate RAG lead qualification.',
        },
        {
          title: 'Local SEO & AI Search Visibility',
          subtitle: 'Top Google Maps & AI Answer Engine Ranking',
          body: 'I embed structured JSON-LD data to rank your business at the top of Google Maps and AI search engines (ChatGPT, Claude, Google AI Overviews) for local queries in your city.',
          benefitLabel: 'Key Business Benefit',
          benefit: 'High local visibility when clients search for services in your area.',
        },
        {
          title: 'E-Commerce & Online Stores',
          subtitle: 'Seamless Checkout & Payment Gateways',
          body: 'I build ultra-fast online stores (Shopify / WordPress) with integrated payment processing, product catalogs, and automated order fulfillment to sell products or services continuously.',
          benefitLabel: 'Key Business Benefit',
          benefit: 'Automated digital sales and frictionless online customer checkout.',
        },
        {
          title: 'RGPD & LOPDGDD Legal Compliance',
          subtitle: '100% Spanish AEPD Data Privacy Protection',
          body: 'I adapt your website to full Spanish data privacy regulations (encrypted forms, cookie consent banners, legal notices), protecting your business from costly AEPD fines.',
          benefitLabel: 'Key Business Benefit',
          benefit: 'Total peace of mind and complete protection against data privacy penalties.',
        },
      ],
    },
    agenciesContent: {
      title: 'Senior White Label Technical Partner for Agencies',
      subtitle: 'Expand your agency capacity with senior-level engineering under your brand - zero fixed payroll overhead.',
      cards: [
        {
          title: 'White Label Custom Dev (NDA)',
          subtitle: '100% Confidentiality & Zero Client Contact',
          body: 'I execute full-cycle web projects under your agency corporate identity. Strict NDA compliance guarantee and zero direct contact with your end client.',
          benefitLabel: 'Agency Benefit',
          benefit: 'Deliver complex senior projects under your brand with complete privacy.',
        },
        {
          title: 'Code Modernization & Refactoring',
          subtitle: 'Clean React 19 & Custom WordPress Stack',
          body: 'I refactor bloated client websites into clean, modern architectures without slow page builders, delivering code that is fast, secure, and easy for your team to maintain.',
          benefitLabel: 'Agency Benefit',
          benefit: 'High-performing codebases that enhance your agency technical reputation.',
        },
        {
          title: 'RAG & AI Solutions for Agency Clients',
          subtitle: 'New High-Margin Service Offering',
          body: 'Add custom RAG AI assistants to your agency service catalog. I build knowledge-grounded AI chatbots and lead automation tools trained on your clients\' business data, boosting your average contract value.',
          benefitLabel: 'Agency Benefit',
          benefit: 'Expand your revenue catalog with lucrative cutting-edge RAG AI services.',
        },
        {
          title: 'Technical Audits & Core Web Vitals',
          subtitle: 'Lighthouse 90+ Optimization',
          body: 'I resolve deep technical SEO, page speed, and accessibility bottlenecks across your agency client portfolio, ensuring top performance benchmarks.',
          benefitLabel: 'Agency Benefit',
          benefit: 'Fix legacy client performance issues effortlessly without in-house stress.',
        },
        {
          title: 'Flexible Collaboration & Fast Estimates',
          subtitle: 'Protecting Agency Profit Margins',
          body: 'Complete flexibility in work arrangements - hourly packages, fixed-price project quotes, or continuous sprint execution - with turnaround estimates delivered in 24-48 hours.',
          benefitLabel: 'Agency Benefit',
          benefit: 'Predictable costs and flexible models tailored to protect your agency margins.',
        },
      ],
    },
    pricingTransparency: {
      badge: 'Scope & Estimation Framework',
      title: 'How Project Scope & Pricing Work',
      subtitle: 'Every engineering engagement is scoped transparently around measurable deliverables, technical complexity, and timeline - with zero hidden retainers or vague agency markups.',
      modelsTitle: '3 Collaboration Formats',
      models: [
        'Fixed-Scope Milestones - clear written specification, staged delivery milestones, and a locked budget agreed before kickoff.',
        'Dedicated Engineering Sprints - weekly or bi-weekly React 19 / Next.js 16 / WordPress execution cycles for evolving product roadmaps.',
        'White-Label Agency Partner (NDA) - confidential senior capacity for digital studios and consultancies with predictable partner rates.',
      ],
      factorsTitle: 'What Determines the Estimate',
      factors: [
        'Architecture & Integrations - static/SSR Next.js 16 vs custom WooCommerce/Shopify checkout, CRM, ERP, or payment workflows.',
        'Multilingual, SEO & Compliance Scope - number of locales, programmatic SEO/GEO schemas, WCAG 2.2 AA accessibility, and GDPR/AI Act guardrails.',
        'Data Migration & Custom AI - legacy content migration volume, custom Hybrid RAG knowledge indexing, and automated testing requirements.',
      ],
      promise: 'Share your URL or brief via WhatsApp, Email, or the AI Project Estimator - you receive a structured written breakdown of deliverables and timeline within 24-48 hours.',
      ctaEstimator: 'Launch Interactive AI Scope Estimator',
    },
  },
  contact: {
    badge: 'Get In Touch',
    title: {
      before: "Let's build something",
      highlight: 'extraordinary',
    },
    description:
      `Ready to bring your project to life? Choose a direct 1-click channel below or ask my Hybrid RAG AI assistant trained on all ${SITE_STATS.projectsCount} portfolio projects and ${SITE_STATS.blogPostsCount} engineering articles.`,
    directChannels: 'Direct Channels',
    followCredentials: 'Follow Credentials',
    reveal: {
      email: 'Send email (1-click)',
      phone: 'Chat on WhatsApp (1-click)',
      telegram: 'Message on Telegram (1-click)',
      revealLabel: 'Open direct channel',
      noscript: 'JavaScript is required to display direct contact links. You can reach out directly via LinkedIn: linkedin.com/in/artur-iusupov/',
    },
    contactTags: {
      email: 'For official requests & projects',
      phone: 'Best for quick chats',
      telegram: 'Fast async messaging',
    },
    emailLabel: 'Email',
    locationLabel: 'Location',
    locationValue: 'Sevilla, Spain',
    locationTag: 'Remote / Relocate-ready',
    quickWhatsApp: 'Chat on WhatsApp',
    faqSource: 'Direct FAQ',
    chatbot: {
      title: 'RAG AI Assistant Console',
      placeholder: 'Type a question...',
      clearButton: 'Clear',
      sendButton: 'Send',
      welcomeMessage: `Automated AI Assistant (EU AI Act Art. 50): Hi! I am Artur's automated Hybrid RAG AI assistant - you are interacting with an artificial intelligence system, not a human. I have indexed all ${SITE_STATS.projectsCount} portfolio case studies and ${SITE_STATS.blogPostsCount} engineering articles. Ask me about architectures, tech stacks, or project scoping!`,
      aiDisclosureShort: 'EU AI Act Art. 50 Notice: You are interacting with an automated Hybrid RAG AI assistant, not a human.',
      aiDisclosure: 'Transparency Notice (EU AI Act Art. 50): Responses in this console are generated automatically by an artificial intelligence system grounded in portfolio documentation and do not constitute binding legal or commercial offers.',
      aiPrivacyLink: 'AI & Privacy Policy',
      assistantName: "Artur's RAG AI Assistant",
      liveConsole: `Hybrid RAG · ${SITE_STATS.projectsCount} Case Studies Indexed`,
      faqHeader: 'Frequently Asked Questions',
      online: `ONLINE · Hybrid RAG · ${SITE_STATS.projectsCount} Projects DB`,
      closeChat: 'Close chat',
      activeContext: 'Active RAG Context',
      clearContext: 'Clear project context',
      resetContext: 'Reset',
      quickQueriesHeader: 'Quick RAG Queries',
      quickQueryStack: 'What tech stack was used?',
      quickQueryFeatures: 'What were the main features?',
      quickQueryArchitecture: 'Tell me about the architecture.',
      defaultSource: `Hybrid RAG · ${SITE_STATS.projectsCount}-Project Knowledge Base`,
      copyMessage: 'Copy response',
      stopGenerating: 'Stop generating',
      maximizeWindow: 'Maximize window',
      restoreWindow: 'Restore window',
      openFullModal: 'Open in full modal',
      showGeneralFaqs: 'Show general portfolio FAQs (10)',
      hideGeneralFaqs: 'Hide general portfolio FAQs',
      a11y: {
        inputLabel: 'Type your question about projects or skills',
        typing: 'Assistant is typing a response...',
        assistantLabel: 'Assistant',
        userLabel: 'You',
        logLabel: 'Chat conversation history',
        cleared: 'Chat history cleared',
      },
    },
  },
  footer: {
    tagline: 'Engineering high-performance web products with AI-augmented velocity.',
    legalNotice: 'Engineered in compliance with EU GDPR, Spanish LOPDGDD, EAA (Ley 11/2023 / EN 301 549) accessibility, and EU AI Act (Reg. 2026/1744 Art. 50) transparency standards.',
    copyright: 'All rights reserved.',
    madeWith: 'Built with',
    techUsing: 'Next.js 16, React 19, TypeScript, Tailwind CSS & Hybrid RAG AI Assistant',
    cookieSettings: 'Cookie Settings',
    legalNoticeLink: 'Legal Notice',
    privacyPolicy: 'Privacy Policy',
    cookiePolicy: 'Cookie Policy',
  },
  consent: {
    bannerTitle: 'Privacy & Cookie Consent',
    bannerText: 'This portfolio uses privacy-friendly Google Analytics 4 cookies solely to understand aggregate visitor traffic and performance. No marketing, profiling, or cross-site tracking cookies are used. Scripts remain completely blocked until your explicit consent.',
    acceptAll: 'Accept All',
    decline: 'Decline',
    cookiePolicy: 'Cookie Policy',
    cookieSettings: 'Cookie Settings',
    bannerAriaLabel: 'Cookie consent dialog',
    settingsTitle: 'Cookie & Privacy Preferences',
    settingsDesc: 'Manage your consent preferences for cookies and telemetry. Essential storage is required for site functionality and cannot be disabled.',
    essentialCookies: 'Strictly Necessary',
    essentialCookiesDesc: 'Essential technical cookies and local storage tokens required for core site security, theme preferences, and consent persistence.',
    alwaysActive: 'Always active',
    analyticsCookies: 'Performance & Analytics',
    analyticsCookiesDesc: 'Anonymous Google Analytics 4 telemetry to measure aggregate traffic and site speed. Off by default until you opt in.',
    savePreferences: 'Save preferences',
    closeSettings: 'Close cookie settings',
    policyModal: {
      title: 'Cookie Policy & Privacy Details',
      subtitle: 'Transparency regarding technical storage and telemetry under EU GDPR / LSSI-CE',
      purposeHeader: 'Purpose and Legal Basis',
      purposeText: 'We only process anonymous telemetry data with your prior opt-in consent (Article 6(1)(a) GDPR and Article 22.2 LSSI-CE). You may revoke or modify your consent at any time without any degradation to website features.',
      tableHeaders: {
        cookie: 'Cookie Identifier',
        provider: 'Provider',
        purpose: 'Specific Purpose',
        expiry: 'Storage Duration',
        type: 'Classification',
      },
      gaRow: {
        cookie: '_ga, _ga_*',
        provider: 'Google LLC (Google Analytics 4)',
        purpose: 'Calculates aggregate visitor, session, and campaign telemetry for website optimization.',
        expiry: 'Up to 24 months (or until consent revocation)',
        type: 'Analytics (First-party context)',
      },
      rightsHeader: 'Your Rights & Revocation',
      rightsText: 'You have the right to withdraw your consent at any time by clicking the "Cookie Settings" link located in the website footer. Revoking consent instantly purges analytical cookies and halts telemetry collection.',
      closeButton: 'Close',
    },
  },
}
