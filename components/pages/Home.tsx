import Link from "next/link";
import { CASES } from "@/content/cases";
import { href, type Lang } from "@/lib/routes";
import { whatsapp, WHATSAPP_GREETING } from "@/lib/site";
import { Estimator } from "../Estimator";
import { HeroPanel } from "../HeroPanel";
import { Logo } from "../Logo";
import { bookingHref } from "../Shell";
import { Bullets, CaseShot, ServiceList } from "../ui";

const COPY = {
  es: {
    h1: "Tu operación ya no cabe en Excel. Construimos el software que sí.",
    lead: "Software a la medida para empresas que crecieron más rápido que sus hojas de cálculo. Por etapas, con ingenieros que te hablan claro y con el código 100% a tu nombre.",
    primary: "Calcular mi proyecto", secondary: "Hablar por WhatsApp",
    casesTitle: "Software que ya está trabajando",
    casesLead: "Clientes reales usan hoy SystemTravels y Agendador. Mira cómo están hechos.",
    see: "Ver el caso", seeDemo: "Conocer la demo", demo: "Producto propio, en demostración",
    servicesTitle: "Empieza por el problema",
    servicesLead: "No necesitas saber qué tecnología te falta. Busca la frase que más se parezca a lo que te pasa.",
    stepsTitle: "Cómo trabajamos",
    steps: [
      ["Llamada corta, sin costo", "Quince minutos para entender qué te pasa y decirte si somos los indicados."],
      ["Diagnóstico de arquitectura, US$60", "Una sesión con un ingeniero y un documento con riesgos, arquitectura y rango de inversión. Se descuenta del proyecto."],
      ["Construcción por etapas", "Cada etapa termina en algo que puedes usar y probar. La apruebas antes de pasar a la siguiente."],
      ["Entrega y acompañamiento", "Código, accesos y documentación en tus cuentas. Si quieres, seguimos cuidando el sistema."],
    ],
    ownTitle: "Lo que construimos es tuyo",
    own: ["El código queda en tu repositorio desde el comienzo", "La propiedad se cede por contrato, completa", "Firmamos confidencialidad antes de ver tus datos", "Todo corre en tus cuentas de nube, no en las nuestras"],
    ownLink: "Cómo protegemos tu información",
    estTitle: "¿Cuánto costaría el tuyo?", estLead: "Descríbelo con tus palabras y recibe un rango en un minuto. Gratis y sin dejar tus datos.",
    legacyTitle: "Ludoia lleva el nombre de Luis Dorney",
    legacy: "Es el nombre del padre de quien fundó la empresa. Cuando entregamos algo, lo entregamos con ese nombre encima.",
    legacyLink: "Conoce la historia",
  },
  en: {
    h1: "Senior engineers in your time zone. Code that’s 100% yours.",
    lead: "Ludoia builds custom software from Colombia, UTC-5 all year. You talk directly to the engineers who design your system, during your working day.",
    primary: "Book a call", secondary: "Get an estimate",
    casesTitle: "Software that’s already at work",
    casesLead: "Real customers use SystemTravels and Agendador today. See how they’re built.",
    see: "Read the case study", seeDemo: "See the demo", demo: "Our own product, at the demo stage",
    servicesTitle: "Start with the problem",
    servicesLead: "You don’t need to know which technology you’re missing. Find the line that sounds most like your situation.",
    stepsTitle: "How we work",
    steps: [
      ["Short intro call, free", "Fifteen minutes to understand your situation and tell you whether we’re the right team."],
      ["Architecture diagnosis, US$60", "A session with an engineer and a written document with risks, architecture and an investment range. It comes off the project price."],
      ["Building in stages", "Each stage ends in something you can use and test. You approve it before we start the next."],
      ["Handover and support", "Code, access and documentation in your accounts. If you’d like, we keep looking after the system."],
    ],
    ownTitle: "What we build belongs to you",
    own: ["Code lives in your repository from the start", "Full IP assignment, in the contract", "NDA signed before we see your data", "Everything runs in your cloud accounts, not ours"],
    ownLink: "How we protect your information",
    estTitle: "What would yours cost?", estLead: "Describe it in your own words and get a range in a minute. Free, with no contact details.",
    legacyTitle: "Ludoia is named after Luis Dorney",
    legacy: "He is the father of the person who founded the company. When we deliver something, it goes out with that name on it.",
    legacyLink: "Read the story",
  },
};

export function Home({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const es = lang === "es";
  const [travels, agendador, stockia] = CASES;
  return (
    <>
      <section className="overflow-hidden bg-navy text-cream">
        <div className="wrap grid gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-16 lg:pb-28">
          <div>
            <h1 className="h-display">{t.h1}</h1>
            <p className="mt-7 max-w-[36rem] text-xl text-cream/85">{t.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={es ? "#estimator" : bookingHref(lang)} className="btn-accent">{t.primary}</a>
              <a href={es ? whatsapp(WHATSAPP_GREETING.es) : "#estimator"} className="btn-line hover:bg-cream/10">{t.secondary}</a>
            </div>
          </div>
          <HeroPanel lang={lang} />
        </div>
      </section>

      <section className="on-light wrap py-20 sm:py-28">
        <h2 className="h-section">{t.casesTitle}</h2>
        <p className="mt-5 max-w-[36rem] text-xl text-navy-soft">{t.casesLead}</p>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <CaseShot c={travels} lang={lang} />
          <div className="lg:pt-6">
            <h3 className="text-4xl">{travels.name}</h3>
            <p className="mt-4 text-lg">{travels.summary[lang]}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{travels.modules.map((m) => <li key={m.name[lang]} className="rounded-lg bg-cream px-3 py-1.5 text-base">{m.name[lang]}</li>)}</ul>
            <Link href={href(lang, "cases", travels.id)} className="link mt-7 inline-block py-1">{t.see}<span className="sr-only">: {travels.name}</span></Link>
          </div>
        </div>
        <div className="mt-16 grid gap-x-16 gap-y-12 border-t-2 border-navy pt-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h3 className="text-4xl">{agendador.name}</h3>
            <p className="mt-4 max-w-[34rem] text-lg">{agendador.summary[lang]}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{agendador.modules.map((m) => <li key={m.name[lang]} className="rounded-lg bg-cream px-3 py-1.5 text-base">{m.name[lang]}</li>)}</ul>
            <Link href={href(lang, "cases", agendador.id)} className="link mt-7 inline-block py-1">{t.see}<span className="sr-only">: {agendador.name}</span></Link>
          </div>
          <div>
            <h3 className="text-2xl">{stockia.name}</h3>
            <p className="mt-1 text-navy-soft">{t.demo}</p>
            <p className="mt-4">{stockia.summary[lang]}</p>
            <Link href={href(lang, "cases", stockia.id)} className="link mt-5 inline-block py-1">{t.seeDemo}<span className="sr-only">: {stockia.name}</span></Link>
          </div>
        </div>
      </section>

      <section className="on-light wrap pb-20 sm:pb-28">
        <div className="mb-12 grid gap-5 lg:grid-cols-2 lg:items-end">
          <h2 className="h-section">{t.servicesTitle}</h2>
          <p className="max-w-[34rem] text-xl text-navy-soft">{t.servicesLead}</p>
        </div>
        <ServiceList lang={lang} />
      </section>

      <section className="on-light bg-cream">
        <div className="wrap py-20 sm:py-28">
          <h2 className="h-section">{t.stepsTitle}</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map(([h, p], i) => (
              <li key={h}>
                <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-[27%] bg-saffron font-display text-2xl font-semibold">{i + 1}</span>
                <h3 className="mt-6 text-2xl">{h}</h3>
                <p className="mt-3">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="estimator" className="bg-navy text-cream">
        <div className="wrap grid gap-16 py-20 sm:py-28">
          <div>
            <h2 className="h-section">{t.estTitle}</h2>
            <p className="mb-10 mt-5 max-w-[36rem] text-xl text-cream/85">{t.estLead}</p>
            <Estimator lang={lang} privacyHref={href(lang, "privacy")} bookingHref={bookingHref(lang)} />
          </div>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <h2 className="h-section max-w-[12ch]">{t.ownTitle}</h2>
            <div className="text-xl">
              <Bullets items={t.own} />
              <Link href={href(lang, "security")} className="link mt-8 inline-block py-1">{t.ownLink}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="on-light bg-cream">
        <div className="wrap grid items-center gap-10 py-20 sm:grid-cols-[auto_1fr] sm:gap-16 sm:py-24">
          <Logo className="h-40 justify-self-start sm:h-56" />
          <div>
            <h2 className="h-section max-w-[18ch]">{t.legacyTitle}</h2>
            <p className="mt-5 max-w-[34rem] text-xl">{t.legacy}</p>
            <Link href={href(lang, "about")} className="link mt-6 inline-block py-1">{t.legacyLink}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
