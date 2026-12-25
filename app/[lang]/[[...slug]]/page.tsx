import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { About, Security } from "@/components/pages/Company";
import { CasePage, Cases } from "@/components/pages/Cases";
import { Home } from "@/components/pages/Home";
import { ServicePage, Services } from "@/components/pages/Services";
import { ArticlePage, Contact, EstimatorPage, Legal, Resources } from "@/components/pages/Tools";
import { Shell } from "@/components/Shell";
import { ARTICLES } from "@/content/articles";
import { CASES } from "@/content/cases";
import { SERVICES } from "@/content/services";
import { findRoute, LANGS, ROUTES, type Lang, type PageKey, type Route } from "@/lib/routes";
import { byId, jsonLd, metadataFor } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; slug?: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  LANGS.flatMap((lang) => ROUTES.map((r) => ({ lang, slug: r.slugs[lang] ? r.slugs[lang].split("/") : [] })));

async function resolve(params: Props["params"]) {
  const { lang, slug } = await params;
  const route = LANGS.includes(lang as Lang) ? findRoute(lang as Lang, slug) : undefined;
  if (!route) notFound();
  return { lang: lang as Lang, route };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, route } = await resolve(params);
  return metadataFor(route, lang);
}

const PAGES: Record<PageKey, (lang: Lang) => ReactNode> = {
  home: (lang) => <Home lang={lang} />,
  services: (lang) => <Services lang={lang} />,
  cases: (lang) => <Cases lang={lang} />,
  about: (lang) => <About lang={lang} />,
  security: (lang) => <Security lang={lang} />,
  estimator: (lang) => <EstimatorPage lang={lang} />,
  resources: (lang) => <Resources lang={lang} />,
  contact: (lang) => <Contact lang={lang} />,
  privacy: (lang) => <Legal lang={lang} doc="privacy" />,
  terms: (lang) => <Legal lang={lang} doc="terms" />,
};

function body(route: Route, lang: Lang) {
  switch (route.type) {
    case "page": return PAGES[route.key](lang);
    case "service": return <ServicePage s={byId(SERVICES, route.id)} lang={lang} />;
    case "case": return <CasePage c={byId(CASES, route.id)} lang={lang} />;
    case "article": return <ArticlePage a={byId(ARTICLES, route.id)} lang={lang} />;
  }
}

export default async function Page({ params }: Props) {
  const { lang, route } = await resolve(params);
  return (
    <Shell lang={lang} route={route}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(route, lang)).replace(/</g, "\\u003c") }} />
      {body(route, lang)}
    </Shell>
  );
}
