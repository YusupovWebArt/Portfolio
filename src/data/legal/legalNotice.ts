import type { LegalPageData } from './types'
import { LEGAL_CONFIG } from './legalConfig'

export const legalNoticeData: Record<'en' | 'ua' | 'es' | 'de', LegalPageData> = {
  en: {
    badge: 'Spanish LSSI-CE Art. 10 & EU AI Act Art. 50 Notice',
    title: 'Legal Notice',
    subtitle:
      'Ownership, non-commercial portfolio status disclosure, intellectual property terms, and AI system transparency.',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedDate: LEGAL_CONFIG.lastUpdatedDate,
    sections: [
      {
        id: 'ownership-status',
        title: '1. Website Ownership & Current Status Disclosure',
        paragraphs: [
          `This website (https://www.yusupovartur.com) is owned and operated by ${LEGAL_CONFIG.controllerName} (${LEGAL_CONFIG.controllerRole}), residing in ${LEGAL_CONFIG.location}.`,
          'Status Disclosure: This platform operates as a personal software engineering portfolio, open-source architecture showcase, and technical knowledge base. Formal registration as a self-employed professional (alta de autónomo) in Spain has not yet been activated; full fiscal identification details (NIF/NIE and registered professional domicile) will be published on this page prior to issuing commercial invoices or executing paid service contracts.',
        ],
      },
      {
        id: 'contact',
        title: '2. Direct Communication Channels',
        paragraphs: [
          'Visitors, prospective collaborators, and regulatory authorities may contact the website owner directly via the verified communication channels in the Contact section of this website (protected against automated scraping bots via client-side decoding) or through the official LinkedIn profile (linkedin.com/in/artur-iusupov/).',
        ],
      },
      {
        id: 'intellectual-property',
        title: '3. Intellectual Property & Open-Source Code',
        paragraphs: [
          'Unless explicitly indicated otherwise under an open-source repository license on GitHub, the original texts, architectural diagrams, technical articles, source code structure, and visual design of this portfolio are the intellectual property of Artur Yusupov.',
          'Client trademarks, logos, and project screenshots referenced in portfolio case studies belong to their respective owners and are displayed strictly for professional portfolio demonstration.',
        ],
      },
      {
        id: 'liability-and-pricing',
        title: '4. Limitation of Liability & Non-Binding Information',
        paragraphs: [
          'All technical articles, project timelines, architecture comparisons, and service descriptions published on this website are provided strictly for informational and educational purposes and do not constitute a binding commercial offer or legal/tax advice.',
          'Any future commercial engagement is subject to prior formal registration, mutual written scope definition, and an explicit written agreement.',
        ],
      },
      {
        id: 'ai-transparency',
        title: '5. AI System Transparency (EU AI Act Art. 50)',
        paragraphs: [
          'In accordance with Article 50(1) of Regulation (EU) 2024/1689 (EU AI Act, as updated by Regulation (EU) 2026/1744 - Digital Omnibus on AI, transparency obligations effective August 2, 2026), users are informed that the interactive chat console on this website is an automated Hybrid RAG AI system, not a human operator.',
          'Responses are generated automatically from the portfolio knowledge base, may contain inaccuracies, and carry no contractual or legal force. Details on ephemeral processing and privacy safeguards are documented in the Privacy Policy (/en/privacy-policy).',
        ],
      },
      {
        id: 'applicable-law',
        title: '6. Applicable Law & Related Policies',
        paragraphs: [
          'This Legal Notice is governed by Spanish legislation (including Law 34/2002 - LSSI-CE) and applicable European Union regulations. For personal data protection and telemetry rules, please consult the Privacy Policy and Cookie Policy linked in the website footer.',
        ],
      },
    ],
  },
  es: {
    badge: 'Ley 34/2002 (LSSI-CE) y Reglamento (UE) 2024/1689 (IA)',
    title: 'Aviso Legal',
    subtitle:
      'Información sobre titularidad del sitio web, estado actual del proyecto profesional, propiedad intelectual y transparencia de IA.',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedDate: LEGAL_CONFIG.lastUpdatedDate,
    sections: [
      {
        id: 'ownership-status',
        title: '1. Titularidad del Sitio Web y Estado Actual de Actividad',
        paragraphs: [
          `El presente sitio web (https://www.yusupovartur.com) es titularidad de ${LEGAL_CONFIG.controllerName} (${LEGAL_CONFIG.controllerRole}), residente en ${LEGAL_CONFIG.location}.`,
          'Declaración de estado actual: Este sitio web funciona actualmente como portfolio profesional personal, muestra de ingeniería de software y blog técnico divulgativo. El titular aún no ha cursado el alta en el Régimen Especial de Trabajadores Autónomos (RETA) ni en el censo de empresarios/profesionales; los datos fiscales completos (NIF/NIE y domicilio profesional a efectos de notificaciones) se publicarán en este Aviso Legal antes del inicio efectivo de cualquier facturación o contratación comercial remunerada.',
        ],
      },
      {
        id: 'contact',
        title: '2. Medios de Contacto Directo',
        paragraphs: [
          'Para cualquier consulta técnica, comunicación previa o requerimiento, los usuarios pueden contactar de forma directa y gratuita a través de la sección de Contacto del sitio web (protegida frente a bots de spam mediante decodificación en un clic) o mediante el perfil profesional verificado en LinkedIn (linkedin.com/in/artur-iusupov/).',
        ],
      },
      {
        id: 'intellectual-property',
        title: '3. Propiedad Intelectual e Industrial',
        paragraphs: [
          'Salvo que se indique expresamente una licencia de código abierto en el repositorio correspondiente de GitHub, los textos técnicos, diagramas de arquitectura, diseño visual y código propio de este sitio son titularidad de Artur Yusupov.',
          'Las marcas comerciales, nombres de empresas y capturas incluidas en los casos de estudio pertenecen a sus respectivos propietarios y se muestran únicamente con fines demostrativos de experiencia profesional.',
        ],
      },
      {
        id: 'liability-and-pricing',
        title: '4. Exclusión de Garantías y Carácter No Vinculante',
        paragraphs: [
          'Los contenidos del blog, estimaciones orientativas de plazos, comparativas técnicas y descripciones de servicios tienen carácter meramente informativo y divulgativo, sin constituir en ningún caso una oferta comercial vinculante.',
          'Cualquier eventual colaboración profesional requerirá la previa formalización administrativa correspondiente y un presupuesto o contrato escrito aceptado por ambas partes.',
        ],
      },
      {
        id: 'ai-transparency',
        title: '5. Transparencia del Sistema de IA (Art. 50 Reglamento Europeo de IA)',
        paragraphs: [
          'En cumplimiento del artículo 50.1 del Reglamento (UE) 2024/1689 (Reglamento de Inteligencia Artificial de la UE, actualizado por el Reglamento (UE) 2026/1744 - Ómnibus Digital de IA, aplicable desde el 2 de agosto de 2026), se informa de forma expresa de que el asistente interactivo integrado en esta web es un sistema automatizado de Inteligencia Artificial (Hybrid RAG) y no una persona física.',
          'Sus respuestas se generan automáticamente a partir de la base de conocimiento del portfolio, pueden contener imprecisiones y carecen de valor contractual. El tratamiento efímero de las consultas se detalla en la Política de Privacidad (/es/privacy-policy).',
        ],
      },
      {
        id: 'applicable-law',
        title: '6. Legislación Aplicable y Políticas Relacionadas',
        paragraphs: [
          'El presente Aviso Legal se rige por la legislación española (Ley 34/2002, LSSI-CE) y la normativa de la Unión Europea. Para más detalles sobre protección de datos y cookies técnicas/analíticas, consulte la Política de Privacidad y la Política de Cookies en el pie de página.',
        ],
      },
    ],
  },
  de: {
    badge: 'Rechtliche Hinweise (Spanisches LSSI-CE & EU AI Act Art. 50)',
    title: 'Impressum & Rechtliche Hinweise',
    subtitle:
      'Angaben zur Website-Inhaberschaft, zum aktuellen Projektstatus, zum Urheberrecht sowie zur KI-Transparenz.',
    lastUpdatedLabel: 'Zuletzt aktualisiert',
    lastUpdatedDate: LEGAL_CONFIG.lastUpdatedDate,
    sections: [
      {
        id: 'ownership-status',
        title: '1. Inhaber der Website & Aktueller Tätigkeitsstatus',
        paragraphs: [
          `Verantwortlicher Inhaber dieser Website (https://www.yusupovartur.com) mit Wohnsitz in Spanien (Herkunftslandprinzip innerhalb der EU) ist ${LEGAL_CONFIG.controllerName} (${LEGAL_CONFIG.controllerRole}), wohnhaft in ${LEGAL_CONFIG.location}.`,
          'Hinweis zum aktuellen Status: Diese Website dient derzeit als persönliches Software-Engineering-Portfolio, Architektur-Showcase und technischer Fachblog. Eine gewerbliche bzw. freiberufliche Anmeldung (alta de autónomo) in Spanien ist aktuell noch nicht erfolgt; sämtliche steuerlichen Pflichtangaben (Steuernummer NIF/NIE sowie Geschäftsanschrift) werden vor Aufnahme einer kostenpflichtigen Geschäftstätigkeit oder Rechnungsstellung an dieser Stelle veröffentlicht.',
        ],
      },
      {
        id: 'contact',
        title: '2. Direkte Kontaktaufnahme',
        paragraphs: [
          'Eine schnelle elektronische und unmittelbare Kontaktaufnahme ist jederzeit über den Kontaktbereich dieser Website (mit 1-Klick-Schutz gegen automatisierte Spam-Scraper) sowie über das verifizierte LinkedIn-Profil (linkedin.com/in/artur-iusupov/) möglich.',
        ],
      },
      {
        id: 'intellectual-property',
        title: '3. Urheberrecht & Markenhinweise',
        paragraphs: [
          'Sofern nicht ausdrücklich unter einer Open-Source-Lizenz auf GitHub veröffentlicht, unterliegen alle eigenen Fachartikel, Architekturdiagramme, Designs und Quelltexte dieser Website dem Urheberrecht von Artur Yusupov.',
          'In den Fallstudien genannte Marken, Unternehmensnamen und Screenshots sind Eigentum der jeweiligen Rechteinhaber und dienen ausschließlich der Darstellung beruflicher Referenzprojekte.',
        ],
      },
      {
        id: 'liability-and-pricing',
        title: '4. Haftungsausschluss & Unverbindlichkeit',
        paragraphs: [
          'Alle technischen Beiträge, Zeit-Kalkulatoren, Architekturvergleiche und Leistungsbeschreibungen dienen ausschließlich der allgemeinen Information und stellen kein rechtlich bindendes Vertragsangebot dar.',
          'Etwaige zukünftige Projektaufträge setzen den vorherigen Abschluss der behördlichen Registrierung sowie ein individuelles schriftliches Angebot voraus.',
        ],
      },
      {
        id: 'ai-transparency',
        title: '5. KI-Transparenzhinweis gemäß Art. 50 EU AI Act',
        paragraphs: [
          'Gemäß Artikel 50 Absatz 1 der Verordnung (EU) 2024/1689 (EU AI Act, aktualisiert durch die Verordnung (EU) 2026/1744 - Digital Omnibus on AI, anwendbar seit dem 2. August 2026) weisen wir ausdrücklich darauf hin, dass es sich beim interaktiven Chat-Assistenten dieser Website um ein automatisiertes KI-System (Hybrid RAG) und nicht um einen Menschen handelt.',
          'Antworten werden automatisch aus der Portfolio-Wissensdatenbank generiert, können Fehler enthalten und sind rechtlich unverbindlich. Einzelheiten zur flüchtigen Datenverarbeitung finden Sie in der Datenschutzerklärung (/de/privacy-policy).',
        ],
      },
      {
        id: 'applicable-law',
        title: '6. Anwendbares Recht & Weiterführende Richtlinien',
        paragraphs: [
          'Für diese Website gilt das Recht des Königreichs Spanien (Ley 34/2002 - LSSI-CE) sowie das Recht der Europäischen Union. Ergänzende Informationen finden Sie in der Datenschutzerklärung und der Cookie-Richtlinie im Footer.',
        ],
      },
    ],
  },
  ua: {
    badge: 'Правова інформація (LSSI-CE Іспанія та ст. 50 EU AI Act)',
    title: 'Юридична інформація',
    subtitle:
      'Відомості про власника сайту, поточний статус професійного портфоліо, інтелектуальну власність та прозорість ШІ.',
    lastUpdatedLabel: 'Останнє оновлення',
    lastUpdatedDate: LEGAL_CONFIG.lastUpdatedDate,
    sections: [
      {
        id: 'ownership-status',
        title: '1. Власник вебсайту та поточний статус проєкту',
        paragraphs: [
          `Власником і адміністратором цього вебсайту (https://www.yusupovartur.com) є Артур Юсупов (${LEGAL_CONFIG.controllerName} - ${LEGAL_CONFIG.controllerRole}), який проживає в ${LEGAL_CONFIG.location}.`,
          'Поточний статус: Наразі ця платформа функціонує як особисте інженерне портфоліо, демонстрація програмної архітектури та технічний блог. Офіційна реєстрація самозайнятої особи (alta de autónomo) в Іспанії ще не активована; повні податкові реквізити (NIF/NIE та офіційна адреса для кореспонденції) будуть опубліковані на цій сторінці до початку платної комерційної діяльності або виставлення рахунків.',
        ],
      },
      {
        id: 'contact',
        title: '2. Канали прямого зв\'язку',
        paragraphs: [
          'Для прямих звернень та технічного спілкування ви можете скористатися верифікованими каналами в секції Контакти на цьому сайті (захищеними від спам-ботів із відкриттям в один клік) або офіційним профілем LinkedIn (linkedin.com/in/artur-iusupov/).',
        ],
      },
      {
        id: 'intellectual-property',
        title: '3. Інтелектуальна власність',
        paragraphs: [
          'Якщо інше прямо не зазначено у відкритій ліцензії репозиторію на GitHub, усі авторські тексти, архітектурні схеми, дизайн та програмний код цього портфоліо належать Артуру Юсупову.',
          'Торговельні марки клієнтів та скріншоти у кейсах належать відповідним правовласникам і демонструються виключно для підтвердження професійного досвіду.',
        ],
      },
      {
        id: 'liability-and-pricing',
        title: '4. Обмеження відповідальності та відсутність публічної оферти',
        paragraphs: [
          'Усі матеріали блогу, оцінки термінів у калькуляторі, порівняння стеків та описи послуг мають виключно інформаційний та ознайомчий характер і не є публічною офертою чи зобов\'язанням.',
          'Будь-яка майбутня комерційна співпраця можлива лише після відповідної адміністративної реєстрації та підписання окремого письмового договору.',
        ],
      },
      {
        id: 'ai-transparency',
        title: '5. Прозорість системи ШІ (ст. 50 Регламенту ЄС про ШІ)',
        paragraphs: [
          'Відповідно до статті 50(1) Регламенту (ЄС) 2024/1689 (EU AI Act, оновленого Регламентом (ЄС) 2026/1744 - Digital Omnibus on AI, чинного у частині прозорості з 2 серпня 2026 року) повідомляємо, що інтерактивний чат-асистент на цьому сайті є автоматизованою системою штучного інтелекту (Hybrid RAG), а не людиною.',
          'Відповіді генеруються автоматично на базі матеріалів портфоліо, можуть містити неточності та не мають юридичної сили. Правила ефемерної обробки запитів описані у Політиці конфіденційності (/ua/privacy-policy).',
        ],
      },
      {
        id: 'applicable-law',
        title: '6. Застосовне законодавство та пов\'язані політики',
        paragraphs: [
          'Ця юридична інформація регулюється законодавством Королівства Іспанія (Ley 34/2002 - LSSI-CE) та правом Європейського Союзу. Детальні умови захисту даних і файлів cookie наведені в Політиці конфіденційності та Політиці cookies у футері сайту.',
        ],
      },
    ],
  },
}
