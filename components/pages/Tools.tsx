import Link from "next/link";
import { ARTICLES, type Article } from "@/content/articles";
import { PRIVACY, TERMS } from "@/content/pages";
import { href, type Lang } from "@/lib/routes";
import { BOOKING_URL, EMAIL, WHATSAPP_DISPLAY, WHATSAPP_GREETING, whatsapp } from "@/lib/site";
import { Assistant } from "../Assistant";
import { Estimator } from "../Estimator";
import { LeadForm } from "../LeadForm";
import { Prose } from "../Prose";
import { bookingHref } from "../Shell";
import { Closing, PageHead } from "../ui";

const EST = {
  es: { h1: "¿Cuánto costaría tu software?", lead: "Descríbelo con tus palabras y recibe un rango de inversión y tiempo en un minuto. Gratis y sin dejar tus datos.",
    how: "Cómo se calcula", steps: ["Una IA lee tu descripción y la ubica en uno de cuatro niveles: sitio informativo, primera versión, plataforma o sistema crítico.", "El rango nunca se sale de los límites de ese nivel, que son los mismos que usan nuestros ingenieros.", "Si la IA no está disponible, usamos reglas generales y te lo decimos."],
    link: "Lee qué hace subir o bajar el precio" },
  en: { h1: "What would your software cost?", lead: "Describe it in your own words and get an investment and timeline range in a minute. Free, with no contact details.",
    how: "How it’s calculated", steps: ["An AI reads your description and places it in one of four tiers: informational site, first version, platform or critical system.", "The range never leaves that tier’s limits, which are the same ones our engineers use.", "If the AI isn’t available, we use general rules and tell you so."],
    link: "Read what drives the price up or down" },
};

export function EstimatorPage({ lang }: { lang: Lang }) {
  const t = EST[lang];
  return (
    <>
      <div className="bg-navy text-cream">
        <div className="wrap py-14 sm:py-20">
          <h1 className="h-page">{t.h1}</h1>
          <p className="mb-10 mt-6 max-w-[42rem] text-xl text-cream/85">{t.lead}</p>
          <Estimator lang={lang} privacyHref={href(lang, "privacy")} bookingHref={bookingHref(lang)} />
        </div>
      </div>
      <section className="on-light wrap grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <h2 className="h-section">{t.how}</h2>
        <div className="space-y-4 text-lg">{t.steps.map((s) => <p key={s}>{s}</p>)}<Link href={href(lang, "resources", "cost")} className="link inline-block py-1">{t.link}</Link></div>
      </section>
    </>
  );
}

const CONTACT = {
  es: { h1: "Hablemos de tu operación", lead: "Quince minutos, sin costo, para entender qué te pasa y decirte si podemos ayudar.", wa: "Escríbenos por WhatsApp", waText: "Es la forma más rápida de empezar.", form: "O pide que te llamemos", email: "También por correo:", cal: "" },
  en: { h1: "Talk to an engineer", lead: "Fifteen minutes, free, to understand your situation and tell you whether we can help. We’re on UTC-5.", wa: "Pick a time", waText: "Choose a slot that suits you on our calendar.", form: "Request a call", email: "Prefer email?", cal: "Open calendar" },
};

export function Contact({ lang }: { lang: Lang }) {
  const t = CONTACT[lang];
  const es = lang === "es";
  return (
    <>
      <PageHead title={t.h1} lead={t.lead}>
        {es && <a href={whatsapp(WHATSAPP_GREETING.es)} target="_blank" rel="noopener" className="btn-accent mt-9 text-lg">{t.wa}: {WHATSAPP_DISPLAY}</a>}
        {!es && BOOKING_URL && <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-accent mt-9 text-lg">{t.cal}</a>}
      </PageHead>
      <div className="on-light wrap grid gap-14 items-start py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <section>
          <h2 className="mb-7 text-3xl">{t.form}</h2>
          <LeadForm lang={lang} kind="call" privacyHref={href(lang, "privacy")} />
          <p className="mt-9">{t.email} <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a></p>
        </section>
        <Assistant lang={lang} humanHref={es ? whatsapp(WHATSAPP_GREETING.es) : BOOKING_URL || "#main"} />
      </div>
    </>
  );
}

const RES = {
  es: { h1: "Para decidir con la cabeza fría", lead: "Guías cortas para dueños y gerentes que van a comprar, cambiar o construir software.", back: "Todos los recursos", by: "Por el equipo de Ludoia", more: "Sigue leyendo", closing: "¿Quieres llevar esto a tu caso?", talk: "Hablar por WhatsApp" },
  en: { h1: "Read before you buy", lead: "Short guides for owners and managers who are about to buy, replace or build software.", back: "All insights", by: "By the Ludoia team", more: "Keep reading", closing: "Want to apply this to your case?", talk: "Book a call" },
};

const date = (iso: string, lang: Lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "es" ? "es-CO" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function ArticleList({ items, lang, h: H }: { items: Article[]; lang: Lang; h: "h2" | "h3" }) {
  return (
    <ul className="border-t-2 border-navy">
      {items.map((a) => (
        <li key={a.id} className="border-b border-navy/20">
          <Link href={href(lang, "resources", a.id)} className="group grid gap-3 py-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <H className="text-3xl decoration-saffron decoration-[3px] underline-offset-[6px] group-hover:underline">{a.title[lang]}</H>
            <p className="text-lg text-navy-soft">{a.description[lang]}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Resources({ lang }: { lang: Lang }) {
  const t = RES[lang];
  return <><PageHead title={t.h1} lead={t.lead} /><div className="on-light wrap py-16 sm:py-24"><ArticleList items={ARTICLES} lang={lang} h="h2" /></div></>;
}

export function ArticlePage({ a, lang }: { a: Article; lang: Lang }) {
  const t = RES[lang];
  return (
    <>
      <article>
        <PageHead title={a.title[lang]} lead={a.description[lang]}>
          <p className="mt-8 text-cream/75">{t.by}, <time dateTime={a.published}>{date(a.published, lang)}</time></p>
        </PageHead>
        <div className="on-light wrap py-14 sm:py-20"><Prose source={a.body[lang]} /></div>
      </article>
      <section className="on-light wrap pb-20"><h2 className="mb-8 text-3xl">{t.more}</h2><ArticleList items={ARTICLES.filter((x) => x.id !== a.id)} lang={lang} h="h3" /></section>
      <Closing lang={lang} title={t.closing} action={t.talk} external={lang === "es"} to={lang === "es" ? whatsapp(`Hola, leí "${a.title.es}" en ludoia.com y quiero hablar de mi caso.`) : bookingHref(lang)} />
    </>
  );
}

const LEGAL = {
  es: { privacy: "Política de tratamiento de datos personales", terms: "Términos de uso" },
  en: { privacy: "Privacy policy", terms: "Terms of use" },
};

export function Legal({ lang, doc }: { lang: Lang; doc: "privacy" | "terms" }) {
  return <><PageHead title={LEGAL[lang][doc]} /><div className="on-light wrap py-14 sm:py-20"><Prose source={(doc === "privacy" ? PRIVACY : TERMS)[lang]} /></div></>;
}
