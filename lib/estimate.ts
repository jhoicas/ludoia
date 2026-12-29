import type { Lang } from "./routes";

export const TIERS = {
  informational: { usd: [1500, 3500], weeks: [1, 3] },
  mvp: { usd: [4500, 10000], weeks: [3, 6] },
  platform: { usd: [11000, 25000], weeks: [6, 12] },
  enterprise: { usd: [28000, 70000], weeks: [12, 24] },
} as const;

export type Tier = keyof typeof TIERS;
const ORDER: Tier[] = ["informational", "mvp", "platform", "enterprise"];

/** Tasa fija de referencia para mostrar pesos. No es la TRM del día. */
export const COP_PER_USD = 4000;

export type Estimate = {
  tier: Tier | "unclear";
  usd: [number, number];
  weeks: [number, number];
  /** true cuando el proyecto puede superar el máximo mostrado */
  openEnded: boolean;
  summary: string;
  questions: string[];
  source: "ai" | "rules";
};

const normalize = (s: string) =>
  ` ${s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9$]+/g, " ")} `;

// Prefijos: " hospital" cubre hospital, hospitales y hospitalario.
const hits = (text: string, stems: string[]) => stems.filter((s) => text.includes(` ${s}`)).length;

const CRITICAL = [
  "hospital", "historia clinica", "historias clinicas", "medical record", "ehr", "emr", "hipaa",
  "banco", "bancari", "bank", "asegurador", "insurance", "fintech", "alta disponibilidad",
  "high availability", "microservicio", "microservice", "concurren", "tiempo real", "real time",
  "multi tenant", "multitenant", "multiempresa", "millon", "million", "erp",
];
const BUSINESS = [
  "tienda", "ecommerce", "e commerce", "marketplace", "pago", "payment", "pasarela", "crm",
  "inventario", "inventory", "factura", "invoic", "dashboard", "panel", "reporte", "report",
  "integra", "app movil", "mobile app", "laboratorio", "clinica", "clinic", "logistic", "nomina",
  "payroll", "sucursal", "sede", "branch", "bodega", "warehouse", "despacho", "contab", "accounting",
];
const BASIC_SYSTEM = [
  "sistema", "system", "software", "plataforma", "platform", "aplicacion", "app", "login", "usuario",
  "user", "rol", "registro", "agenda", "reserva", "booking", "turno", "cita", "appointment", "cliente",
  "gestion", "gestionar", "manage", "automatiz", "automat", "portal", "base de datos", "database", "catalogo",
];
const INFORMATIONAL = [
  "landing", "blog", "sitio web", "pagina web", "website", "web page", "sitio informativ",
  "pagina informativ", "portafolio", "portfolio", "mostrar informacion", "brochure",
];

/** Clasifica por reglas. Devuelve "unclear" si no hay señales, nunca el nivel más barato por descarte. */
export function classify(description: string): Tier | "unclear" {
  const t = normalize(description);
  const critical = hits(t, CRITICAL);
  const business = hits(t, BUSINESS);
  const system = hits(t, BASIC_SYSTEM);
  const info = hits(t, INFORMATIONAL);
  const sites = Number(t.match(/ (\d+) (?:sedes|sucursales|tiendas|clinicas|bodegas|locations|branches|sites|stores|clinics|warehouses) /)?.[1] ?? 0);

  // "Página web para un hospital" sí es informativa; "sistema para un hospital" no.
  if (info > 0 && business === 0 && system === 0 && sites < 2) return "informational";
  if (critical >= 2 || sites >= 5 || (critical >= 1 && business + system >= 1)) return "enterprise";
  if (critical >= 1 || business >= 2 || sites >= 2) return "platform";
  if (business === 1 && system >= 1) return "platform";
  if (business === 1 || system >= 1) return "mvp";
  return "unclear";
}

const COPY: Record<Lang, Record<Tier | "unclear", string> & { questions: string[] }> = {
  es: {
    informational: "Parece un sitio informativo: páginas de contenido sin usuarios ni procesos detrás.",
    mvp: "Parece una primera versión de un sistema: usuarios, registros y uno o dos procesos principales.",
    platform: "Parece una plataforma de operación: varios procesos conectados, reportes o integraciones con otros sistemas.",
    enterprise: "Parece un sistema crítico: varias sedes o áreas, datos sensibles o una operación que no puede detenerse. Conviene construirlo por fases.",
    unclear: "Con esta descripción no alcanzamos a ubicar el tamaño del proyecto, así que el rango es amplio. Cuéntanos quién lo usaría y qué proceso resuelve para afinarlo.",
    questions: [
      "¿Cuántas personas lo usarían y con qué roles?",
      "¿Con qué sistemas actuales debe conectarse?",
      "¿Hay datos históricos que migrar?",
    ],
  },
  en: {
    informational: "This looks like an informational site: content pages with no users or processes behind them.",
    mvp: "This looks like the first version of a system: users, records and one or two core processes.",
    platform: "This looks like an operations platform: several connected processes, reporting or integrations with other systems.",
    enterprise: "This looks like a critical system: several sites or departments, sensitive data, or an operation that can't stop. It should be built in phases.",
    unclear: "This description isn't enough to size the project, so the range is wide. Tell us who would use it and which process it handles to narrow it down.",
    questions: [
      "How many people would use it, and in what roles?",
      "Which existing systems does it need to connect to?",
      "Is there historical data to migrate?",
    ],
  },
};

export function estimateByRules(description: string, lang: Lang): Estimate {
  const tier = classify(description);
  const usd: [number, number] =
    tier === "unclear" ? [TIERS.mvp.usd[0], TIERS.platform.usd[1]] : [...TIERS[tier].usd];
  const weeks: [number, number] =
    tier === "unclear" ? [TIERS.mvp.weeks[0], TIERS.platform.weeks[1]] : [...TIERS[tier].weeks];
  return {
    tier, usd, weeks,
    openEnded: tier === "enterprise",
    summary: COPY[lang][tier],
    questions: COPY[lang].questions,
    source: "rules",
  };
}

export type AiProposal = {
  tier: Tier;
  lowUSD: number;
  highUSD: number;
  lowWeeks: number;
  highWeeks: number;
  summary: string;
  questions: string[];
};

const clamp = (n: number, [lo, hi]: readonly [number, number]) =>
  Math.min(hi, Math.max(lo, Number.isFinite(n) ? n : lo));

function range(low: number, high: number, bounds: readonly [number, number], step: number): [number, number] {
  let lo = clamp(Math.min(low, high), bounds);
  let hi = clamp(Math.max(low, high), bounds);
  // Un rango demasiado angosto se lee como cifra exacta: mínimo 30 % de amplitud.
  if (hi < lo * 1.3) {
    hi = Math.min(bounds[1], lo * 1.3);
    if (hi < lo * 1.3) lo = Math.max(bounds[0], hi / 1.3);
  }
  return [Math.floor(lo / step) * step, Math.ceil(hi / step) * step];
}

/** Convierte la propuesta de la IA en un rango válido. La IA nunca fija precios fuera de los niveles. */
export function estimateFromAi(ai: AiProposal, description: string, lang: Lang): Estimate {
  const ruled = classify(description);
  // Red de seguridad: si la IA dice "informativo" y las reglas ven un sistema, mandan las reglas.
  if (ai.tier === "informational" && ruled !== "unclear" && ORDER.indexOf(ruled) > 0) {
    return estimateByRules(description, lang);
  }
  const t = TIERS[ai.tier];
  return {
    tier: ai.tier,
    usd: range(ai.lowUSD, ai.highUSD, t.usd, 500),
    weeks: range(ai.lowWeeks, ai.highWeeks, t.weeks, 1),
    openEnded: ai.tier === "enterprise",
    summary: ai.summary,
    questions: ai.questions.slice(0, 3),
    source: "ai",
  };
}
