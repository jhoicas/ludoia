"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Lang } from "@/lib/routes";
import { COP_PER_USD, type Estimate } from "@/lib/estimate";
import { whatsapp } from "@/lib/site";
import { LeadForm } from "./LeadForm";

const COPY = {
  es: {
    label: "¿Qué necesitas que haga el software?",
    placeholder: "Por ejemplo: manejamos pedidos de 3 bodegas en Excel. Necesitamos que vendedores, bodega y contabilidad vean lo mismo y que se conecte con la facturación.",
    hint: "Cuenta quién lo usaría, qué proceso resuelve y con qué debe conectarse. No incluyas datos personales: el texto lo procesa un proveedor de IA en Estados Unidos.",
    go: "Calcular rango", busy: "Calculando…",
    limit: "Llegaste al límite de 5 cálculos por minuto. Espera un momento e inténtalo de nuevo.",
    fail: "No pudimos calcular el rango. Revisa tu conexión e inténtalo de nuevo.",
    result: "Rango preliminar", from: "Desde", weeks: "semanas", weeksMore: "semanas o más",
    rate: "a una tasa de referencia de $4.000",
    rules: "Este rango se calculó con reglas generales, sin IA. Tómalo con más cautela.",
    ask: "Para afinarlo necesitamos saber",
    note: "Es una estimación, no una oferta. El valor final depende del alcance que acordemos.",
    diagTitle: "Conviértelo en un plan: diagnóstico de arquitectura, US$60",
    diag: "Una sesión de 45 a 60 minutos con un ingeniero y un documento con riesgos, arquitectura sugerida y rango ajustado. Si haces el proyecto con nosotros, los US$60 se descuentan del total.",
    cta: "Hablarlo por WhatsApp", save: "O déjanos tus datos y lo revisamos",
    wa: (d: string, r: string) => `Hola, calculé un rango en ludoia.com.\n\nProyecto: ${d}\n\nRango: ${r}\n\nQuiero hablar del diagnóstico de arquitectura.`,
  },
  en: {
    label: "What does the software need to do?",
    placeholder: "For example: we run orders for 3 warehouses in spreadsheets. Sales, warehouse and accounting need to see the same data, and it has to connect to our invoicing.",
    hint: "Say who would use it, which process it handles and what it connects to. Leave out personal data: an AI provider in the United States processes this text.",
    go: "Get my range", busy: "Working it out…",
    limit: "You've reached the limit of 5 estimates per minute. Wait a moment and try again.",
    fail: "We couldn't calculate the range. Check your connection and try again.",
    result: "Preliminary range", from: "From", weeks: "weeks", weeksMore: "weeks or more",
    rate: "",
    rules: "This range came from general rules, without AI. Treat it with extra caution.",
    ask: "To narrow it down, we'd need to know",
    note: "This is an estimate, not an offer. The final price depends on the scope we agree on.",
    diagTitle: "Turn it into a plan: architecture diagnosis, US$60",
    diag: "A 45 to 60 minute session with an engineer, plus a document with risks, a suggested architecture and a tighter range. If you build with us, the US$60 comes off the total.",
    cta: "Book a call", save: "Or leave your details and we'll review it",
    wa: () => "",
  },
};

export function Estimator({ lang, privacyHref, bookingHref }: { lang: Lang; privacyHref: string; bookingHref: string }) {
  const t = COPY[lang];
  const id = useId();
  const [text, setText] = useState("");
  const [sent, setSent] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "limit" | "fail">("idle");
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (estimate) heading.current?.focus(); }, [estimate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectDescription: text, language: lang }),
      });
      if (!res.ok) return setState(res.status === 429 ? "limit" : "fail");
      setEstimate((await res.json()).estimate);
      setSent(text);
      setState("idle");
    } catch {
      setState("fail");
    }
  }

  const num = (n: number) => n.toLocaleString(lang === "es" ? "es-CO" : "en-US");
  const money = (e: Estimate) =>
    e.openEnded ? `${t.from} US$${num(e.usd[0])}` : `US$${num(e.usd[0])} – ${num(e.usd[1])}`;
  const pesos = (e: Estimate) => {
    const m = e.usd.map((v) => num(Math.round((v * COP_PER_USD) / 1e6)));
    return e.openEnded ? `Desde $${m[0]} millones COP` : `$${m[0]} a $${m[1]} millones COP`;
  };

  return (
    <div className="on-light overflow-hidden rounded-2xl bg-cream text-navy">
      <form onSubmit={submit} className="p-6 sm:p-10">
        <label htmlFor={id} className="mb-3 block font-display text-2xl font-semibold">{t.label}</label>
        <textarea id={id} required minLength={20} maxLength={2000} rows={5} value={text} onChange={(e) => setText(e.target.value)}
          placeholder={t.placeholder} aria-describedby={`${id}h`} className="field text-lg" />
        <p id={`${id}h`} className="mt-3 max-w-[44rem] text-base text-navy-soft">{t.hint}</p>
        <button className="btn-accent mt-6 w-full text-lg sm:w-auto" disabled={state === "busy"}>{state === "busy" ? t.busy : t.go}</button>
        <p role="alert" className="mt-4 font-semibold text-[#A3260F] empty:hidden">{state === "limit" ? t.limit : state === "fail" ? t.fail : ""}</p>
      </form>

      {estimate && (
        <div className="border-t-2 border-navy/10 bg-white p-6 sm:p-10">
          <h3 ref={heading} tabIndex={-1} className="text-lg tracking-normal outline-none">{t.result}</h3>
          <p className="mt-2 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-none tracking-tight">{money(estimate)}</p>
          {lang === "es" && <p className="mt-3 text-lg">{pesos(estimate)}, {t.rate}</p>}
          <p className="mt-1 text-lg">{estimate.openEnded ? `${estimate.weeks[0]} ${t.weeksMore}` : `${estimate.weeks[0]} – ${estimate.weeks[1]} ${t.weeks}`}</p>
          <p className="mt-6 max-w-[44rem] text-lg">{estimate.summary}</p>
          {estimate.questions.length > 0 && (
            <>
              <p className="mt-6 font-semibold">{t.ask}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-saffron-dark">{estimate.questions.map((q) => <li key={q}>{q}</li>)}</ul>
            </>
          )}
          <p className="mt-6 text-base text-navy-soft">{estimate.source === "rules" && `${t.rules} `}{t.note}</p>

          <div className="mt-8 rounded-xl bg-navy p-6 text-cream sm:p-8">
            <h3 className="text-2xl">{t.diagTitle}</h3>
            <p className="mt-3 max-w-[42rem]">{t.diag}</p>
            <a href={lang === "es" ? whatsapp(t.wa(sent, money(estimate))) : bookingHref} className="btn-accent mt-5"
              {...(lang === "es" && { target: "_blank", rel: "noopener" })}>{t.cta}</a>
          </div>

          <h3 className="mb-5 mt-10 text-2xl">{t.save}</h3>
          <LeadForm key={sent} lang={lang} kind="estimate" privacyHref={privacyHref} estimate={estimate} description={sent} />
        </div>
      )}
    </div>
  );
}
