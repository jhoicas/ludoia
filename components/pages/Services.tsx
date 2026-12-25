import Link from "next/link";
import type { Service } from "@/content/services";
import { href, type Lang } from "@/lib/routes";
import { whatsapp } from "@/lib/site";
import { bookingHref } from "../Shell";
import { TechStack } from "../TechStack";
import { Bullets, Closing, PageHead, ServiceList } from "../ui";

const COPY = {
  es: {
    h1: "Dinos qué te frena. Tenemos un servicio para eso.",
    lead: "Desde aclarar una idea hasta mantener un sistema que ya existe. Elige el problema que reconozcas.",
    closing: "¿No sabes cuál es el tuyo? Cuéntanos en quince minutos.", talk: "Hablar por WhatsApp",
    get: "Lo que recibes", fit: "Tiene sentido si", model: "Cómo se contrata", faq: "Preguntas frecuentes", all: "Todos los servicios",
    wa: (n: string) => `Hola, me interesa el servicio de ${n} que vi en ludoia.com.`,
    detail: "Cuéntanos tu caso y te decimos si podemos ayudar.",
  },
  en: {
    h1: "Tell us what’s slowing you down. There’s a service for it.",
    lead: "From clarifying an idea to looking after a system you already have. Pick the problem you recognize.",
    closing: "Not sure which one is yours? Tell us in fifteen minutes.", talk: "Book a call",
    get: "What you get", fit: "It makes sense if", model: "How it’s contracted", faq: "Common questions", all: "All services",
    wa: () => "",
    detail: "Tell us your situation and we’ll say whether we can help.",
  },
};

export function Services({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <>
      <PageHead title={t.h1} lead={t.lead} />
      <div className="on-light wrap py-16 sm:py-24"><ServiceList lang={lang} /></div>
      <TechStack lang={lang} />
      <Closing lang={lang} title={t.closing} action={t.talk} external={lang === "es"}
        to={lang === "es" ? whatsapp("Hola, vengo de ludoia.com y no sé qué servicio necesito.") : bookingHref(lang)} />
    </>
  );
}

export function ServicePage({ s, lang }: { s: Service; lang: Lang }) {
  const t = COPY[lang];
  return (
    <>
      <PageHead title={s.title[lang]} lead={s.description[lang]} />
      <div className="on-light wrap grid gap-16 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
        <div className="space-y-14">
          <div className="space-y-5 text-xl">{s.intro[lang].map((p) => <p key={p}>{p}</p>)}</div>
          <section><h2 className="mb-6 text-3xl">{t.get}</h2><Bullets items={s.deliverables[lang]} /></section>
          <section>
            <h2 className="mb-6 text-3xl">{t.faq}</h2>
            <dl className="space-y-7">{s.faq.map((f) => <div key={f.q.es}><dt className="text-xl font-semibold">{f.q[lang]}</dt><dd className="mt-2">{f.a[lang]}</dd></div>)}</dl>
          </section>
        </div>
        <aside className="h-fit space-y-9 rounded-2xl bg-cream p-7 sm:p-9">
          <section><h2 className="mb-5 text-2xl">{t.fit}</h2><Bullets items={s.fit[lang]} /></section>
          <section><h2 className="mb-3 text-2xl">{t.model}</h2><p>{s.model[lang]}</p></section>
          <Link href={href(lang, "services")} className="link inline-block py-1">{t.all}</Link>
        </aside>
      </div>
      <Closing lang={lang} title={t.detail} action={t.talk} external={lang === "es"}
        to={lang === "es" ? whatsapp(t.wa(s.name.es.toLowerCase())) : bookingHref(lang)} />
    </>
  );
}
