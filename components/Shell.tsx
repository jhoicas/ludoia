import Link from "next/link";
import type { ReactNode } from "react";
import { href, pathOf, type Lang, type PageKey, type Route } from "@/lib/routes";
import { BOOKING_URL, EMAIL, WHATSAPP_DISPLAY, WHATSAPP_GREETING, whatsapp } from "@/lib/site";
import { Logo } from "./Logo";

const NAV: PageKey[] = ["services", "cases", "about", "security", "resources"];
const COPY = {
  es: {
    skip: "Saltar al contenido", menu: "Menú", nav: "Principal", quote: "Cotizar proyecto", other: "English", otherLang: "en" as Lang,
    services: "Servicios", cases: "Casos", about: "Nosotros", security: "Seguridad", resources: "Recursos",
    estimator: "Cotizador", contact: "Contacto", privacy: "Tratamiento de datos", terms: "Términos",
    tagline: "Ingeniería de software a la medida, desde Colombia para el mundo.", float: "Escríbenos por WhatsApp",
  },
  en: {
    skip: "Skip to content", menu: "Menu", nav: "Main", quote: "Get an estimate", other: "Español", otherLang: "es" as Lang,
    services: "Services", cases: "Case studies", about: "About", security: "Trust", resources: "Insights",
    estimator: "Estimator", contact: "Book a call", privacy: "Privacy", terms: "Terms",
    tagline: "Custom software engineering from Colombia, in your working hours.", float: "Book a call",
  },
};

/** Destino de "agendar": el calendario si está configurado; si no, el formulario de llamada. */
export const bookingHref = (lang: Lang) => BOOKING_URL || href(lang, "contact");

export function Shell({ lang, route, children }: { lang: Lang; route: Route; children: ReactNode }) {
  const t = COPY[lang];
  const label = (k: PageKey) => t[k as keyof typeof t] as string;
  const isContact = route.type === "page" && route.key === "contact";
  const Switch = ({ className = "" }) => (
    <Link href={pathOf(route, t.otherLang)} hrefLang={t.otherLang} lang={t.otherLang} className={className}>{t.other}</Link>
  );

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-lg focus:bg-saffron focus:px-4 focus:py-2 focus:font-semibold">{t.skip}</a>
      <header className="on-light sticky top-0 z-40 bg-cream-light/95 backdrop-blur-sm">
        <div className="wrap flex h-[4.5rem] items-center gap-6">
          <Link href={href(lang, "home")} className="mr-auto flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight" aria-label="Ludoia">
            <Logo className="h-10" />Ludoia
          </Link>
          <nav aria-label={t.nav} className="hidden items-center gap-6 lg:flex">
            {NAV.map((k) => <Link key={k} href={href(lang, k)} className="py-2 hover:underline hover:decoration-saffron hover:decoration-[3px] hover:underline-offset-8">{label(k)}</Link>)}
          </nav>
          <Switch className="hidden py-2 font-semibold lg:block" />
          <Link href={href(lang, "estimator")} className="btn-navy hidden !min-h-[2.75rem] !px-5 !py-2 sm:inline-flex">{t.quote}</Link>
          <details className="group lg:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center rounded-lg px-3 font-semibold [&::-webkit-details-marker]:hidden">{t.menu}</summary>
            <nav aria-label={t.menu} className="absolute inset-x-0 top-full flex flex-col bg-cream-light px-5 pb-6 shadow-xl sm:px-8">
              {[...NAV, "estimator" as const, "contact" as const].map((k) => <Link key={k} href={href(lang, k)} className="border-b border-navy/10 py-3.5 font-display text-xl font-semibold">{label(k)}</Link>)}
              <Switch className="py-3.5 font-semibold" />
            </nav>
          </details>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="bg-navy-deep text-cream">
        <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Logo className="h-14" accent />
            <p className="mt-5 max-w-[18rem] text-cream/80">{t.tagline}</p>
          </div>
          {([["services", "cases", "resources", "estimator"], ["about", "security", "privacy", "terms"]] as PageKey[][]).map((g) => (
            <ul key={g[0]} className="space-y-1">{g.map((k) => <li key={k}><Link href={href(lang, k)} className="inline-block py-1.5 hover:underline">{label(k)}</Link></li>)}</ul>
          ))}
          <ul className="space-y-1">
            <li><a href={`mailto:${EMAIL}`} className="inline-block py-1.5 hover:underline">{EMAIL}</a></li>
            <li><a href={whatsapp(WHATSAPP_GREETING[lang])} className="inline-block py-1.5 hover:underline">WhatsApp {WHATSAPP_DISPLAY}</a></li>
            <li><Switch className="inline-block py-1.5 hover:underline" /></li>
          </ul>
        </div>
        <p className="wrap pb-24 text-base text-cream/70">© {new Date().getFullYear()} Ludoia</p>
      </footer>

      {!(lang === "en" && isContact) && (
        <aside aria-label={t.contact}><a href={lang === "es" ? whatsapp(WHATSAPP_GREETING.es) : bookingHref("en")} {...(lang === "es" && { target: "_blank", rel: "noopener" })}
          className="on-light fixed bottom-4 right-4 z-30 inline-flex min-h-[3.25rem] items-center gap-2.5 rounded-2xl border-2 border-navy bg-saffron px-5 font-semibold text-navy shadow-lg hover:bg-saffron-dark">
          {lang === "es" && <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-1.7 0-5.3-1.7-7.3-5-1.3-2.2-.6-3.8.2-4.5.4-.4 1.1-.3 1.3.1l.8 1.8c.1.3 0 .6-.7 1.4.8 1.5 2 2.5 3.5 3.1.700-.8 1-1.2 1.4-1l1.9.9c.6.3.8.6.7 2Z" /></svg>}
          {lang === "es" ? <><span className="sr-only sm:not-sr-only">{t.float}</span><span aria-hidden="true" className="sm:hidden">WhatsApp</span></> : t.float}
        </a></aside>
      )}
    </>
  );
}
