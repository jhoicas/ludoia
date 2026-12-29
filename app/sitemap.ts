import type { MetadataRoute } from "next";
import { ARTICLES } from "@/content/articles";
import { LANGS, pathOf, ROUTES } from "@/lib/routes";
import { alternates } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((route) =>
    LANGS.map((lang) => ({
      url: SITE_URL + pathOf(route, lang),
      // Solo donde conocemos la fecha real de cambio: una fecha falsa le resta crédito al sitemap.
      ...(route.type === "article" && { lastModified: ARTICLES.find((a) => a.id === route.id)!.published }),
      alternates: { languages: alternates(route) },
    })),
  );
}
