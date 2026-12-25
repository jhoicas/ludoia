import { SERVICES } from "@/content/services";
import { CASES } from "@/content/cases";
import { ARTICLES } from "@/content/articles";

export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];

type Slugs = Record<Lang, string>;

export type PageKey =
  | "home" | "services" | "cases" | "about" | "security" | "estimator"
  | "resources" | "contact" | "privacy" | "terms";

const PAGES: Record<PageKey, Slugs> = {
  home: { es: "", en: "" },
  services: { es: "servicios", en: "services" },
  cases: { es: "casos", en: "case-studies" },
  about: { es: "nosotros", en: "about" },
  security: { es: "seguridad", en: "trust" },
  estimator: { es: "cotizador", en: "estimator" },
  resources: { es: "recursos", en: "insights" },
  contact: { es: "contacto", en: "book-a-call" },
  privacy: { es: "privacidad", en: "privacy" },
  terms: { es: "terminos", en: "terms" },
};

export type Route =
  | { type: "page"; key: PageKey; slugs: Slugs }
  | { type: "service" | "case" | "article"; id: string; slugs: Slugs };

const children = (
  type: "service" | "case" | "article",
  parent: PageKey,
  items: { id: string; slug: Slugs }[],
): Route[] =>
  items.map(({ id, slug }) => ({
    type, id,
    slugs: { es: `${PAGES[parent].es}/${slug.es}`, en: `${PAGES[parent].en}/${slug.en}` },
  }));

/** Todas las páginas del sitio. URL, hreflang, canónicas y sitemap salen de aquí. */
export const ROUTES: Route[] = [
  ...(Object.keys(PAGES) as PageKey[]).map((key): Route => ({ type: "page", key, slugs: PAGES[key] })),
  ...children("service", "services", SERVICES),
  ...children("case", "cases", CASES),
  ...children("article", "resources", ARTICLES),
];

export const pathOf = (route: Route, lang: Lang) => `/${lang}${route.slugs[lang] && `/${route.slugs[lang]}`}`;

export const findRoute = (lang: Lang, slug: string[] = []) =>
  ROUTES.find((r) => r.slugs[lang] === slug.join("/"));

/** Enlace interno: href("es", "services") o href("en", "cases", "agendador"). */
export function href(lang: Lang, key: PageKey, id?: string) {
  const route = ROUTES.find((r) =>
    id === undefined ? r.type === "page" && r.key === key : r.type !== "page" && r.id === id && r.slugs.es.startsWith(`${PAGES[key].es}/`),
  );
  if (!route) throw new Error(`Ruta inexistente: ${key} ${id ?? ""}`);
  return pathOf(route, lang);
}
