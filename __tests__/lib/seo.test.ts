import { readFileSync } from "node:fs";
import sitemap from "@/app/sitemap";
import { overlaps } from "@/components/HeroPanel";
import { ARTICLES } from "@/content/articles";
import { findRoute, LANGS, pathOf, ROUTES } from "@/lib/routes";
import { describe as seo, jsonLd, metadataFor } from "@/lib/seo";

const urls = new Set(ROUTES.flatMap((r) => LANGS.map((l) => `https://ludoia.com${pathOf(r, l)}`)));

it("no hay URLs repetidas", () => expect(urls.size).toBe(ROUTES.length * 2));

it("cada página es su propia canónica y su hreflang tiene enlace de retorno", () => {
  for (const route of ROUTES) {
    const [es, en] = LANGS.map((l) => metadataFor(route, l).alternates!);
    expect(es.canonical).toBe(es.languages!.es);
    expect(en.canonical).toBe(en.languages!.en);
    expect(es.languages).toEqual(en.languages);
  }
});

it("títulos y descripciones son únicos por idioma y caben en resultados de búsqueda", () => {
  for (const lang of LANGS) {
    const all = ROUTES.map((r) => seo(r, lang));
    expect(new Set(all.map((x) => x.title)).size).toBe(all.length);
    expect(new Set(all.map((x) => x.description)).size).toBe(all.length);
    for (const x of all) {
      expect({ t: x.title, ok: x.title.length <= 65 }).toEqual({ t: x.title, ok: true });
      expect({ d: x.description, ok: x.description.length <= 165 }).toEqual({ d: x.description, ok: true });
    }
  }
});

it("el sitemap declara todas las páginas", () => {
  expect(new Set(sitemap().map((e) => e.url))).toEqual(urls);
});

it("los enlaces internos de artículos y llms.txt existen", () => {
  const inArticles = ARTICLES.flatMap((a) => LANGS.flatMap((l) => [...a.body[l].matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1])));
  const inLlms = [...readFileSync("public/llms.txt", "utf8").matchAll(/\]\(https:\/\/ludoia\.com([^)]*)\)/g)].map((m) => m[1]);
  expect(inArticles.length).toBeGreaterThan(3);
  for (const p of [...inArticles, ...inLlms]) {
    const [, lang, ...slug] = p.split("/");
    expect({ p, found: !!findRoute(lang as "es", slug) }).toEqual({ p, found: true });
  }
});

it("los datos estructurados son JSON válido con migas en páginas internas", () => {
  const route = ROUTES.find((r) => r.type === "article")!;
  expect(JSON.stringify(jsonLd(route, "es"))).toContain("BreadcrumbList");
});

it("cuenta bien las horas compartidas", () => {
  const count = (offset: number) => [9, 10, 11, 12, 13, 14, 15, 16].filter((h) => overlaps(h, offset)).length;
  expect([0, 1, 3, -5].map(count)).toEqual([8, 7, 5, 4]); // invierno: Nueva York, Chicago, San Francisco, Londres
});
