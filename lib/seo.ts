import type { Metadata } from "next";
import { ARTICLES } from "@/content/articles";
import { CASES } from "@/content/cases";
import { META } from "@/content/pages";
import { SERVICES } from "@/content/services";
import { href, LANGS, pathOf, type Lang, type Route } from "./routes";
import { EMAIL, SITE_URL, WHATSAPP_NUMBER } from "./site";

export const byId = <T extends { id: string }>(items: T[], id: string) => items.find((i) => i.id === id)!;

export function describe(route: Route, lang: Lang): { title: string; description: string; name: string } {
  const from = (x: { title: Record<Lang, string>; description: Record<Lang, string> }, name?: string) =>
    ({ title: x.title[lang], description: x.description[lang], name: name ?? x.title[lang] });
  switch (route.type) {
    case "page": return from(META[route.key], META[route.key].title[lang].split(" | ")[0]);
    case "service": { const s = byId(SERVICES, route.id); return from(s, s.name[lang]); }
    case "case": { const c = byId(CASES, route.id); return from({ title: c.title, description: c.summary }, c.name); }
    case "article": return from(byId(ARTICLES, route.id));
  }
}

/** Una sola fuente para hreflang en <head> y en el sitemap. x-default: versión internacional en inglés. */
export const alternates = (route: Route) => ({
  ...Object.fromEntries(LANGS.map((l) => [l, SITE_URL + pathOf(route, l)])),
  "x-default": SITE_URL + pathOf(route, "en"),
});

export function metadataFor(route: Route, lang: Lang): Metadata {
  const { title, description } = describe(route, lang);
  const url = SITE_URL + pathOf(route, lang);
  const images = [{ url: `${SITE_URL}/og-${lang}.png`, width: 1200, height: 630, alt: describe(route, lang).title }];
  return {
    title, description,
    alternates: { canonical: url, languages: alternates(route) },
    openGraph: {
      title, description, url, images, siteName: "Ludoia",
      type: route.type === "article" ? "article" : "website",
      locale: lang === "es" ? "es_CO" : "en_US",
      alternateLocale: lang === "es" ? "en_US" : "es_CO",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const PARENT = { service: "services", case: "cases", article: "resources" } as const;

export function jsonLd(route: Route, lang: Lang) {
  const { name, description } = describe(route, lang);
  const url = SITE_URL + pathOf(route, lang);
  const org = { "@id": `${SITE_URL}/#organization` };
  const graph: object[] = [{
    "@type": "Organization", ...org, name: "Ludoia", url: SITE_URL, logo: `${SITE_URL}/apple-icon.png`, email: EMAIL,
    telephone: `+${WHATSAPP_NUMBER}`, address: { "@type": "PostalAddress", addressCountry: "CO" },
  }];
  if (route.type === "page" && route.key === "home") {
    graph.push({ "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Ludoia", publisher: org, inLanguage: LANGS });
  }
  if (route.type === "service") {
    graph.push({ "@type": "Service", name, description, url, provider: org, serviceType: name });
  }
  if (route.type === "article") {
    const a = byId(ARTICLES, route.id);
    graph.push({ "@type": "Article", headline: name, description, url, mainEntityOfPage: url, inLanguage: lang, datePublished: a.published, author: org, publisher: org, image: `${SITE_URL}/og-${lang}.png` });
  }
  if (route.type !== "page") {
    const parent = PARENT[route.type];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Ludoia", item: SITE_URL + href(lang, "home") },
        { name: META[parent].title[lang].split(" | ")[0], item: SITE_URL + href(lang, parent) },
        { name, item: url },
      ].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
