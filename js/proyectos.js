/*
  Proyectos del portafolio, en español y en inglés.
  Para agregar uno nuevo, copia un bloque y ajusta los campos:
  - repo: repositorio público de la demo en github.com/ErickColvin (se usa para "Demo actualizada hace…", en vivo).
  - estado: "privado" (insignia "Código privado"), "sitio" (el código es el propio sitio publicado: insignia "Sitio publicado")
    o "interno" (trabajo hecho dentro de una empresa: sin repositorio, demo ni capturas públicas).
  - sinDemo: frase que explica por qué no hay demo (solo en proyectos internos).
  - video (opcional): { src, poster, formato: "9:16" | "16:9" | "4:3", duracion } para el reproductor tipo reel (js/reel.js).
  - categorias: "automatizacion", "fullstack", "ia", "web" (deben coincidir con los filtros del HTML).
  - lenguajes: bytes por lenguaje, tal como los entrega la API de GitHub (/repos/:dueño/:repo/languages).
  - commits: commits propios en los repositorios del proyecto (los mismos que cuenta scripts/actividad.mjs).
  - rol: qué hizo Erick en el proyecto (se muestra junto al período, en ambos idiomas).
  - captura: imagen alta de la demo en assets/proyectos/; en la ficha se recorre de arriba abajo.
  - caso: el caso de estudio (reto, decisiones y resultado). Solo cifras verificables en los repositorios.
  - en: los mismos textos en inglés.
*/
window.PROYECTOS = [
  {
    id: "automatizacion",
    nombre: "Automatización RPA · Auditorías 5S+",
    repo: null,
    inicio: "2025-09",
    periodo: "2025 – 2026",
    rol: "Diseño e implementación de la automatización",
    estado: "interno",
    icono: "flujo",
    categorias: ["automatizacion"],
    resumen: "Auditorías 5S+ y gestión documental automatizadas con Power Apps y Power Automate, en mi cargo de Analista de Innovación.",
    puntos: [
      "Aplicación en Power Apps para registrar las auditorías 5S+ de las áreas productivas.",
      "5 flujos de Power Automate que integran 6 fuentes de datos para gestionar hallazgos y evidencias de cumplimiento.",
      "Gestión documental bajo Standard Work: control de versiones y validación de responsables estandarizados.",
      "Flujos de aprobación que reemplazan el seguimiento manual de cada documento."
    ],
    sinDemo: "Es una solución interna de Eaton: no tiene demo pública ni capturas.",
    flujo: ["Auditoría en Power Apps", "6 fuentes de datos", "5 flujos de Power Automate", "Hallazgos y evidencias", "Aprobación del responsable"],
    caso: {
      reto: "Las auditorías 5S+ de las áreas productivas y la aprobación de documentos dependían de pasos manuales, y el proceso tomaba demasiado tiempo.",
      decisiones: [
        "Un solo punto de registro: la auditoría se levanta en Power Apps en vez de planillas separadas.",
        "Power Automate conecta 6 fuentes de datos con 5 flujos y gestiona los hallazgos y las evidencias de cumplimiento.",
        "Gestión documental bajo Standard Work: versiones controladas y validación de responsables con un mismo flujo."
      ],
      cifras: [["−70%", "tiempo del proceso de auditoría"], ["25 → 8", "días del ciclo de aprobación"], ["6 y 5", "fuentes de datos y flujos"]],
      resultado: "En uso en las áreas productivas de Eaton."
    },
    tecnologias: ["Power Apps", "Power Automate", "Standard Work", "5S+"],
    lenguajes: {},
    commits: 0,
    captura: null,
    enlaces: {},
    en: {
      nombre: "RPA automation · 5S+ audits",
      rol: "Automation design and implementation",
      resumen: "5S+ audits and document management automated with Power Apps and Power Automate, in my role as Innovation Analyst.",
      puntos: [
        "Power Apps application to record 5S+ audits of production areas.",
        "5 Power Automate flows integrating 6 data sources to manage findings and compliance evidence.",
        "Document management under Standard Work: standardized version control and owner sign-off.",
        "Approval workflows that replace manual follow-up of each document."
      ],
      sinDemo: "This is an internal Eaton solution: there is no public demo or screenshots.",
      flujo: ["Audit in Power Apps", "6 data sources", "5 Power Automate flows", "Findings and evidence", "Owner approval"],
      caso: {
        reto: "5S+ audits of production areas and document approvals relied on manual steps, and the process took too long.",
        decisiones: [
          "A single point of entry: audits are recorded in Power Apps instead of separate spreadsheets.",
          "Power Automate connects 6 data sources through 5 flows and manages findings and compliance evidence.",
          "Document management under Standard Work: controlled versions and owner sign-off through one workflow."
        ],
        cifras: [["−70%", "audit process time"], ["25 → 8", "days in the approval cycle"], ["6 and 5", "data sources and flows"]],
        resultado: "In use in Eaton's production areas."
      }
    }
  },
  {
    id: "tracelink",
    nombre: "TraceLink V2 · CH Market",
    repo: "tracelink-preview",
    inicio: "2026-08",
    periodo: "2025 – 2026",
    rol: "Arquitectura y desarrollo full-stack",
    estado: "privado",
    icono: "paquete",
    categorias: ["fullstack"],
    resumen: "Plataforma de comercio, inventario, pedidos y trazabilidad de Colvin Solutions, con API autoritativa, PostgreSQL y checkout real.",
    puntos: [
      "API Express 5 modular con PostgreSQL 18, Prisma y modelos separados por cliente (multi-tenant).",
      "Checkout con reserva de stock y pagos Mercado Pago (sandbox): webhooks firmados, reconciliación e idempotencia.",
      "Seguridad: Argon2id, sesiones revocables con cookie HttpOnly, CSRF, seis roles con permisos en servidor y rate limits.",
      "CI/CD con GitHub Actions, outbox de notificaciones, logs redactados y pruebas unitarias, de integración, seguridad y E2E."
    ],
    nota: "La demo usa los datos de prueba de la propia app: entra como cliente o como personal sin contraseña.",
    flujo: ["Storefront React", "API Express 5", "PostgreSQL 18", "Mercado Pago", "CI/CD y monitoreo"],
    caso: {
      reto: "Vender en línea sin perder el control del inventario: stock, pedidos y pagos debían coincidir siempre, aunque un pago llegara tarde o dos veces.",
      decisiones: [
        "El servidor manda: la API calcula precios y stock, y el checkout reserva el stock por 15 minutos.",
        "Pagos idempotentes: webhooks firmados, reconciliación periódica y un outbox para no perder ni repetir avisos.",
        "Seguridad desde el inicio: Argon2id, sesiones revocables, CSRF y seis roles validados en el servidor."
      ],
      cifras: [["282", "pruebas automatizadas"], ["5", "flujos de CI/CD"], ["6", "roles con permisos"]],
      resultado: "Lista para staging. Los pagos reales siguen desactivados hasta terminar la validación."
    },
    tecnologias: ["TypeScript", "React", "Vite", "Express 5", "PostgreSQL", "Prisma", "Zod", "GitHub Actions"],
    lenguajes: { TypeScript: 1895929, JavaScript: 35314, CSS: 2878, HTML: 592 },
    commits: 99,
    captura: "assets/proyectos/tracelink.jpg",
    enlaces: { demo: "https://erickcolvin.github.io/tracelink-preview/" },
    en: {
      rol: "Architecture and full-stack development",
      resumen: "Commerce, inventory, orders and traceability platform for Colvin Solutions, with an authoritative API, PostgreSQL and a real checkout.",
      puntos: [
        "Modular Express 5 API on PostgreSQL 18 and Prisma, with per-tenant data models.",
        "Checkout with stock reservation and Mercado Pago payments (sandbox): signed webhooks, reconciliation and idempotency.",
        "Security: Argon2id, revocable HttpOnly cookie sessions, CSRF, six server-enforced roles and rate limits.",
        "CI/CD on GitHub Actions, notification outbox, redacted logs and unit, integration, security and E2E tests."
      ],
      nota: "The demo runs on the app's own test data: sign in as a customer or as staff, no password needed.",
      flujo: ["React storefront", "Express 5 API", "PostgreSQL 18", "Mercado Pago", "CI/CD and monitoring"],
      caso: {
        reto: "Sell online without losing control of inventory: stock, orders and payments must always match, even if a payment arrives late or twice.",
        decisiones: [
          "The server is the source of truth: the API computes prices and stock, and checkout holds stock for 15 minutes.",
          "Idempotent payments: signed webhooks, periodic reconciliation and an outbox so no notification is lost or repeated.",
          "Security from day one: Argon2id, revocable sessions, CSRF and six server-enforced roles."
        ],
        cifras: [["282", "automated tests"], ["5", "CI/CD workflows"], ["6", "permission roles"]],
        resultado: "Ready for staging. Live payments stay off until validation is complete."
      }
    }
  },
  {
    id: "finanzas",
    nombre: "Finanzas Personales",
    repo: "finanzas-preview",
    inicio: "2026-10",
    periodo: "2026",
    rol: "Diseño y desarrollo de punta a punta",
    estado: "privado",
    icono: "billetera",
    categorias: ["fullstack", "ia"],
    resumen: "App auto-hospedada que convierte los avisos del banco en un dashboard. Ningún dato financiero sale del equipo.",
    puntos: [
      "Lee Gmail en solo lectura (OAuth) y valida SPF, DKIM y DMARC antes de confiar en un correo.",
      "Un parser versionado por banco, con IA local (Ollama) de respaldo y categorización por reglas + LLM.",
      "Detecta cobros recurrentes, membresías que suben de precio y posibles estafas.",
      "Avisos por Telegram con botones para confirmar o recategorizar cada movimiento."
    ],
    nota: "La demo usa movimientos inventados: puedes filtrar, editar y exportar, y los cambios se borran al recargar.",
    flujo: ["Gmail (solo lectura)", "Parsers por banco", "IA local", "SQLite cifrada", "Telegram"],
    caso: {
      reto: "Saber en qué se va la plata sin anotar cada gasto a mano y sin entregarle los datos bancarios a una app de terceros.",
      decisiones: [
        "Todo corre en casa: Gmail en solo lectura, base SQLite cifrada e IA local con Ollama.",
        "No confiar en cualquier correo: valida SPF, DKIM y DMARC y solo abre remitentes de una lista blanca.",
        "Un parser por banco y la IA solo de respaldo; su resultado se valida (el monto tiene que aparecer en el correo)."
      ],
      cifras: [["503", "pruebas automatizadas"], ["10", "fases documentadas"], ["0", "datos en la nube"]],
      resultado: "Se instala con Docker en un equipo propio. Cada fase documenta sus decisiones y los errores que se corrigieron."
    },
    tecnologias: [".NET 10", "C#", "React", "TypeScript", "Ollama", "SQLite", "Docker"],
    lenguajes: { "C#": 1044660, TypeScript: 157242, PowerShell: 2314, Dockerfile: 1872, Shell: 1293, HTML: 371, CSS: 199 },
    commits: 18,
    captura: "assets/proyectos/finanzas.jpg",
    enlaces: { demo: "https://erickcolvin.github.io/finanzas-preview/" },
    en: {
      rol: "End-to-end design and development",
      resumen: "Self-hosted app that turns bank notification emails into a dashboard. No financial data ever leaves the machine.",
      puntos: [
        "Reads Gmail read-only (OAuth) and checks SPF, DKIM and DMARC before trusting an email.",
        "A versioned parser per bank, with a local AI (Ollama) fallback and rule + LLM categorization.",
        "Flags recurring charges, memberships that raise their price and possible fraud.",
        "Telegram alerts with buttons to confirm or re-categorize each transaction."
      ],
      nota: "The demo uses made-up transactions (in Spanish): filter, edit and export freely; changes reset on reload.",
      flujo: ["Gmail (read-only)", "Per-bank parsers", "Local AI", "Encrypted SQLite", "Telegram"],
      caso: {
        reto: "Know where the money goes without logging every expense by hand and without handing bank data to a third-party app.",
        decisiones: [
          "Everything runs at home: read-only Gmail, an encrypted SQLite database and local AI with Ollama.",
          "Don't trust just any email: it checks SPF, DKIM and DMARC and only opens allow-listed senders.",
          "One parser per bank with AI only as a fallback, and its output is validated (the amount must appear in the email)."
        ],
        cifras: [["503", "automated tests"], ["10", "documented phases"], ["0", "data in the cloud"]],
        resultado: "Installs with Docker on your own machine. Every phase documents its decisions and the bugs that were fixed."
      }
    }
  },
  {
    id: "eugenia-merina",
    nombre: "Condominio Eugenia Merina",
    repo: "eugenia-merina-preview",
    inicio: "2026-10",
    periodo: "2026",
    rol: "Diseño y desarrollo del MVP",
    estado: "privado",
    icono: "edificio",
    categorias: ["fullstack"],
    resumen: "MVP para administrar un condominio de 306 casas, con perfiles de residente, administración y portería.",
    puntos: [
      "Emisión del gasto común por alícuota, importación del padrón, multas, convenios de pago y asambleas con voto en línea.",
      "Portería con encomiendas y visitas del día; los pagos con Mercado Pago son simulados.",
      "Cuentas por invitación con enlaces de un solo uso, recuperación de contraseña y 2FA (TOTP) para la administración.",
      "Auditoría encadenada por hash, con verificación de integridad y exportación a CSV."
    ],
    nota: "La demo usa datos ficticios y se puede cambiar de perfil desde la barra superior.",
    flujo: ["SPA con Vite", "API Express 5", "SQLite (node:sqlite)", "Auditoría con hash"],
    caso: {
      reto: "Administrar 306 casas implica cobros, multas, asambleas y portería, que suelen quedar repartidos entre planillas y mensajes.",
      decisiones: [
        "Un perfil por rol (residente, administración y portería): cada uno ve solo lo que necesita.",
        "Auditoría encadenada: cada cambio queda en un registro por hash que se puede verificar y exportar.",
        "Las reglas de negocio viven en un solo módulo que usan el servidor y la demo, así ambos se comportan igual."
      ],
      cifras: [["306", "casas modeladas"], ["3", "perfiles con permisos"], ["2FA", "para la administración"]],
      resultado: "MVP con datos ficticios, aún sin usarse en producción. Los pagos con Mercado Pago son simulados."
    },
    tecnologias: ["JavaScript", "Vite", "Express 5", "SQLite", "TOTP"],
    lenguajes: { JavaScript: 389553, CSS: 63602, HTML: 3796 },
    commits: 15,
    captura: "assets/proyectos/eugenia-merina.jpg",
    enlaces: { demo: "https://erickcolvin.github.io/eugenia-merina-preview/" },
    en: {
      rol: "MVP design and development",
      resumen: "MVP to manage a 306-home gated community, with resident, management and front-desk profiles.",
      puntos: [
        "Monthly fee billing by ownership share, owner-registry import, fines, payment plans and online voting at meetings.",
        "Front desk with parcels and the day's visitors; Mercado Pago payments are simulated.",
        "Invitation-based accounts with single-use links, password recovery and 2FA (TOTP) for management.",
        "Hash-chained audit trail with integrity checks and CSV export."
      ],
      nota: "The demo uses fictional data (in Spanish); switch profiles from the top bar.",
      flujo: ["Vite SPA", "Express 5 API", "SQLite (node:sqlite)", "Hash-chained audit"],
      caso: {
        reto: "Running 306 homes means billing, fines, meetings and a front desk, often scattered across spreadsheets and messages.",
        decisiones: [
          "One profile per role (resident, management, front desk): each one sees only what it needs.",
          "Chained audit: every change goes into a hash-linked log that can be verified and exported.",
          "Business rules live in a single module shared by the server and the demo, so both behave the same."
        ],
        cifras: [["306", "homes modeled"], ["3", "permission profiles"], ["2FA", "for management"]],
        resultado: "MVP with fictional data, not used in production yet. Mercado Pago payments are simulated."
      }
    }
  },
  {
    id: "rayo",
    nombre: "Rayo · Sitio de venta",
    repo: "rayo-web",
    inicio: "2026-10",
    periodo: "2026",
    rol: "Diseño y desarrollo del sitio",
    estado: "sitio",
    icono: "rayo",
    categorias: ["web"],
    resumen: "Sitio de venta de Rayo, un optimizador de FPS para Windows, en su propio dominio: rayofps.cl.",
    puntos: [
      "Publicado en su propio dominio, rayofps.cl, con Cloudflare Pages, en español, inglés y portugués.",
      "Navegación por pantallas con barra inferior, como una app; las animaciones respetan «reducir movimiento».",
      "Cifras tomadas del repositorio del producto: 86 optimizaciones y configuraciones para 35 juegos.",
      "Compra en una ventana: Mercado Pago o transferencia, y la licencia llega por un ticket de Discord."
    ],
    flujo: ["Repo del producto", "Sitio por pantallas", "Descarga gratis", "Mercado Pago o transferencia", "Licencia por Discord"],
    caso: {
      reto: "Explicar qué hace un optimizador que se instala en el PC, dar confianza y venderlo sin montar un servidor de pagos.",
      decisiones: [
        "Las cifras salen del repositorio del producto, no de un resumen: así la página no promete de más.",
        "Compra sin backend: links de pago de Mercado Pago o transferencia, y una planilla de Google Sheets (Apps Script) que registra los pedidos.",
        "Contra el spam: tokens HMAC de un solo uso, tiempo mínimo de llenado y límite de intentos."
      ],
      cifras: [["86", "optimizaciones explicadas"], ["35", "juegos con configuración"], ["0", "servidores que mantener"]],
      resultado: "En línea en rayofps.cl, con planes Pro y Elite: pago único en 2026 y suscripción mensual desde 2027. Las licencias se entregan a mano por un ticket de Discord."
    },
    tecnologias: ["HTML", "CSS", "JavaScript", "Apps Script", "Cloudflare Pages"],
    lenguajes: { HTML: 328189, CSS: 73806, JavaScript: 63546 },
    commits: 143,
    captura: "assets/proyectos/rayo.jpg",
    enlaces: { demo: "https://rayofps.cl/" },
    en: {
      rol: "Site design and development",
      nombre: "Rayo · Sales site",
      resumen: "Sales site for Rayo, an FPS optimizer for Windows, on its own domain: rayofps.cl.",
      puntos: [
        "Live on its own domain, rayofps.cl, on Cloudflare Pages, in Spanish, English and Portuguese.",
        "Screen-by-screen navigation with a bottom bar, like an app; animations respect “reduce motion”.",
        "Figures pulled from the product's repository: 86 optimizations and configs for 35 games.",
        "Checkout in one window: Mercado Pago or bank transfer, and the license arrives through a Discord ticket."
      ],
      flujo: ["Product repo", "Screen-based site", "Free download", "Mercado Pago or transfer", "License via Discord"],
      caso: {
        reto: "Explain what an optimizer you install on your PC does, earn trust and sell it without running a payment server.",
        decisiones: [
          "Figures come from the product's repository, not from a summary, so the page never over-promises.",
          "No backend: Mercado Pago payment links or bank transfer, plus a Google Sheets log (Apps Script) that records orders.",
          "Against spam: single-use HMAC tokens, a minimum fill time and rate limits."
        ],
        cifras: [["86", "optimizations explained"], ["35", "game configs"], ["0", "servers to maintain"]],
        resultado: "Live at rayofps.cl, with Pro and Elite plans: one-time payment in 2026, monthly subscription from 2027. License keys are delivered by hand through a Discord ticket."
      }
    }
  }
];
