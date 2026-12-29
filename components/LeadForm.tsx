"use client";

import { useId, useState } from "react";
import type { Lang } from "@/lib/routes";
import type { Estimate } from "@/lib/estimate";

const COPY = {
  es: {
    name: "Nombre", email: "Correo", phone: "Teléfono o WhatsApp (opcional)", company: "Empresa (opcional)",
    message: "¿Qué proceso quieres mejorar? (opcional)",
    consent: ["Autorizo a Ludoia a tratar mis datos para responderme y hacer seguimiento a mi solicitud, según su ", "política de tratamiento de datos", "."],
    send: { estimate: "Guardar mi estimación", call: "Pedir una llamada" }, sending: "Enviando…",
    done: { estimate: "Recibimos tu estimación. Un ingeniero la revisará y te escribirá al correo que dejaste.", call: "Recibimos tu solicitud. Te escribiremos para acordar la hora de la llamada." },
    fail: "No pudimos guardar tus datos. Inténtalo de nuevo o escríbenos por WhatsApp.",
    limit: "Hiciste varios envíos seguidos. Espera un minuto e inténtalo de nuevo.",
  },
  en: {
    name: "Name", email: "Work email", phone: "Phone (optional)", company: "Company (optional)",
    message: "What do you want to build or fix? Best times to call? (optional)",
    consent: ["I agree to Ludoia processing my data to reply and follow up on my request, as described in the ", "privacy policy", "."],
    send: { estimate: "Save my estimate", call: "Request a call" }, sending: "Sending…",
    done: { estimate: "We've received your estimate. An engineer will review it and write to the email you left.", call: "We've received your request. We'll write to you to agree on a time." },
    fail: "We couldn't save your details. Try again, or email us instead.",
    limit: "You've sent several requests in a row. Wait a minute and try again.",
  },
};

export function LeadForm({ lang, kind, privacyHref, estimate, description }: {
  lang: Lang; kind: "estimate" | "call"; privacyHref: string; estimate?: Estimate; description?: string;
}) {
  const t = COPY[lang];
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail" | "limit">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    setState("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind, language: lang, name: get("name"), email: get("email"), phone: get("phone"), company: get("company"),
          website: get("website"), message: description ?? get("message"), consent: f.get("consent") === "on",
          estimate: estimate && { tier: estimate.tier, usd: estimate.usd, weeks: estimate.weeks },
        }),
      });
      setState(res.ok ? "done" : res.status === 429 ? "limit" : "fail");
    } catch {
      setState("fail");
    }
  }

  if (state === "done") return <p role="status" className="rounded-xl bg-saffron px-5 py-4 font-semibold text-navy">{t.done[kind]}</p>;

  const input = (name: "name" | "email" | "phone" | "company", type: string, autoComplete: string, required = false) => (
    <div>
      <label htmlFor={id + name} className="mb-1.5 block font-semibold">{t[name]}</label>
      <input id={id + name} name={name} type={type} autoComplete={autoComplete} required={required} minLength={required && type === "text" ? 2 : undefined} maxLength={name === "phone" ? 40 : 120} className="field" />
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {input("name", "text", "name", true)}
        {input("email", "email", "email", true)}
        {input("phone", "tel", "tel")}
        {input("company", "text", "organization")}
      </div>
      {kind === "call" && (
        <div>
          <label htmlFor={id + "message"} className="mb-1.5 block font-semibold">{t.message}</label>
          <textarea id={id + "message"} name="message" rows={4} maxLength={2000} className="field" />
        </div>
      )}
      <div hidden><input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" /></div>
      <label className="flex gap-3">
        <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0 accent-navy" />
        <span>{t.consent[0]}<a href={privacyHref} target="_blank" className="link">{t.consent[1]}</a>{t.consent[2]}</span>
      </label>
      <button className="btn-navy w-full sm:w-auto" disabled={state === "sending"}>{state === "sending" ? t.sending : t.send[kind]}</button>
      <p role="alert" className="font-semibold text-[#A3260F] empty:hidden">{state === "fail" ? t.fail : state === "limit" ? t.limit : ""}</p>
    </form>
  );
}
