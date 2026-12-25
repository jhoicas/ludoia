import Link from "next/link";
import { CASES, type Case } from "@/content/cases";
import { href, type Lang } from "@/lib/routes";
import { whatsapp } from "@/lib/site";
import { bookingHref } from "../Shell";
import { CaseShot, Closing, PageHead } from "../ui";

const COPY = {
  es: {
    h1: "Software que puedes abrir y probar",
    lead: "Dos sistemas en producción con clientes reales y una demo nuestra. Contamos el reto, la solución y cómo operan hoy. Si no tenemos una cifra verificada, no la ponemos.",
    production: "En producción con clientes reales", demo: "Producto propio, en demostración", read: "Ver el caso", readDemo: "Conocer la demo",
    challenge: "El reto", solution: "La solución", modules: "Qué incluye", operation: { production: "Cómo opera hoy", demo: "Qué es y qué no es" },
    visit: (n: string) => `Abrir ${n}`, sector: "Sector", status: "Estado",
    closing: "¿Necesitas algo parecido, adaptado a tus procesos? Analicemos tu caso.", talk: "Hablar por WhatsApp",
    wa: (n: string) => `Hola, vi ${n} en ludoia.com y necesito algo parecido para mi empresa.`,
  },
  en: {
    h1: "Software you can open and try",
    lead: "Two systems in production with real customers, and one demo of our own. We cover the challenge, the solution and how each runs today. Where we don’t have a verified figure, we don’t print one.",
    production: "In production with real customers", demo: "Our own product, at the demo stage", read: "Read the case study", readDemo: "See the demo",
    challenge: "The challenge", solution: "The solution", modules: "What’s inside", operation: { production: "How it runs today", demo: "What it is and isn’t" },
    visit: (n: string) => `Open ${n}`, sector: "Sector", status: "Status",
    closing: "Need something similar, fitted to your processes? Let’s look at your case.", talk: "Book a call",
    wa: () => "",
  },
};

export function Cases({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <>
      <PageHead title={t.h1} lead={t.lead} />
      <div className="on-light wrap divide-y-2 divide-navy">
        {CASES.map((c) => (
          <article key={c.id} className="grid gap-8 py-16 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:py-20">
            <div>
              <h2 className="text-4xl sm:text-5xl">{c.name}</h2>
              <p className="mt-3 text-navy-soft">{t[c.status]}</p>
              <p className="mt-5 text-lg">{c.summary[lang]}</p>
              <Link href={href(lang, "cases", c.id)} className="link mt-6 inline-block py-1">{c.status === "demo" ? t.readDemo : t.read}<span className="sr-only">: {c.name}</span></Link>
            </div>
            {c.images.length ? <CaseShot c={c} lang={lang} /> : (
              <dl className="grid content-start gap-x-10 gap-y-6 sm:grid-cols-2">{c.modules.map((m) => <div key={m.name.es}><dt className="font-semibold">{m.name[lang]}</dt><dd className="mt-1 text-navy-soft">{m.text[lang]}</dd></div>)}</dl>
            )}
          </article>
        ))}
      </div>
      <Closing lang={lang} title={t.closing} action={t.talk} external={lang === "es"} to={lang === "es" ? whatsapp(t.wa("los casos")) : bookingHref(lang)} />
    </>
  );
}

export function CasePage({ c, lang }: { c: Case; lang: Lang }) {
  const t = COPY[lang];
  return (
    <>
      <PageHead title={c.title[lang]} lead={c.summary[lang]}>
        <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-5">
          <div><dt className="text-cream/75">{t.sector}</dt><dd className="text-lg font-semibold">{c.sector[lang]}</dd></div>
          <div><dt className="text-cream/75">{t.status}</dt><dd className="text-lg font-semibold">{t[c.status]}</dd></div>
        </dl>
        <a href={c.url} target="_blank" rel="noopener" className="btn-accent mt-9">{t.visit(c.name)}</a>
      </PageHead>
      <div className="on-light wrap space-y-20 py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <section><h2 className="mb-5 text-3xl">{t.challenge}</h2><div className="space-y-4 text-lg">{c.challenge[lang].map((p) => <p key={p}>{p}</p>)}</div></section>
          <section><h2 className="mb-5 text-3xl">{t.solution}</h2><div className="space-y-4 text-lg">{c.solution[lang].map((p) => <p key={p}>{p}</p>)}</div></section>
        </div>
        {c.images.length > 0 && <div className="mx-auto max-w-[56rem]"><CaseShot c={c} lang={lang} /></div>}
        <section>
          <h2 className="mb-8 text-3xl">{t.modules}</h2>
          <dl className="border-t-2 border-navy">{c.modules.map((m) => (
            <div key={m.name.es} className="grid gap-1 border-b border-navy/20 py-5 sm:grid-cols-[1fr_1.6fr] sm:gap-8"><dt className="font-display text-xl font-semibold">{m.name[lang]}</dt><dd>{m.text[lang]}</dd></div>
          ))}</dl>
        </section>
        <section className="rounded-2xl bg-cream p-7 sm:p-12"><h2 className="mb-4 text-3xl">{t.operation[c.status]}</h2><p className="max-w-[44rem] text-xl">{c.operation[lang]}</p></section>
      </div>
      <Closing lang={lang} title={t.closing} action={t.talk} external={lang === "es"} to={lang === "es" ? whatsapp(t.wa(c.name)) : bookingHref(lang)} />
    </>
  );
}
