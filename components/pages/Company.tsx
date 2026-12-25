import type { Lang } from "@/lib/routes";
import { EMAIL, whatsapp, WHATSAPP_GREETING } from "@/lib/site";
import { Logo } from "../Logo";
import { bookingHref } from "../Shell";
import { Bullets, Closing, PageHead } from "../ui";

const talk = (lang: Lang) => ({
  lang, external: lang === "es",
  action: lang === "es" ? "Hablar por WhatsApp" : "Book a call",
  to: lang === "es" ? whatsapp(WHATSAPP_GREETING.es) : bookingHref(lang),
});

const ABOUT = {
  es: {
    h1: "Un nombre propio detrás de cada entrega",
    lead: "Ludoia es una firma pequeña de ingeniería de software en Colombia. Hablas con quien diseña y construye tu sistema.",
    storyTitle: "Luis Dorney",
    story: [
      "Las primeras letras de Luis Dorney dieron origen al nombre Ludoia, y sus iniciales, L y D, forman nuestro logo. Luis es el padre de quien fundó la empresa.",
      "Ponerle a una empresa el nombre de la familia tiene consecuencias. Un proyecto mal hecho no se queda en una cuenta perdida: queda asociado a una persona que nos importa.",
      "Por eso preferimos decir que no a un proyecto antes que aceptarlo sin poder cumplir, y por eso preferimos una conversación incómoda a tiempo que una sorpresa al final.",
    ],
    valuesTitle: "Lo que eso significa para ti",
    values: [
      ["Palabra cumplida", "Lo que acordamos queda escrito, con criterios para saber cuándo está terminado."],
      ["Trabajo bien hecho desde la raíz", "Primero el proceso y la arquitectura; después el código. Las pruebas no son un extra."],
      ["Trato directo", "Sin intermediarios comerciales entre tú y quien toma las decisiones técnicas."],
      ["Relaciones largas", "Dejamos el sistema en condiciones de que otro pueda continuarlo. Si te quedas con nosotros, que sea porque quieres."],
    ],
    whereTitle: "Dónde y cuándo", where: "Trabajamos desde Colombia, en UTC−5 todo el año. Nuestra jornada, de 8 a. m. a 5 p. m., coincide con la mayor parte del día laboral de Estados Unidos y con la tarde de Europa.",
    closing: "Cuéntanos qué quieres resolver.",
  },
  en: {
    h1: "A real name behind every delivery",
    lead: "Ludoia is a small software engineering firm in Colombia. You talk to the people who design and build your system.",
    storyTitle: "Luis Dorney",
    story: [
      "The first letters of Luis Dorney gave Ludoia its name, and his initials, L and D, form our logo. Luis is the father of the person who founded the company.",
      "Putting a family name on a company has consequences. A badly done project doesn’t end as a lost account. It stays attached to someone we care about.",
      "So we’d rather turn a project down than take it on and fail, and we’d rather have an uncomfortable conversation early than a surprise at the end.",
    ],
    valuesTitle: "What that means for you",
    values: [
      ["We keep our word", "What we agree on is written down, with criteria for knowing when it’s done."],
      ["Done right from the root", "Process and architecture first, then code. Tests aren’t an extra."],
      ["Direct contact", "No sales layer between you and whoever makes the technical decisions."],
      ["Long relationships", "We leave the system in a state someone else could continue. If you stay with us, it should be because you want to."],
    ],
    whereTitle: "Where and when", where: "We work from Colombia, on UTC-5 all year. Our day, 8 am to 5 pm, covers most of the US working day and the European afternoon.",
    closing: "Tell us what you want to solve.",
  },
};

export function About({ lang }: { lang: Lang }) {
  const t = ABOUT[lang];
  return (
    <>
      <PageHead title={t.h1} lead={t.lead} />
      <section className="on-light wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Logo className="h-56 sm:h-80" accent />
        <div><h2 className="h-section mb-6">{t.storyTitle}</h2><div className="max-w-[40rem] space-y-5 text-xl">{t.story.map((p) => <p key={p}>{p}</p>)}</div></div>
      </section>
      <section className="on-light bg-cream">
        <div className="wrap py-16 sm:py-24">
          <h2 className="h-section mb-12">{t.valuesTitle}</h2>
          <dl className="grid gap-x-16 gap-y-10 sm:grid-cols-2">{t.values.map(([h, p]) => <div key={h}><dt className="font-display text-2xl font-semibold tracking-tight">{h}</dt><dd className="mt-2 text-lg">{p}</dd></div>)}</dl>
        </div>
      </section>
      <section className="on-light wrap grid gap-5 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16"><h2 className="h-section">{t.whereTitle}</h2><p className="text-xl">{t.where}</p></section>
      <Closing {...talk(lang)} title={t.closing} />
    </>
  );
}

const SECURITY = {
  es: {
    h1: "Tu código, tus datos, tus cuentas",
    lead: "Esto es lo que acordamos por escrito antes de empezar un proyecto a la medida. También decimos lo que todavía no tenemos.",
    blocks: [
      ["Confidencialidad primero", ["Firmamos un acuerdo de confidencialidad (NDA) antes de que compartas datos o detalles sensibles.", "Podemos usar tu formato o el nuestro."]],
      ["El 100% del código es tuyo", ["El contrato cede a tu empresa los derechos patrimoniales sobre el software que construimos para ti.", "El código vive en tu repositorio, no en uno nuestro.", "Las librerías de código abierto conservan su propia licencia, y te entregamos la lista."]],
      ["Trabajamos en tus cuentas", ["El sistema se despliega en tu cuenta de AWS o Azure.", "Pedimos solo los permisos necesarios, con usuarios individuales y verificación en dos pasos.", "Al terminar, retiras nuestros accesos."]],
      ["Desarrollo con controles", ["Los cambios pasan por revisión y pruebas automatizadas antes de publicarse.", "Las claves no se guardan en el código.", "Cada despliegue tiene una forma de volver atrás."]],
      ["Datos personales", ["Si tratamos datos de tus clientes, firmamos un acuerdo de tratamiento de datos (DPA): transmisión bajo la Ley 1581 en Colombia o artículo 28 del RGPD en Europa.", "Para probar usamos datos ficticios o anonimizados."]],
      ["Salida sin fricción", ["Si decides seguir con otro equipo, entregamos código, accesos y documentación.", "No hay plataformas propias escondidas de las que dependas."]],
    ] as [string, string[]][],
    notTitle: "Lo que no tenemos",
    not: "Ludoia no tiene certificación SOC 2 ni ISO/IEC 27001. Si tu empresa las exige a sus proveedores, dínoslo en la primera conversación. Podemos responder tu cuestionario de seguridad y trabajar dentro de tus propios controles.",
    ask: "¿Tu equipo legal o de seguridad tiene preguntas?", askText: "Escríbenos a", closing: "Empecemos por el acuerdo de confidencialidad.",
  },
  en: {
    h1: "Your code, your data, your accounts",
    lead: "This is what we agree in writing before a custom project starts. We also tell you what we don’t have yet.",
    blocks: [
      ["Confidentiality first", ["We sign a mutual NDA before you share data or sensitive details.", "We can use your template or ours."]],
      ["You own 100% of the code", ["The contract assigns to your company all rights in the software we build for you.", "Code lives in your repository, not ours.", "Open-source libraries keep their own licenses, and we give you the list."]],
      ["We work in your accounts", ["The system is deployed to your AWS or Azure account.", "We ask only for the permissions we need, with individual users and multi-factor authentication.", "When we finish, you remove our access."]],
      ["Development with controls", ["Changes go through review and automated tests before release.", "Secrets are never stored in code.", "Every deployment has a way back."]],
      ["Personal data", ["If we process your customers’ data, we sign a data processing agreement (DPA) that meets GDPR Article 28.", "We test with fictional or anonymized data."]],
      ["A clean exit", ["If you decide to continue with another team, we hand over code, access and documentation.", "There’s no hidden proprietary platform for you to depend on."]],
    ] as [string, string[]][],
    notTitle: "What we don’t have",
    not: "Ludoia does not hold SOC 2 or ISO/IEC 27001 certification. If your company requires them from vendors, tell us in the first conversation. We can answer your security questionnaire and work inside your own controls.",
    ask: "Does your legal or security team have questions?", askText: "Write to us at", closing: "Let’s start with the NDA.",
  },
};

export function Security({ lang }: { lang: Lang }) {
  const t = SECURITY[lang];
  return (
    <>
      <PageHead title={t.h1} lead={t.lead} />
      <div className="on-light wrap grid gap-x-20 gap-y-14 py-16 sm:py-24 lg:grid-cols-2">
        {t.blocks.map(([h, items]) => <section key={h}><h2 className="mb-5 text-3xl">{h}</h2><Bullets items={items} /></section>)}
      </div>
      <section className="on-light bg-cream">
        <div className="wrap grid gap-6 py-16 sm:py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2 className="h-section">{t.notTitle}</h2>
          <div className="space-y-6 text-xl"><p>{t.not}</p><p><strong>{t.ask}</strong> {t.askText} <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p></div>
        </div>
      </section>
      <Closing {...talk(lang)} title={t.closing} />
    </>
  );
}

