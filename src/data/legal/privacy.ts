import type { LegalPageData } from './types'
import { LEGAL_CONFIG } from './legalConfig'

export const privacyData: Record<'en' | 'ua' | 'es' | 'de', LegalPageData> = {
  en: {
    badge: 'RGPD / EU Data Protection Regulation',
    title: 'Privacy Policy',
    subtitle: 'Transparent notice regarding personal data processing, analytics telemetry, and RAG AI Assistant usage.',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedDate: LEGAL_CONFIG.lastUpdatedDate,
    sections: [
      {
        id: 'controller',
        title: '1. Data Controller Identification',
        paragraphs: [
          `The controller responsible for processing personal data collected through this website (https://www.yusupovartur.com) is Artur Yusupov, acting as an independent software engineer and technology consultant residing in ${LEGAL_CONFIG.location}.`,
          'Direct contact for privacy inquiries and the exercise of data protection rights can be performed via the verified contact channels provided on the website.',
        ],
      },
      {
        id: 'purposes',
        title: '2. Purposes of Data Processing & Legal Basis',
        paragraphs: [
          'Personal data is collected and processed under the provisions of Regulation (EU) 2016/679 (General Data Protection Regulation - GDPR) and Spanish Organic Law 3/2018 (LOPDGDD) for the following specific purposes:',
        ],
        bulletPoints: [
          'Professional Inquiries: Responding to direct inquiries, engineering project proposals, and professional correspondence initiated by the user (Legal basis: GDPR Art. 6(1)(b) - pre-contractual measures).',
          'Analytical Measurement: Aggregated, anonymized website traffic telemetry via Google Analytics 4, exclusively activated upon voluntary user consent (Legal basis: GDPR Art. 6(1)(a) and Spanish LSSI-CE Art. 22.2).',
          'Security & Anti-Abuse: Monitoring technical infrastructure, edge firewall rate-limiting, and preventing malicious automated attacks (Legal basis: GDPR Art. 6(1)(f) - legitimate interest in maintaining cybersecurity).',
        ],
      },
      {
        id: 'ai-assistant',
        title: '3. Autonomous RAG AI Assistant Processing Rules',
        paragraphs: [
          'This platform features an interactive in-browser and server-assisted Hybrid RAG (Retrieval-Augmented Generation) AI Assistant designed to answer technical questions regarding Artur Yusupov\'s engineering portfolio, stack architectures, and case studies.',
          'Crucial privacy and security standards governing the AI Assistant console:',
        ],
        bulletPoints: [
          'EU AI Act Art. 50(1) Transparency (as amended by Regulation (EU) 2026/1744, effective August 2, 2026): Users are explicitly notified prior to and during conversation that they are interacting with an automated AI system (not a human), and that generated answers are informational and non-binding.',
          'Ephemeral Processing & Pseudonymized Rate Limiting: User questions and synthesized AI answers are processed ephemerally in volatile memory (deterministic local synthesis by default; external LLM only if explicitly enabled) with HMAC-SHA256 pseudonymized IP rate limiting. No permanent database logging, conversational profiling, or model training on user submissions is performed.',
          'Local-First Context: Session message history is retained strictly within the visitor\'s browser sessionStorage and is immediately wiped when clicking Clear Chat or closing the browsing session.',
          'Strict Prohibition of Sensitive Data: Visitors are expressly prohibited from submitting proprietary business trade secrets, third-party confidential credentials, health or medical data, or special categories of personal data (GDPR Art. 9) into the chat console.',
        ],
      },
      {
        id: 'recipients',
        title: '4. Data Recipients & International Transfers',
        paragraphs: [
          'Personal data is never sold, rented, or transferred to third parties for commercial or advertising purposes.',
          'Technical telemetry data collected through Google Analytics 4 is processed under the EU-US Data Privacy Framework with IP anonymization enabled. Hosting, serverless API execution, and static asset distribution are delivered via Cloudflare Workers and the Cloudflare Edge Network with strict Content Security Policies (CSP).',
        ],
      },
      {
        id: 'retention',
        title: '5. Data Retention Periods',
        paragraphs: [
          'Contact inquiry details are retained only for the duration necessary to address the professional request and conclude relevant contractual discussions.',
          'Aggregated analytics telemetry cookies are retained for a maximum duration of 14-24 months or until consent is explicitly revoked by the user.',
        ],
      },
      {
        id: 'rights',
        title: '6. User Rights (ARSOPOL) & Supervisory Authority',
        paragraphs: [
          'Users hold the following rights under GDPR and LOPDGDD regarding their personal data: Right of Access, Rectification, Erasure (Right to be Forgotten), Restriction of Processing, Data Portability, and Objection.',
          'To exercise these rights, users may send a written request through the website\'s direct contact channels. If you consider that your data protection rights have been infringed, you also have the right to lodge a complaint with the Spanish Data Protection Agency (Agencia Española de Protección de Datos - AEPD) at www.aepd.es.',
        ],
      },
    ],
  },
  es: {
    badge: 'RGPD / Ley Orgánica de Protección de Datos (LOPDGDD)',
    title: 'Política de Privacidad',
    subtitle: 'Información transparente sobre el tratamiento de datos personales, telemetría analítica y uso del Asistente RAG IA.',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedDate: LEGAL_CONFIG.lastUpdatedDate,
    sections: [
      {
        id: 'controller',
        title: '1. Identificación del Responsable del Tratamiento',
        paragraphs: [
          `El responsable del tratamiento de los datos personales recogidos a través de este sitio web (https://www.yusupovartur.com) es Artur Yusupov, actuando como profesional independiente de ingeniería web y consultoría tecnológica residente en ${LEGAL_CONFIG.location}.`,
          'La comunicación para consultas de privacidad y ejercicio de derechos de protección de datos se realiza a través de los canales de contacto verificados disponibles en el sitio web.',
        ],
      },
      {
        id: 'purposes',
        title: '2. Finalidades del Tratamiento y Base Jurídica',
        paragraphs: [
          'Los datos personales se recogen y tratan conforme al Reglamento (UE) 2016/679 (Reglamento General de Protección de Datos - RGPD) y la Ley Orgánica 3/2018 (LOPDGDD) para las siguientes finalidades legítimas:',
        ],
        bulletPoints: [
          'Atención de Consultas Profesionales: Gestión de solicitudes de contacto, presupuestos de ingeniería web y correspondencia profesional iniciada por el usuario (Base jurídica: art. 6.1.b RGPD - aplicación de medidas precontractuales).',
          'Medición Analítica y Rendimiento: Telemetría agregada y anónima sobre el tráfico del sitio mediante Google Analytics 4, activada únicamente tras el consentimiento previo y explícito del usuario (Base jurídica: art. 6.1.a RGPD y art. 22.2 LSSI-CE).',
          'Seguridad y Prevención de Abusos: Monitorización de la infraestructura técnica, limitación de tasa contra ataques de denegación de servicio y protección de los sistemas (Base jurídica: art. 6.1.f RGPD - interés legítimo en la ciberseguridad).',
        ],
      },
      {
        id: 'ai-assistant',
        title: '3. Normativa de Tratamiento en el Asistente RAG IA',
        paragraphs: [
          'Este sitio web integra una consola interactiva de Asistente de IA con arquitectura Hybrid RAG (Retrieval-Augmented Generation) diseñada para responder preguntas técnicas sobre los proyectos, arquitecturas y casos de estudio del portfolio.',
          'Garantías estrictas de privacidad y seguridad aplicadas a la consola de IA:',
        ],
        bulletPoints: [
          'Transparencia Art. 50.1 Reglamento Europeo de IA (actualizado por el Reglamento (UE) 2026/1744, aplicable desde el 2 de agosto de 2026): Se informa de forma visible desde el primer mensaje de que el usuario interactúa con un sistema automatizado de IA (no una persona) y que las respuestas tienen carácter meramente informativo y no vinculante.',
          'Tratamiento Efímero y Limitación de Tasa Seudonimizada: Las consultas y respuestas se procesan de forma estrictamente efímera en memoria (síntesis local determinista por defecto; LLM externo solo si se habilita) con limitación de tasa mediante hash HMAC-SHA256 de IP. No existe registro en bases de datos persistentes ni entrenamiento con entradas del usuario.',
          'Almacenamiento Local de Sesión: El historial temporal de mensajes se mantiene únicamente en el almacenamiento local del navegador del visitante (sessionStorage) y se elimina de inmediato al pulsar "Limpiar chat" o cerrar la ventana de navegación.',
          'Prohibición de Datos Confidenciales o Médicos: Queda expresamente prohibido introducir secretos comerciales, claves de acceso confidenciales de terceros, datos de salud o categorías especiales de datos personales (art. 9 RGPD) en la consola de chat.',
        ],
      },
      {
        id: 'recipients',
        title: '4. Destinatarios y Transferencias Internacionales',
        paragraphs: [
          'Los datos personales de los usuarios no se venden, alquilan ni ceden a terceros para fines comerciales o publicitarios.',
          'Los datos de telemetría analítica de Google Analytics 4 se gestionan bajo el marco de privacidad UE-EE.UU. (Data Privacy Framework) con anonimización de direcciones IP. El alojamiento, la ejecución de API en el borde y la distribución de recursos estáticos se realizan mediante Cloudflare Workers y la red perimetral de Cloudflare con estrictas cabeceras de seguridad (CSP).',
        ],
      },
      {
        id: 'retention',
        title: '5. Plazos de Conservación de los Datos',
        paragraphs: [
          'Los datos facilitados en consultas de contacto se conservan durante el tiempo estrictamente necesario para atender la solicitud profesional y gestionar la relación precontractual o contractual.',
          'Las métricas analíticas de cookies se conservan durante un plazo máximo de 14-24 meses o hasta la revocación del consentimiento por parte del usuario.',
        ],
      },
      {
        id: 'rights',
        title: '6. Derechos del Usuario (ARSOPOL) y Reclamaciones ante la AEPD',
        paragraphs: [
          'El usuario puede ejercer en cualquier momento sus derechos de Acceso, Rectificación, Supresión (derecho al olvido), Limitación del tratamiento, Portabilidad y Oposición reconocidos por el RGPD y la LOPDGDD.',
          'Para ejercer estos derechos, puede remitir una comunicación a través de los canales directos del sitio web. Asimismo, tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD) a través de su sede electrónica en www.aepd.es si considera vulnerados sus derechos.',
        ],
      },
    ],
  },
  ua: {
    badge: 'RGPD / Регламент захисту даних ЄС',
    title: 'Політика конфіденційності',
    subtitle: 'Прозора інформація про обробку персональних даних, аналітичну телеметрію та використання RAG AI-асистента.',
    lastUpdatedLabel: 'Останнє оновлення',
    lastUpdatedDate: LEGAL_CONFIG.lastUpdatedDate,
    sections: [
      {
        id: 'controller',
        title: '1. Ідентифікація володільця даних',
        paragraphs: [
          `Володільцем персональних даних, зібраних через цей веб-сайт (https://www.yusupovartur.com), є Артур Юсупов, який діє як незалежний веб-інженер та технологічний консультант, що проживає в ${LEGAL_CONFIG.location}.`,
          'Зв\'язок щодо питань конфіденційності та реалізації прав захисту даних здійснюється через верифіковані канали зв\'язку на сайті.',
        ],
      },
      {
        id: 'purposes',
        title: '2. Цілі обробки даних та правові підстави',
        paragraphs: [
          'Персональні дані обробляються відповідно до Регламенту (ЄС) 2016/679 (GDPR) та законодавства Королівства Іспанія (LOPDGDD) для таких конкретних цілей:',
        ],
        bulletPoints: [
          'Професійні запити: Обробка звернень щодо інженерних проєктів, співпраці та ділового листування (Правова підстава: ст. 6(1)(b) GDPR - переддоговірні заходи).',
          'Аналітика та продуктивність: Збір агрегованої знеособленої статистики через Google Analytics 4, що активується виключно після добровільної згоди відвідувача (Правова підстава: ст. 6(1)(a) GDPR та ст. 22.2 LSSI-CE).',
          'Безпека інфраструктури: Моніторинг технічного стану, запобігання спаму та DDoS-атакам (Правова підстава: ст. 6(1)(f) GDPR - законний інтерес у кібербезпеці).',
        ],
      },
      {
        id: 'ai-assistant',
        title: '3. Правила обробки запитів у RAG AI-асистенті',
        paragraphs: [
          'На платформі інтегровано автономну консоль Hybrid RAG (Retrieval-Augmented Generation) AI-асистента для надання технічних відповідей щодо портфоліо та архітектурних рішень.',
          'Ключові стандарти приватності консолі:',
        ],
        bulletPoints: [
          'Прозорість за ст. 50(1) EU AI Act (у редакції Регламенту (ЄС) 2026/1744, чинній з 2 серпня 2026 року): Відвідувач прямо повідомляється з першого повідомлення, що спілкується з автоматизованою ШІ-системою (а не з людиною), а відповіді мають інформаційний і необов\'язковий характер.',
          'Ефемерна обробка та псевдонімізований Rate Limiting: Запити користувача та відповіді обробляються виключно в оперативній пам\'яті (детермінований локальний синтез за замовчуванням; зовнішній LLM лише за окремого увімкнення) із захистом від зловживань через HMAC-SHA256 хеш IP. Жодні діалоги не записуються до баз даних.',
          'Локальна історія: Тимчасова історія повідомлень зберігається виключно у браузері відвідувача (sessionStorage) і повністю очищається при натисканні "Очистити чат" або закритті вкладки.',
          'Заборона конфіденційних даних: Відвідувачам суворо заборонено вводити комерційні таємниці, конфіденційні паролі третіх осіб або медичні дані спеціальних категорій (ст. 9 GDPR).',
        ],
      },
      {
        id: 'recipients',
        title: '4. Одержувачі даних та міжнародні передачі',
        paragraphs: [
          'Персональні дані за жодних обставин не продаються і не передаються третім особам у маркетингових цілях.',
          'Збір аналітики Google Analytics 4 регулюється рамкою конфіденційності EU-US Data Privacy Framework з увімкненою анонімізацією IP-адрес. Хостинг, серверлес-обробка API та роздача статичних ресурсів здійснюються через інфраструктуру Cloudflare Workers та мережу Cloudflare Edge із суворою політикою Content Security Policy (CSP).',
        ],
      },
      {
        id: 'retention',
        title: '5. Терміни зберігання даних',
        paragraphs: [
          'Дані прямих звернень зберігаються лише протягом періоду, необхідного для надання відповіді на запит та реалізації взаємодії.',
          'Аналітичні cookie-файли зберігаються не більше 14-24 місяців або до моменту відкликання згоди користувачем.',
        ],
      },
      {
        id: 'rights',
        title: '6. Права користувачів (ARSOPOL) та скарги до AEPD',
        paragraphs: [
          'Користувачі мають право на доступ до своїх даних, виправлення, видалення ("право бути забутим"), обмеження обробки та перенесення даних відповідно до норм GDPR.',
          'Для реалізації прав можна надіслати запит через прямі канали зв\'язку сайту, а також звернутися зі скаргою до Іспанського агентства захисту даних (AEPD, www.aepd.es).',
        ],
      },
    ],
  },
  de: {
    badge: 'DSGVO (GDPR) / EU-Datenschutz-Grundverordnung',
    title: 'Datenschutzerklärung',
    subtitle: 'Transparente Hinweise zur Verarbeitung personenbezogener Daten, zur Analyse-Telemetrie und zur Nutzung des RAG-KI-Assistenten.',
    lastUpdatedLabel: 'Zuletzt aktualisiert',
    lastUpdatedDate: LEGAL_CONFIG.lastUpdatedDate,
    sections: [
      {
        id: 'controller',
        title: '1. Verantwortlicher für die Datenverarbeitung',
        paragraphs: [
          `Verantwortlicher im Sinne der Datenschutz-Grundverordnung für über diese Website (https://www.yusupovartur.com) erhobene personenbezogene Daten ist Artur Yusupov, tätig als unabhängiger Software-Ingenieur und Technologieberater mit Sitz in ${LEGAL_CONFIG.location}.`,
          'Direkte Anfragen zum Datenschutz sowie zur Wahrnehmung Ihrer Betroffenenrechte können über die verifizierten Kontaktkanäle auf dieser Website gestellt werden.',
        ],
      },
      {
        id: 'purposes',
        title: '2. Zwecke der Verarbeitung & Rechtsgrundlagen',
        paragraphs: [
          'Personenbezogene Daten werden gemäß der Verordnung (EU) 2016/679 (DSGVO / GDPR) und dem spanischen Organgesetz 3/2018 (LOPDGDD) für folgende klar definierte Zwecke verarbeitet:',
        ],
        bulletPoints: [
          'Geschäftliche Anfragen: Bearbeitung direkter Projektanfragen, technischer Kostenvoranschläge und geschäftlicher Korrespondenz (Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO - vorvertragliche Maßnahmen).',
          'Reichweitenanalyse & Performance: Aggregierte, anonymisierte Nutzungsstatistiken über Google Analytics 4, die ausschließlich nach vorheriger ausdrücklicher Einwilligung aktiviert werden (Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO und Art. 22.2 LSSI-CE).',
          'Sicherheit & Missbrauchsprävention: Überwachung der technischen Infrastruktur, Edge-Firewall-Rate-Limiting und Abwehr automatisierter Angriffe (Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO - berechtigtes Interesse an der IT-Sicherheit).',
        ],
      },
      {
        id: 'ai-assistant',
        title: '3. Verarbeitungsregeln im autonomen RAG-KI-Assistenten',
        paragraphs: [
          'Diese Plattform integriert eine interaktive Hybrid-RAG-KI-Konsole (Retrieval-Augmented Generation), die technische Fragen zu Artur Yusupovs Portfolio, Softwarearchitekturen und Fallstudien beantwortet.',
          'Strenge Datenschutz- und Sicherheitsstandards für die KI-Konsole:',
        ],
        bulletPoints: [
          'KI-Transparenz gemäß Art. 50 Abs. 1 EU AI Act (Verordnung (EU) 2026/1744, anwendbar seit dem 2. August 2026): Nutzer werden von Beginn an klar darüber informiert, dass sie mit einem automatisierten KI-System (keinem Menschen) interagieren und die Antworten rein informativ sowie unverbindlich sind.',
          'Flüchtige Echtzeitverarbeitung & Pseudonymisiertes Rate-Limiting: Nutzereingaben und KI-Antworten werden ausschließlich flüchtig im Arbeitsspeicher verarbeitet (standardmäßig deterministische lokale Synthese; externes LLM nur falls explizit aktiviert), geschützt durch HMAC-SHA256-IP-Hashing ohne dauerhafte Datenbankprotokollierung oder Modelltraining.',
          'Lokaler Sitzungsverlauf: Der temporäre Chatverlauf wird ausschließlich im sessionStorage Ihres Browsers vorgehalten und beim Klicken auf "Chat leeren" oder beim Schließen des Tabs sofort gelöscht.',
          'Verbot sensibler Daten: Besuchern ist es ausdrücklich untersagt, Geschäftsgeheimnisse, vertrauliche Zugangsdaten Dritter, Gesundheitsdaten oder besondere Kategorien personenbezogener Daten (Art. 9 DSGVO) in die Chat-Konsole einzugeben.',
        ],
      },
      {
        id: 'recipients',
        title: '4. Empfänger & internationale Datentransfers',
        paragraphs: [
          'Personenbezogene Daten werden niemals zu kommerziellen oder Werbezwecken verkauft, vermietet oder an unbefugte Dritte weitergegeben.',
          'Statistische Telemetriedaten über Google Analytics 4 werden unter dem EU-US Data Privacy Framework mit aktivierter IP-Anonymisierung verarbeitet. Hosting, Serverless-API-Ausführung und Auslieferung statischer Assets erfolgen über Cloudflare Workers und das Cloudflare Edge Network mit strengen Content Security Policies (CSP).',
        ],
      },
      {
        id: 'retention',
        title: '5. Speicherdauer',
        paragraphs: [
          'Kontaktdaten aus direkten Anfragen werden nur so lange gespeichert, wie es für die Bearbeitung des Anliegens und den Abschluss vorvertraglicher oder vertraglicher Abstimmungen erforderlich ist.',
          'Analyse-Cookies verfallen nach maximal 14 bis 24 Monaten oder sofort bei Widerruf Ihrer Einwilligung.',
        ],
      },
      {
        id: 'rights',
        title: '6. Ihre Rechte (DSGVO) & Aufsichtsbehörde',
        paragraphs: [
          'Sie haben nach der DSGVO (GDPR) und LOPDGDD jederzeit das Recht auf Auskunft, Berichtigung, Löschung ("Recht auf Vergessenwerden"), Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch.',
          'Zur Wahrnehmung dieser Rechte können Sie uns über die direkten Kontaktkanäle der Website schreiben. Zudem steht Ihnen das Recht auf Beschwerde bei der zuständigen Datenschutzaufsichtsbehörde (z. B. der spanischen Agencia Española de Protección de Datos - AEPD unter www.aepd.es) zu.',
        ],
      },
    ],
  },
}
