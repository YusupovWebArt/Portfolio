import type { BlogPost } from '../types'

export const hstsStrictTransportSecurityPost: BlogPost = {
  slug: 'hsts-strict-transport-security-https-pwa-gdpr',
  title: {
    en: 'HSTS (HTTP Strict Transport Security): Preventing Public Wi-Fi Downgrades, Securing PWAs & Meeting GDPR Article 32',
    ua: 'HSTS (HTTP Strict Transport Security): захист у публічному Wi-Fi, надійність PWA та відповідність ст. 32 GDPR',
    es: 'HSTS (HTTP Strict Transport Security): Defensa en Wi-Fi públicas, fiabilidad PWA y cumplimiento del art. 32 del RGPD',
    de: 'HSTS (HTTP Strict Transport Security): Schutz in oeffentlichen WLANs, PWA-Zuverlaessigkeit & DSGVO Art. 32',
  },
  description: {
    en: 'Why HTTPS redirects alone leave the first request exposed on public Wi-Fi, how Strict-Transport-Security enforces browser-side HTTPS before any network packet leaves the device, why Service Workers (sw.js) and GDPR Art. 32 depend on it, and how I roll it out safely once SSL is Active.',
    ua: 'Чому звичайний 301-редирект на HTTPS лишає перший запит уразливим у публічному Wi-Fi, як заголовок Strict-Transport-Security перемикає браузер на HTTPS до виходу в мережу, навіщо це PWA (sw.js) та ст. 32 GDPR і як безпечно увімкнути HSTS при активному SSL.',
    es: 'Por qué una redirección 301 a HTTPS deja la primera petición expuesta en redes Wi-Fi públicas, cómo Strict-Transport-Security fuerza HTTPS en el navegador antes de enviar paquetes, su papel en PWA (sw.js) y RGPD art. 32, y cómo activarlo de forma segura cuando el SSL ya está Active.',
    de: 'Warum eine reine 301-Weiterleitung auf HTTPS die erste Anfrage im oeffentlichen WLAN ungeschuetzt laesst, wie Strict-Transport-Security HTTPS vor dem Netzwerkzugriff im Browser erzwingt, warum PWA Service Worker (sw.js) und DSGVO Art. 32 darauf aufbauen und wie der sichere Rollout ab aktivem SSL funktioniert.',
  },
  date: '2026-12-18',
  readTime: {
    en: '7 min read',
    ua: '7 хв читання',
    es: '7 min de lectura',
    de: '7 Min. Lesezeit',
  },
  category: 'architecture-tco',
  categoryLabel: {
    en: 'Architecture & TCO',
    ua: 'Архітектура та TCO',
    es: 'Arquitectura y TCO',
    de: 'Architektur & TCO',
  },
  tags: ['HSTS', 'HTTPS', 'DevSecOps', 'Cloudflare', 'Next.js 16', 'PWA', 'GDPR', 'Security Headers'],
  author: {
    name: 'Artur Yusupov',
    role: {
      en: 'Senior Fullstack Web Engineer & Cloud Architect',
      ua: 'Senior Fullstack веб-інженер та хмарний архітектор',
      es: 'Ingeniero Web Fullstack Senior y Arquitecto Cloud',
      de: 'Senior Fullstack Web-Engineer & Cloud-Architekt',
    },
  },
  coverImage: '/Portfolio/images/blog/cover-hsts-transport-security.svg',
  appliedProjects: [
    {
      projectId: 29500,
      slug: 'yusupovartur-nextjs-portfolio',
      name: 'Artur Yusupov Portfolio Platform',
      note: {
        en: 'Ships Strict-Transport-Security: max-age=63072000; includeSubDomains in next.config.ts alongside Active Cloudflare Edge SSL across 552 localized URLs / 560 static pages.',
        ua: 'Реалізує Strict-Transport-Security: max-age=63072000; includeSubDomains у next.config.ts разом із активним Cloudflare Edge SSL на всіх 552 локалізованих URL / 560 статичних сторінках.',
        es: 'Aplica Strict-Transport-Security: max-age=63072000; includeSubDomains en next.config.ts junto con SSL activo en Cloudflare Edge en las 552 URLs localizadas / 560 páginas estáticas.',
        de: 'Setzt Strict-Transport-Security: max-age=63072000; includeSubDomains in next.config.ts zusammen mit aktivem Cloudflare Edge SSL ueber 552 lokalisierte URLs / 560 statische Seiten ein.',
      },
    },
    {
      projectId: 16500,
      slug: 'aws-security-service',
      name: 'AWS Security Architecture Consulting',
      note: {
        en: 'Enforces TLS 1.3 edge termination, HSTS rollout verification, and automated transport security header audits.',
        ua: 'Забезпечує TLS 1.3 на edge, поетапне впровадження HSTS і автоматичний аудит транспортних заголовків безпеки.',
        es: 'Impone terminación TLS 1.3 en edge, despliegue gradual de HSTS y auditorías automáticas de cabeceras de transporte.',
        de: 'Erzwingt TLS 1.3 am Edge, einen gestaffelten HSTS-Rollout und automatisierte Audits der Transport-Sicherheitsheader.',
      },
    },
  ],
  tldr: {
    en: [
      'A standard 301 HTTP-to-HTTPS redirect still sends the user first packet over plaintext HTTP on untrusted Wi-Fi; HSTS tells the browser to rewrite http:// to https:// locally before any packet leaves the device.',
      'PWA Service Workers (sw.js) require a trustworthy HTTPS context to register and persist offline caches reliably.',
      'Strict-Transport-Security satisfies standard GDPR Article 32 security-of-processing transport checks alongside strict CSP and Referrer-Policy headers.',
      'Only enable HSTS after confirming Edge & Origin SSL certificates are Active, scaling max-age gradually before committing includeSubDomains and preload.',
    ],
    ua: [
      'Звичайний 301-редирект із HTTP на HTTPS все одно відправляє перший пакет відкритим текстом у чужому Wi-Fi; HSTS змушує браузер замінити http:// на https:// ще до виходу запиту в мережу.',
      'Офлайн-режим PWA та Service Worker (sw.js) працюють виключно по захищеному HTTPS-зʼєднанню.',
      'Заголовок Strict-Transport-Security закриває стандартний пункт аудитів безпеки передачі даних за ст. 32 GDPR.',
      'Вмикайте HSTS тільки після того, як SSL-сертифікати стали Active, поступово збільшуючи max-age перед фіксацією includeSubDomains та preload.',
    ],
    es: [
      'Una redirección 301 estándar de HTTP a HTTPS sigue enviando la primera petición sin cifrar en redes Wi-Fi abiertas; HSTS ordena al navegador cambiar http:// a https:// localmente antes de salir a la red.',
      'Los Service Workers de una PWA (sw.js) solo funcionan bajo HTTPS verificado para mantener la caché offline intacta.',
      'Strict-Transport-Security cubre un requisito habitual en auditorías técnicas de seguridad del transporte bajo el artículo 32 del RGPD.',
      'Activa HSTS solo cuando los certificados SSL ya estén en estado Active, escalando max-age de forma progresiva antes de fijar includeSubDomains y preload.',
    ],
    de: [
      'Eine klassische 301-Weiterleitung sendet das erste Datenpaket im oeffentlichen WLAN weiterhin unverschluesselt per HTTP; HSTS schreibt http:// lokal im Browser auf https:// um, bevor Netzwerkverkehr entsteht.',
      'PWA Service Worker (sw.js) setzen zwingend einen vertrauenswuerdigen HTTPS-Kontext voraus, damit Offline-Caching zuverlaessig greift.',
      'Strict-Transport-Security deckt den Standardpruefpunkt zur Transportsicherheit nach DSGVO Artikel 32 ab.',
      'Aktivieren Sie HSTS erst bei Status Active fuer Edge- und Origin-SSL-Zertifikate und steigern Sie max-age schrittweise vor includeSubDomains und preload.',
    ],
  },
  content: {
    en: `## What HSTS Really Does Inside the Browser

HSTS (**HTTP Strict Transport Security**, defined in [RFC 6797](https://datatracker.ietf.org/doc/html/rfc6797)) is an HTTP response header instructing the browser: *"Open this domain only over HTTPS and refuse to attempt an unencrypted \`http://\` connection for the declared duration."*

### Decision Matrix: 301 Redirect Only vs HSTS Enforcement

| Security Vector | Server-Side HTTP -> HTTPS 301 Only | HSTS Header + Active SSL Certificate |
| :--- | :--- | :--- |
| **First-Hop Network Packet** | Sent in plaintext HTTP before server redirects | **Rewritten internally by browser to HTTPS (zero HTTP traffic)** |
| **Public Wi-Fi (Cafes, Stations)** | Vulnerable to SSL-stripping MITM interception | **Protected against downgrade attacks after trust-on-first-use or preload** |
| **PWA & Service Worker (sw.js)** | Breaks if any route downgrades to HTTP | **Trusted secure context guaranteed across offline/online handoffs** |
| **GDPR Article 32 Audit Readiness** | Partial (server tries to upgrade, client can downgrade) | **Compliant transport hardening via Strict-Transport-Security** |
| **Deployment Prerequisite** | TLS optional on secondary routes | **All SSL certs verified Active across apex & subdomains first** |

---

## Why Your Site Needs HSTS Beyond a Redirect

### 1. Protection in Public Wi-Fi Networks

When someone types \`yusupovartur.com\` or \`yourdomain.com\` into an address bar without \`https://\`, a browser without cached HSTS sends the very first GET request over unencrypted \`http://\`. On open airport, cafe, or train-station Wi-Fi, an attacker sitting on the same local router can intercept that initial plaintext request and perform SSL stripping before your server ever sends its 301 redirect.

Once HSTS is enabled, the browser upgrades \`http://\` to \`https://\` internally before opening a TCP socket, giving attackers nothing to intercept.

### 2. PWA & Service Worker Reliability

Progressive Web Apps depend on \`navigator.serviceWorker.register('/sw.js')\` for background caching and offline resilience. Modern browsers strictly restrict Service Workers to Secure Contexts (HTTPS). Enforcing HSTS guarantees that neither accidental links nor legacy bookmarks push a user onto an unencrypted origin where offline caching silently fails.

### 3. Transport Security Under GDPR Article 32

Article 32 of the GDPR requires appropriate technical safeguards to ensure transport confidentiality and integrity. Security scanners and enterprise procurement checklists explicitly inspect HTTP responses for \`Strict-Transport-Security\`. Missing it flags a medium finding even when TLS 1.3 certificates are installed.

---

## Safe Production Rollout Once SSL Is Active

Never flip straight to a 2-year \`preload\` header on an unproven domain setup. Because the browser remembers HSTS for the entire \`max-age\`, broken HTTPS on even one subdomain will lock visitors out until the timer expires.

\`\`\`ts
// next.config.ts (also configured alongside Cloudflare Edge SSL Active)
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  },
]
\`\`\`

### My Safe 4-Stage Rollout Checklist

1. **Confirm Certificates Are Active:** Verify in Cloudflare Dashboard (\`SSL/TLS -> Edge Certificates\`) and origin hosting that apex + \`www\` certificates show **Active** and Full (Strict) TLS passes.
2. **Stage 1 (Smoke Test - 5 Minutes):** Start with \`max-age=300\` on production and verify zero mixed-content or subdomain certificate errors.
3. **Stage 2 (Ramp to 1 Week / 1 Year):** Increase \`max-age=604800\` -> \`max-age=31536000; includeSubDomains\` only once all active subdomains serve valid HTTPS.
4. **Stage 3 (Preload Readiness):** If you intend to submit the domain to [hstspreload.org](https://hstspreload.org), set \`max-age=63072000; includeSubDomains; preload\` permanently (see also the [Cloudflare HSTS documentation](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/)).

When building solo with a Spec-Driven AI workflow, I pair \`Strict-Transport-Security\` directly in my security header specs and automated Vitest checks alongside CSP and \`X-Content-Type-Options\` so security stays verifiable on every deploy.`,

    ua: `## Що насправді робить заголовок HSTS у браузері

**HSTS (HTTP Strict Transport Security**, стандарт [RFC 6797](https://datatracker.ietf.org/doc/html/rfc6797)) - це HTTP-заголовок відповіді, який чітко наказує браузеру: *«Відкривай цей домен виключно по HTTPS і навіть не намагайся підключатися по незахищеному \`http://\` протягом заданого часу».*

### Матриця порівняння: звичайний 301-редирект проти HSTS

| Вектор безпеки | Лише 301-редирект HTTP -> HTTPS на сервері | Заголовок HSTS + активний SSL-сертифікат |
| :--- | :--- | :--- |
| **Перший запит у мережу** | Іде у відкритому вигляді HTTP до відповіді сервера | **Браузер сам змінює http:// на https:// ще до відправки в мережу** |
| **Публічний Wi-Fi (кафе, вокзали, "Пункти незламності")** | Уразливий до перехоплення і підміни сторінки (SSL stripping) | **Захищений від пониження протоколу після першого візиту або preload** |
| **Надійність PWA і Service Worker (sw.js)** | Ламається при випадковому переході на http:// | **Гарантований Secure Context для стабільної роботи офлайн-кешу** |
| **Комплаєнс ст. 32 GDPR** | Частковий (клієнт усе ще може ініціювати HTTP) | **Закриває стандартний пункт аудитів безпеки передачі даних** |
| **Умова ввімкнення** | Можна тестувати окремі маршрути | **SSL-сертифікати на домені та піддоменах уже у статусі Active** |

---

## Навіщо HSTS потрібен вашому сайту на практиці

### 1. Захист у публічних мережах Wi-Fi

Коли користувач у кафе, на вокзалі чи в «Пункті незламності» вводить адресу сайту без \`https://\`, без HSTS перший запит іде у відкриту мережу по незахищеному \`http://\`. Зловмисник у тій самій Wi-Fi мережі може перехопити саме цей перший пакет і підмінити сторінку ще до того, як сервер відповість редиректом 301.

Із увімкненим HSTS браузер підміняє \`http://\` на \`https://\` локально ще до відкриття мережевого зʼєднання.

### 2. Стабільна робота PWA та Service Worker

Офлайн-режим і фонове кешування через \`sw.js\` у сучасних браузерах працюють **виключно по HTTPS**. Якщо посилання або закладка випадково відкриє сайт по \`http://\`, Service Worker не зареєструється. HSTS повністю виключає такий сценарій.

### 3. Закриття вимог безпеки за ст. 32 GDPR

Стаття 32 GDPR вимагає належних технічних заходів захисту даних під час передачі. Автоматичні сканери безпеки та B2B-аудити в ЄС напряму перевіряють наявність заголовка \`Strict-Transport-Security\` поруч із CSP і захистом cookies.

---

## Як безпечно увімкнути HSTS, коли SSL уже Active

Коли у панелі Cloudflare або на сервері SSL-сертифікат уже має статус **Active**, вмикати HSTS безпечно - але робити це варто поетапно, адже помилковий HTTPS на одному з піддоменів при жорсткому \`includeSubDomains\` заблокує доступ до наступного закінчення \`max-age\`.

\`\`\`ts
// Фрагмент конфігурації у next.config.ts поверх активного Cloudflare Edge SSL
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  },
]
\`\`\`

### Поетапний план запуску з практики

1. **Перевірте статус Active:** упевніться, що основний домен і \`www\` працюють через Full (Strict) TLS без помилок змішаного контенту.
2. **Стартовий тест (\`max-age=300\`):** увімкніть HSTS на 5 хвилин і проженіть перевірку всіх критичних сторінок та піддоменів.
3. **Основний режим (\`max-age=31536000; includeSubDomains\`):** підніміть термін дії до 1-2 років (\`63072000\`), переконавшись, що жоден тестовий піддомен не лишився без сертифіката.
4. **Опція Preload:** якщо плануєте подавати домен до списку [hstspreload.org](https://hstspreload.org), додавайте директиву \`preload\` згідно з офіційною [документацією Cloudflare HSTS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/).

У своїх проєктах (працюючи solo with a Spec-Driven AI workflow) я закріплюю транспортні заголовки в конфігурації й автоматичних тестах, щоб захист не зникав після наступних оновлень.`,

    es: `## Qué hace realmente HSTS dentro del navegador

HSTS (**HTTP Strict Transport Security**, definido en [RFC 6797](https://datatracker.ietf.org/doc/html/rfc6797)) es una cabecera HTTP de respuesta que indica al navegador: *"Abre este dominio únicamente mediante HTTPS y ni siquiera intentes conectarte por el canal sin cifrar \`http://\`."*

### Matriz de decisión: solo redirección 301 frente a HSTS

| Vector de seguridad | Solo redirección 301 HTTP -> HTTPS | Cabecera HSTS + certificado SSL Active |
| :--- | :--- | :--- |
| **Primera petición a la red** | Sale en texto plano HTTP antes de redirigir | **El navegador reescribe http:// a https:// antes de salir a la red** |
| **Wi-Fi pública (cafeterías, estaciones)** | Vulnerable a interceptación SSL-stripping MITM | **Protegido contra degradación tras la primera visita o preload** |
| **Fiabilidad PWA y Service Worker (sw.js)** | Falla si una ruta cae a HTTP | **Contexto seguro garantizado para caché offline** |
| **Cumplimiento Art. 32 del RGPD** | Parcial (el cliente puede iniciar en HTTP) | **Cubre el control estándar de seguridad en el transporte** |
| **Requisito previo de despliegue** | TLS opcional en rutas secundarias | **Certificados SSL en estado Active en raíz y subdominios** |

---

## Por qué tu web necesita HSTS aunque ya redirijas a HTTPS

### 1. Protección en redes Wi-Fi públicas

Cuando un usuario escribe un dominio en cafeterías, aeropuertos o estaciones sin añadir \`https://\`, la primera petición sale en \`http://\` abierto si no existe HSTS cacheado. En una red compartida, un atacante puede interceptar ese primer salto y suplantar la respuesta antes de que llegue tu redirección 301.

Con HSTS, el navegador sustituye \`http://\` por \`https://\` de forma local antes de abrir conexión de red.

### 2. Service Workers y modo offline en PWA

El registro de \`sw.js\` y el almacenamiento offline de las PWA solo están permitidos en contextos HTTPS verificados. HSTS garantiza que ningún enlace antiguo devuelva al visitante a HTTP rompiendo la experiencia offline.

### 3. Auditorías técnicas del Art. 32 del RGPD

El artículo 32 del RGPD exige medidas técnicas adecuadas para proteger el tránsito de datos. Las auditorías de ciberseguridad verifican de forma sistemática la cabecera \`Strict-Transport-Security\` junto a CSP y \`X-Content-Type-Options\`.

---

## Activación segura cuando tus certificados SSL ya están Active

Si en tu panel (por ejemplo Cloudflare Edge SSL) los certificados ya muestran estado **Active**, es el momento seguro para activar HSTS - haciéndolo por fases para no bloquear subdominios sin TLS:

\`\`\`ts
// next.config.ts combinado con certificado SSL Active en Cloudflare Edge
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  },
]
\`\`\`

1. **Verifica certificados Active:** confirma TLS Full (Strict) y ausencia de contenido mixto en dominio raíz y \`www\`.
2. **Fase inicial (\`max-age=300\`):** prueba 5 minutos para validar que ningún subdominio falla.
3. **Producción estable:** amplía a \`max-age=31536000; includeSubDomains\` o \`63072000\` una vez validado todo el árbol de subdominios.
4. **Preload opcional:** revisa los requisitos en [hstspreload.org](https://hstspreload.org) y la [documentación oficial de HSTS en Cloudflare](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/) antes de marcar \`preload\`.`,

    de: `## Was HSTS im Browser wirklich bewirkt

HSTS (**HTTP Strict Transport Security**, spezifiziert in [RFC 6797](https://datatracker.ietf.org/doc/html/rfc6797)) ist ein HTTP-Antwortheader mit einer klaren Anweisung an den Browser: *"Oeffne diese Domain ausschliesslich per HTTPS und versuche gar nicht erst eine unverschluesselte \`http://\`-Verbindung aufzubauen."*

### Entscheidungsmatrix: Nur 301-Weiterleitung vs. HSTS-Durchsetzung

| Sicherheitsvektor | Nur serverseitige 301-Weiterleitung | HSTS-Header + aktives SSL-Zertifikat |
| :--- | :--- | :--- |
| **Erstes Netzwerkpaket** | Verlaesst das Geraet unverschluesselt per HTTP | **Wird vom Browser lokal vor Netzwerkanfrage auf HTTPS umgeschrieben** |
| **Oeffentliches WLAN (Cafes, Bahnhoefe)** | Anfaellig fuer SSL-Stripping-MITM-Angriffe | **Schutz vor Downgrade-Angriffen nach Erstkontakt oder Preload** |
| **PWA & Service Worker (sw.js)** | Bricht bei versehentlichem HTTP-Aufruf | **Garantierter Secure Context fuer Offline-Caching** |
| **DSGVO Artikel 32 Compliance** | Teilweise (Browser startet unverschluesselt) | **Schliesst Standardpruefung zur Transportsicherheit sauber ab** |
| **Voraussetzung fuer Aktivierung** | TLS auf Nebenrouten oft ungeprueft | **SSL-Zertifikate muessen auf Root & Subdomains Active sein** |

---

## Warum eine 301-Weiterleitung im Alltag nicht ausreicht

### 1. Schutz im oeffentlichen WLAN

Tippt ein Besucher eine Domain ohne \`https://\` im Cafe oder am Bahnhof ein, sendet der Browser ohne HSTS das allererste Paket unverschluesselt per \`http://\`. Genau diesen ersten ungeschuetzten Schritt nutzen MITM-Angreifer fuer SSL-Stripping aus, bevor Ihr Server ueberhaupt mit einer 301-Weiterleitung antworten kann.

Mit HSTS ersetzt der Browser \`http://\` intern durch \`https://\`, noch bevor ein Netzwerksocket geoeffnet wird.

### 2. Zuverlaessige PWA Service Worker (sw.js)

Service Worker fuer Offline-Modi und App-Shells erfordern zwingend einen vertrauenswuerdigen HTTPS-Kontext. HSTS verhindert zuverlaessig, dass alte Lesezeichen oder Links Nutzer unbemerkt auf unsicheres HTTP zurueckwerfen.

### 3. Transportsicherheit nach DSGVO Artikel 32

Artikel 32 DSGVO verlangt dem Stand der Technik entsprechende Schutzmassnahmen bei der Datenuebertragung. Sicherheitsaudits in der EU pruefen standardmaessig auf \`Strict-Transport-Security\`.

---

## Sicherer Rollout ab aktivem SSL-Status

Sobald Ihre Edge- und Origin-SSL-Zertifikate den Status **Active** zeigen, ist die Aktivierung sicher - idealerweise schrittweise ueber den \`max-age\`-Wert:

\`\`\`ts
// next.config.ts zusammen mit aktivem Cloudflare Edge SSL
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  },
]
\`\`\`

1. **SSL-Status Active pruefen:** TLS Full (Strict) auf Root-Domain und Subdomains ohne Mixed-Content verifizieren.
2. **Stufe 1 (\`max-age=300\`):** Kurzer 5-Minuten-Testlauf im Produktivbetrieb.
3. **Stufe 2 (\`max-age=31536000; includeSubDomains\`):** Auf ein bis zwei Jahre (\`63072000\`) erhoehen, sobald alle Subdomains sauberes HTTPS liefern.
4. **Optionales Preload:** Vor dem Eintrag bei [hstspreload.org](https://hstspreload.org) die [Cloudflare-HSTS-Hinweise](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/) zur Irreversibilitaet beachten.`,
  },
}
