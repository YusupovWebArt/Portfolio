// Translation type definition - strict interface guaranteeing all languages are always in sync
export interface Translation {
  app: {
    loadingDetails: string
    skipToContent: string
  }
  header: {
    nav: {
      home: string
      about: string
      aiWorkflow: string
      projects: string
      skills: string
      whyMe: string
      services: string
      blog: string
      contact: string
    }
    langToggle: string
    themeToggle: {
      toLight: string
      toDark: string
    }
  }
  hero: {
    elevatorPitch: string
    ctaPrimary: string
    ctaSecondary: string
  }
  about: {
    sectionTitle: string
    availableForProjects: string
    myJourney: string
    presentLabel: string
    nowLabel: string
    bio: {
      p1: string
      p2: string
      p3: string
    }
    stats: {
      projects: string
      experience: string
    }
    highlights: {
      wpTitle: string
      wpPoints: [string, string, string]
      appTitle: string
      appPoints: [string, string, string]
      seoTitle: string
      seoPoints: [string, string, string]
      aiTitle: string
      aiPoints: [string, string, string]
    }
    photoCaption: {
      role: string
      location: string
      experience: string
    }
    educationTitle: string
    education: {
      item0: {
        title: string
        institution: string
        badge: string
        description: {
          soloRnd: { label: string; text: string }
          wp: { label: string; text: string }
          react: { label: string; text: string }
          ai: { label: string; text: string }
          seoGeo: { label: string; text: string }
          emerging: { label: string; text: string }
        }
      }
      item1: {
        title: string
        institution: string
        badge: string
        description: {
          intro: string
        }
      }
      item2: {
        title: string
        institution: string
        badge: string
        description: {
          spec: { label: string; text: string }
          infra: { label: string; text: string }
        }
      }
    }
    workTitle: string
    work: {
      itemSolo: {
        title: string
        company: string
        desc: {
          solopreneur: { label: string; text: string }
          fullstackAiLab: { label: string; text: string }
          unitrition: { label: string; text: string }
          laboralcv: { label: string; text: string }
          portfolioPlatform: { label: string; text: string }
        }
      }
      item0: {
        title: string
        desc: {
          wpWix: { label: string; text: string }
          lifecycle: { label: string; text: string }
          uiux: { label: string; text: string }
          perf: { label: string; text: string }
          agile: { label: string; text: string }
        }
      }
      item1: {
        title: string
        desc: {
          bespoke: { label: string; text: string }
          fullCycle: { label: string; text: string }
          modernization: { label: string; text: string }
        }
      }
      item2: {
        title: string
        company: string
        desc: {
          delivered: { label: string; text: string }
          ecommerce: { label: string; text: string }
        }
      }
    }
  }
  aiWorkflow: {
    sectionTitle: string
    description: {
      before: string
      methodology: string
      middle: string
      toolClaude: string
      between: string
      toolAntigravity: string
      after: string
    }
    tabs: {
      nextStep: string
      prevStep: string
      step: string
      of: string
      choosePhase: string
      swipe: string
      stepBreakdown: string
      techTools: string
    }
    visualizer: {
      pipelineLabel: string
      simulatePipeline: string
      stopSimulation: string
      gatePassed: string
      activeStage: string
      queuedStage: string
      liveArtifactTab: string
      stopGatesTab: string
      copySnippet: string
      copied: string
      askAiCta: string
      inspectorTitle: string
      passBadge: string
    }
    categories: Array<{
      title: string
      description: string
      steps: Array<{
        title: string
        details: Array<{
          name: string
          description: string
        }>
      }>
    }>
  }
  skills: {
    sectionTitle: string
    sectionDescription: string
    chooseSpecialization: string
    swipe: string
    keySkillsLabel: string
    technologiesLabel: string
    showMore: string
    showLess: string
    categories: {
      wp: {
        title: string
        description: string
        skillDetails: [
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
        ]
      }
      app: {
        title: string
        description: string
        skillDetails: [
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
        ]
      }
      ai: {
        title: string
        description: string
        skillDetails: [
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
        ]
      }
      seo: {
        title: string
        description: string
        skillDetails: [
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
        ]
      }
      layout: {
        title: string
        description: string
        skillDetails: [
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
        ]
      }
      design: {
        title: string
        description: string
        skillDetails: [
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
          { name: string; description: string },
        ]
      }
    }
    workTools: {
      sectionLabel: string
      sectionTitle: string
      items: [
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
      ]
    }
    softSkills: {
      sectionLabel: string
      sectionTitle: string
      items: [
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
        { name: string; description: string },
      ]
    }
  }
  projects: {
    sectionTitle: string
    sectionDescription: string
    filterAll: string
    viewDetails: string
    liveSite: string
    page: string
    of: string
    prev: string
    next: string
    backToProjects: string
    zoom: string
    fullPageLayout: string
    breadcrumb: string
    home: string
    tabsLabel: string
    close: string
    previousImage: string
    nextImage: string
    screenshot: string
    scrollThumbsLeft: string
    scrollThumbsRight: string
    tabs: {
      stack: string
      features: string
      architecture: string
      caseStudy: string
    }
  }
  b2bServices: {
    badge: string
    title: {
      before: string
      highlight: string
      after: string
    }
    subtitle: string
    tabs: {
      pymes: string
      agencies: string
    }
    pymesContent: {
      title: string
      subtitle: string
      cards: Array<{
        title: string
        subtitle: string
        body: string
        benefitLabel: string
        benefit: string
      }>
    }
    agenciesContent: {
      title: string
      subtitle: string
      cards: Array<{
        title: string
        subtitle: string
        body: string
        benefitLabel: string
        benefit: string
      }>
    }
    pricingTransparency: {
      badge: string
      title: string
      subtitle: string
      modelsTitle: string
      models: string[]
      factorsTitle: string
      factors: string[]
      promise: string
      ctaEstimator: string
    }
  }
  contact: {
    badge: string
    title: {
      before: string
      highlight: string
    }
    description: string
    directChannels: string
    followCredentials: string
    reveal: {
      email: string
      phone: string
      telegram: string
      revealLabel: string
      noscript: string
    }
    contactTags: {
      email: string
      phone: string
      telegram: string
    }
    emailLabel: string
    locationLabel: string
    locationValue: string
    locationTag: string
    quickWhatsApp: string
    faqSource: string
    chatbot: {
      title: string
      placeholder: string
      clearButton: string
      sendButton: string
      welcomeMessage: string
      aiDisclosureShort: string
      aiDisclosure: string
      aiPrivacyLink: string
      assistantName: string
      liveConsole: string
      faqHeader: string
      online: string
      closeChat: string
      activeContext: string
      clearContext: string
      resetContext: string
      quickQueriesHeader: string
      quickQueryStack: string
      quickQueryFeatures: string
      quickQueryArchitecture: string
      defaultSource: string
      copyMessage: string
      stopGenerating: string
      maximizeWindow: string
      restoreWindow: string
      openFullModal: string
      showGeneralFaqs: string
      hideGeneralFaqs: string
      a11y: {
        inputLabel: string
        typing: string
        assistantLabel: string
        userLabel: string
        logLabel: string
        cleared: string
      }
    }
  }
  footer: {
    tagline: string
    legalNotice: string
    copyright: string
    madeWith: string
    techUsing: string
    cookieSettings: string
    legalNoticeLink: string
    privacyPolicy: string
    cookiePolicy: string
  }
  consent: {
    bannerTitle: string
    bannerText: string
    acceptAll: string
    decline: string
    cookiePolicy: string
    cookieSettings: string
    bannerAriaLabel: string
    settingsTitle: string
    settingsDesc: string
    essentialCookies: string
    essentialCookiesDesc: string
    alwaysActive: string
    analyticsCookies: string
    analyticsCookiesDesc: string
    savePreferences: string
    closeSettings: string
    policyModal: {
      title: string
      subtitle: string
      purposeHeader: string
      purposeText: string
      tableHeaders: {
        cookie: string
        provider: string
        purpose: string
        expiry: string
        type: string
      }
      gaRow: {
        cookie: string
        provider: string
        purpose: string
        expiry: string
        type: string
      }
      rightsHeader: string
      rightsText: string
      closeButton: string
    }
  }
}
