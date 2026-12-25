type T = { es: string; en: string };
type L = { es: string[]; en: string[] };

export type Service = {
  id: string;
  slug: T;
  name: T;
  /** El problema, en palabras del cliente. Es el titular en los listados. */
  problem: T;
  title: T;
  description: T;
  intro: L;
  deliverables: L;
  fit: L;
  model: T;
  faq: { q: T; a: T }[];
};

export const SERVICES: Service[] = [
  {
    id: "custom",
    slug: { es: "software-a-la-medida", en: "custom-software-development" },
    name: { es: "Software a la medida", en: "Custom software development" },
    problem: { es: "Un proceso clave vive en hojas de cálculo", en: "A core process lives in spreadsheets" },
    title: { es: "Desarrollo de software a la medida en Colombia", en: "Custom software development, nearshore from Colombia" },
    description: {
      es: "Aplicaciones web, portales y apps construidas alrededor de tu proceso. Entregas por etapas, código 100% tuyo y despliegue en tu propia nube.",
      en: "Web applications, portals and mobile apps built around your process. Staged delivery, code you own outright, deployed in your own cloud.",
    },
    intro: {
      es: [
        "Cuando el proceso que mueve el negocio depende de un archivo que solo una persona entiende, cada venta nueva agrega riesgo. Hay versiones cruzadas, datos copiados a mano y nadie sabe con certeza en qué va un pedido.",
        "Construimos el sistema que reemplaza ese archivo: con usuarios, permisos, historial de cambios y las reglas de tu operación, no las de un producto genérico.",
      ],
      en: [
        "When the process that runs the business depends on a file only one person understands, every new sale adds risk. Versions diverge, data gets retyped, and nobody can say for sure where an order stands.",
        "We build the system that replaces that file, with users, permissions, change history and the rules of your operation instead of a generic product's.",
      ],
    },
    deliverables: {
      es: ["Aplicación web, portal de clientes o app móvil, según lo que pida el proceso", "API documentada para conectar otros sistemas", "Código en tu repositorio desde la primera semana", "Pruebas automatizadas de los flujos principales", "Despliegue en tu cuenta de AWS o Azure y guía de operación"],
      en: ["Web application, customer portal or mobile app, depending on what the process needs", "Documented API to connect other systems", "Code in your repository from the first week", "Automated tests for the main flows", "Deployment to your AWS or Azure account, with an operations guide"],
    },
    fit: {
      es: ["El proceso te diferencia de la competencia y ningún producto lo cubre bien", "Pagas varias herramientas y aun así copias datos entre ellas", "Necesitas ser dueño del código"],
      en: ["The process sets you apart and no off-the-shelf product covers it well", "You pay for several tools and still copy data between them", "You need to own the code"],
    },
    model: { es: "Proyecto por entregas con criterios de aceptación, o equipo dedicado por meses.", en: "Milestone-based project with acceptance criteria, or a dedicated team by the month." },
    faq: [
      { q: { es: "¿Cuánto cuesta?", en: "How much does it cost?" }, a: { es: "Depende de cuántos procesos cubra y con qué se conecte. El cotizador te da un rango preliminar en un minuto, y el diagnóstico lo convierte en un alcance por etapas.", en: "It depends on how many processes it covers and what it connects to. The estimator gives you a preliminary range in a minute, and the diagnosis turns it into a staged scope." } },
      { q: { es: "¿Y si después quiero cambiar de proveedor?", en: "What if I want to change vendors later?" }, a: { es: "Puedes hacerlo. El código, los accesos y la documentación están en tus cuentas, así que otro equipo puede continuar sin pedirnos permiso.", en: "You can. The code, access and documentation live in your accounts, so another team can take over without asking us." } },
    ],
  },
  {
    id: "discovery",
    slug: { es: "consultoria-y-discovery", en: "product-discovery" },
    name: { es: "Consultoría y discovery", en: "Product discovery" },
    problem: { es: "Hay una idea, pero no un alcance claro", en: "There's an idea, but no clear scope" },
    title: { es: "Consultoría y discovery de software antes de programar", en: "Software discovery before you write code" },
    description: {
      es: "Definimos qué construir, en qué orden y cuánto cuesta antes de escribir código. Terminas con especificación, arquitectura y prototipo que son tuyos.",
      en: "We define what to build, in what order and at what cost before any code is written. You leave with a spec, architecture and prototype that are yours.",
    },
    intro: {
      es: [
        "Programar sin definir el alcance sale caro: se construye lo que alguien imaginó, no lo que los usuarios necesitan, y el presupuesto se va en rehacer.",
        "En un discovery hablamos con quienes viven el proceso, dibujamos cómo funciona hoy y acordamos qué entra en la primera versión y qué puede esperar.",
      ],
      en: [
        "Coding without a defined scope is expensive: you get what someone imagined rather than what users need, and the budget goes into rework.",
        "In discovery we talk to the people who live the process, map how it works today, and agree on what goes in the first version and what can wait.",
      ],
    },
    deliverables: {
      es: ["Mapa del proceso actual y de sus puntos de falla", "Especificación funcional priorizada", "Arquitectura propuesta, con las alternativas descartadas y por qué", "Prototipo navegable de los flujos principales", "Plan por fases con rangos de inversión"],
      en: ["Map of the current process and where it breaks", "Prioritized functional specification", "Proposed architecture, including the options we ruled out and why", "Clickable prototype of the main flows", "Phased plan with investment ranges"],
    },
    fit: {
      es: ["Vas a pedir presupuesto a varios proveedores y quieres que coticen lo mismo", "Hay desacuerdo interno sobre qué debe hacer el sistema", "Necesitas sustentar la inversión ante socios o una junta"],
      en: ["You'll ask several vendors for quotes and want them all pricing the same thing", "People inside the company disagree on what the system should do", "You need to justify the investment to partners or a board"],
    },
    model: { es: "Valor fijo, acordado antes de empezar. Puedes construir después con nosotros o con otro equipo.", en: "Fixed fee, agreed before we start. You can build afterwards with us or with another team." },
    faq: [
      { q: { es: "¿En qué se diferencia del diagnóstico de US$60?", en: "How is this different from the US$60 diagnosis?" }, a: { es: "El diagnóstico es una sesión con un documento corto: riesgos, arquitectura sugerida y rango. El discovery es un trabajo de varias sesiones que produce la especificación completa y un prototipo.", en: "The diagnosis is one session and a short document: risks, suggested architecture and a range. Discovery takes several sessions and produces the full specification and a prototype." } },
    ],
  },
  {
    id: "audit",
    slug: { es: "auditoria-de-arquitectura", en: "architecture-audit" },
    name: { es: "Auditoría de arquitectura", en: "Architecture audit" },
    problem: { es: "El sistema es lento, caro o nadie se atreve a tocarlo", en: "The system is slow, costly, or nobody dares touch it" },
    title: { es: "Auditoría de código y arquitectura de software", en: "Software architecture and code audit" },
    description: {
      es: "Revisión independiente de código, seguridad y costos de nube, con un plan de corrección ordenado por riesgo. También para due diligence técnica.",
      en: "An independent review of code, security and cloud costs, with a remediation plan ordered by risk. Also for technical due diligence.",
    },
    intro: {
      es: [
        "Un sistema que creció rápido acumula decisiones que nadie documentó. Se nota cuando cada cambio rompe otra cosa, cuando la factura de la nube sube sin explicación o cuando un comprador pide revisar la tecnología.",
        "Leemos el código, la infraestructura y la forma de trabajo, y te decimos en lenguaje claro qué es urgente, qué puede esperar y qué está bien como está.",
      ],
      en: [
        "A system that grew fast piles up decisions nobody wrote down. You notice when every change breaks something else, when the cloud bill climbs without explanation, or when a buyer asks to review the technology.",
        "We read the code, the infrastructure and the way the team works, and tell you in plain language what's urgent, what can wait and what is fine as it is.",
      ],
    },
    deliverables: {
      es: ["Informe ejecutivo para quien decide y detalle técnico para quien corrige", "Riesgos de seguridad con su gravedad y cómo corregirlos", "Revisión de costos en AWS o Azure", "Plan de corrección por prioridad y esfuerzo", "Sesión de preguntas con tu equipo"],
      en: ["Executive report for decision makers, technical detail for whoever fixes it", "Security risks, with severity and how to fix them", "AWS or Azure cost review", "Remediation plan by priority and effort", "Q&A session with your team"],
    },
    fit: {
      es: ["Vas a invertir en una empresa de software o a venderla", "Cambias de proveedor y quieres saber qué recibes", "Dudas entre corregir y volver a construir"],
      en: ["You're about to invest in, or sell, a software company", "You're changing vendors and want to know what you're getting", "You can't decide between fixing and rebuilding"],
    },
    model: { es: "Auditoría puntual con valor fijo, o acompañamiento mensual como CTO externo.", en: "One-off audit at a fixed fee, or monthly support as a fractional CTO." },
    faq: [
      { q: { es: "¿Necesitan acceso a producción?", en: "Do you need production access?" }, a: { es: "Casi nunca. Empezamos con acceso de lectura al repositorio y a la configuración, después de firmar un acuerdo de confidencialidad.", en: "Rarely. We start with read-only access to the repository and configuration, after signing an NDA." } },
    ],
  },
  {
    id: "modernization",
    slug: { es: "modernizacion-e-integraciones", en: "modernization-and-integrations" },
    name: { es: "Modernización e integraciones", en: "Modernization and integrations" },
    problem: { es: "Los sistemas no se hablan entre sí", en: "Your systems don't talk to each other" },
    title: { es: "Modernización de sistemas e integraciones por API", en: "Legacy modernization and API integrations" },
    description: {
      es: "Conectamos CRM, pagos, inventario y sistemas antiguos, y migramos por fases sin detener la operación.",
      en: "We connect CRM, payments, inventory and legacy systems, and migrate in phases without stopping operations.",
    },
    intro: {
      es: [
        "Si alguien en tu equipo exporta un archivo de un sistema para subirlo a otro, tienes una integración: solo que la hace una persona, todos los días, con riesgo de error.",
        "La reemplazamos por conexiones que se vigilan solas. Y cuando el sistema antiguo ya no da más, lo cambiamos por partes: lo nuevo convive con lo viejo hasta que cada módulo está probado.",
      ],
      en: [
        "If someone on your team exports a file from one system to upload it to another, you already have an integration. It just runs on a person, every day, with room for error.",
        "We replace it with monitored connections. And when the old system has reached its limit, we swap it piece by piece: new and old run side by side until each module is proven.",
      ],
    },
    deliverables: {
      es: ["Inventario de sistemas, datos y dependencias", "APIs e integraciones con reintentos, registro y alertas", "Migración de datos con validación contra el origen", "Plan de reversa en cada fase", "Documentación de cada conexión"],
      en: ["Inventory of systems, data and dependencies", "APIs and integrations with retries, logging and alerts", "Data migration validated against the source", "A rollback plan for every phase", "Documentation for each connection"],
    },
    fit: {
      es: ["Digitan el mismo dato en dos o más sistemas", "El proveedor del sistema actual ya no responde", "Quieres agregar pagos en línea o un portal sin cambiarlo todo"],
      en: ["The same data gets typed into two or more systems", "The current system's vendor no longer responds", "You want online payments or a portal without replacing everything"],
    },
    model: { es: "Proyecto por fases; cada una se acepta antes de pasar a la siguiente.", en: "Phased project; each phase is accepted before the next begins." },
    faq: [
      { q: { es: "¿Hay que parar la operación?", en: "Will operations have to stop?" }, a: { es: "El plan se diseña para que no. Los cambios definitivos se hacen en ventanas acordadas contigo y con una forma probada de volver atrás.", en: "The plan is designed so they don't. Final switchovers happen in windows agreed with you, with a tested way back." } },
    ],
  },
  {
    id: "cloud",
    slug: { es: "cloud-y-devops", en: "cloud-and-devops" },
    name: { es: "Cloud y DevOps", en: "Cloud and DevOps" },
    problem: { es: "Publicar un cambio da miedo", en: "Shipping a change is scary" },
    title: { es: "Servicios de cloud y DevOps en AWS y Azure", en: "Cloud and DevOps on AWS and Azure" },
    description: {
      es: "Despliegues automáticos, monitoreo, respaldos que sí se prueban y una factura de nube que se entiende.",
      en: "Automated deployments, monitoring, backups that actually get tested, and a cloud bill you can understand.",
    },
    intro: {
      es: [
        "Si publicar una versión exige trasnochar, o si te enteras de una caída porque llamó un cliente, el problema no es la gente: falta automatizar y vigilar.",
        "Dejamos la infraestructura escrita como código, los despliegues con un paso de reversa y alertas que llegan antes que la queja.",
      ],
      en: [
        "If releasing a version means a late night, or you learn about an outage because a customer called, the problem isn't your people. It's missing automation and monitoring.",
        "We put infrastructure in code, give deployments a one-step rollback, and set up alerts that arrive before the complaint.",
      ],
    },
    deliverables: {
      es: ["Infraestructura como código en tu repositorio", "Despliegue automático con pruebas previas y reversa", "Monitoreo, registros y alertas", "Respaldos con prueba de restauración documentada", "Revisión de permisos, secretos y costos"],
      en: ["Infrastructure as code in your repository", "Automated deployment with pre-checks and rollback", "Monitoring, logs and alerts", "Backups with a documented restore test", "Review of permissions, secrets and costs"],
    },
    fit: {
      es: ["Solo una persona sabe cómo se publica", "Hay respaldos, pero nadie ha probado restaurarlos", "La factura de la nube crece más rápido que el negocio"],
      en: ["Only one person knows how to deploy", "There are backups, but nobody has tested a restore", "The cloud bill grows faster than the business"],
    },
    model: { es: "Proyecto de implementación, con acompañamiento mensual opcional.", en: "Implementation project, with optional monthly support." },
    faq: [
      { q: { es: "¿Necesito Kubernetes?", en: "Do I need Kubernetes?" }, a: { es: "Probablemente no. La mayoría de las aplicaciones de empresa funcionan bien con algo más simple y barato de mantener. Lo recomendamos solo cuando la carga lo justifica.", en: "Probably not. Most business applications run well on something simpler and cheaper to maintain. We recommend it only when the load justifies it." } },
    ],
  },
  {
    id: "ai",
    slug: { es: "ia-aplicada", en: "applied-ai" },
    name: { es: "IA aplicada", en: "Applied AI" },
    problem: { es: "Tu equipo responde lo mismo todos los días", en: "Your team answers the same thing every day" },
    title: { es: "Inteligencia artificial aplicada a procesos de empresa", en: "Applied AI for business processes" },
    description: {
      es: "Asistentes, clasificación de documentos y automatización con IA, con un piloto medible antes de invertir en grande.",
      en: "Assistants, document classification and AI automation, with a measurable pilot before you invest at scale.",
    },
    intro: {
      es: [
        "La IA rinde en tareas repetitivas con lenguaje: responder preguntas frecuentes, leer facturas, clasificar solicitudes, resumir expedientes. Rinde poco cuando se instala sin definir qué error es aceptable.",
        "Empezamos con un piloto pequeño sobre tus casos reales. Medimos cuántos resuelve bien y qué pasa cuando se equivoca; con eso decides si vale la pena seguir.",
      ],
      en: [
        "AI pays off on repetitive language work: answering common questions, reading invoices, sorting requests, summarizing files. It pays off poorly when it's installed without defining which errors are acceptable.",
        "We start with a small pilot on your real cases. We measure how many it gets right and what happens when it's wrong, and you decide from there.",
      ],
    },
    deliverables: {
      es: ["Conjunto de casos reales para evaluar respuestas", "Asistente o flujo conectado a tus documentos y sistemas", "Paso a una persona cuando la IA no debe decidir", "Protección contra instrucciones maliciosas y fuga de datos", "Medición de calidad y costo por uso"],
      en: ["A set of real cases to evaluate answers against", "Assistant or workflow connected to your documents and systems", "Handoff to a person when AI shouldn't decide", "Protection against malicious prompts and data leaks", "Quality and per-use cost tracking"],
    },
    fit: {
      es: ["Hay volumen: decenas o cientos de casos parecidos por semana", "Existen ejemplos de cómo se resuelve bien", "Un error se puede detectar y corregir"],
      en: ["There's volume: dozens or hundreds of similar cases a week", "You have examples of good answers", "A mistake can be caught and corrected"],
    },
    model: { es: "Piloto con alcance fijo y, si los resultados lo justifican, proyecto por fases.", en: "Fixed-scope pilot and, if results justify it, a phased project." },
    faq: [
      { q: { es: "¿Mis datos entrenan el modelo?", en: "Will my data train the model?" }, a: { es: "Elegimos proveedores y planes cuyas condiciones comerciales no usan tus datos para entrenar, y lo dejamos por escrito antes de conectar información real.", en: "We choose vendors and plans whose commercial terms don't use your data for training, and we put that in writing before connecting real information." } },
    ],
  },
  {
    id: "support",
    slug: { es: "soporte-y-evolucion", en: "support-and-maintenance" },
    name: { es: "Soporte y evolución", en: "Support and maintenance" },
    problem: { es: "El sistema funciona, pero nadie lo cuida", en: "The system works, but nobody looks after it" },
    title: { es: "Soporte y mantenimiento de software en producción", en: "Support and maintenance for production software" },
    description: {
      es: "Correcciones, actualizaciones de seguridad y mejoras continuas, con tiempos de respuesta acordados. También para software hecho por otros.",
      en: "Fixes, security updates and continuous improvement with agreed response times. Also for software built by others.",
    },
    intro: {
      es: [
        "El software sin mantenimiento no se queda igual: se vuelve vulnerable, deja de ser compatible y pierde a quien lo entendía.",
        "Tomamos sistemas en producción, propios o de otro equipo, y los mantenemos al día con un ritmo mensual que puedes ajustar.",
      ],
      en: [
        "Unmaintained software doesn't stay the same. It becomes vulnerable, stops being compatible, and loses the people who understood it.",
        "We take on production systems, ours or another team's, and keep them current at a monthly pace you can adjust.",
      ],
    },
    deliverables: {
      es: ["Revisión inicial para conocer el sistema y sus riesgos", "Corrección de errores según prioridad acordada", "Actualizaciones de seguridad y dependencias", "Mejoras pequeñas cada mes", "Reporte mensual de lo hecho y lo pendiente"],
      en: ["Initial review to learn the system and its risks", "Bug fixes by agreed priority", "Security and dependency updates", "Small improvements every month", "Monthly report of what was done and what's pending"],
    },
    fit: {
      es: ["El desarrollador original ya no está disponible", "Necesitas tiempos de respuesta por escrito", "Quieres mejorar el sistema sin contratar un equipo interno"],
      en: ["The original developer is no longer available", "You need response times in writing", "You want to improve the system without hiring in-house"],
    },
    model: { es: "Bolsa mensual de horas con tiempos de respuesta definidos en el contrato.", en: "Monthly hours with response times defined in the contract." },
    faq: [
      { q: { es: "¿Reciben software hecho por otra empresa?", en: "Do you take on software built by another company?" }, a: { es: "Sí, después de una revisión inicial. Si el estado del código hace inviable mantenerlo, te lo decimos antes de firmar.", en: "Yes, after an initial review. If the state of the code makes maintenance unviable, we'll tell you before you sign." } },
    ],
  },
];
