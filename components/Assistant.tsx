"use client";

import { useId, useState } from "react";
import type { Lang } from "@/lib/routes";

const COPY = {
  es: { title: "Pregúntale al asistente", hint: "Responde una IA y puede equivocarse. No escribas datos personales.", label: "Tu pregunta", placeholder: "¿Trabajan con sistemas hechos por otra empresa?", send: "Preguntar", busy: "Escribiendo…", fail: "El asistente no está disponible ahora. Escríbenos por WhatsApp y te responde una persona.", human: "Claro, habla con una persona aquí:", link: "Abrir WhatsApp", you: "Tú", bot: "Asistente" },
  en: { title: "Ask the assistant", hint: "An AI answers, and it can be wrong. Leave out personal data.", label: "Your question", placeholder: "Do you take over systems built by another company?", send: "Ask", busy: "Typing…", fail: "The assistant isn't available right now. Send us the form and a person will answer.", human: "Sure, you can talk to a person here:", link: "Request a call", you: "You", bot: "Assistant" },
};

type Msg = { role: "user" | "assistant"; content: string };

export function Assistant({ lang, humanHref }: { lang: Lang; humanHref: string }) {
  const t = COPY[lang];
  const id = useId();
  const [log, setLog] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "fail" | "human">("idle");

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    const message = text.trim();
    if (!message || state === "busy") return;
    setState("busy");
    setText("");
    setLog((l) => [...l, { role: "user", content: message }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, language: lang, history: log.slice(-8) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (data.handoff) return setState("human");
      setLog((l) => [...l, { role: "assistant", content: data.text }]);
      setState("idle");
    } catch {
      setState("fail");
    }
  }

  return (
    <section aria-labelledby={`${id}t`} className="rounded-2xl bg-cream p-6 sm:p-8">
      <h2 id={`${id}t`} className="text-2xl">{t.title}</h2>
      <p className="mt-2 text-base text-navy-soft">{t.hint}</p>
      <div role="log" className="mt-5 space-y-4 empty:hidden">
        {log.map((m, i) => (
          <p key={i} className={m.role === "user" ? "ml-8 rounded-xl bg-navy px-4 py-3 text-cream" : "mr-8 whitespace-pre-line rounded-xl bg-white px-4 py-3"}>
            <span className="sr-only">{m.role === "user" ? t.you : t.bot}: </span>{m.content}
          </p>
        ))}
        {state === "busy" && <p>{t.busy}</p>}
        {state === "fail" && <p className="font-semibold">{t.fail}</p>}
        {state === "human" && <p>{t.human} <a href={humanHref} className="link">{t.link}</a></p>}
      </div>
      <form onSubmit={ask} className="mt-5 flex gap-3">
        <label htmlFor={id} className="sr-only">{t.label}</label>
        <input id={id} value={text} onChange={(e) => setText(e.target.value)} maxLength={500} required placeholder={t.placeholder} className="field min-w-0 flex-1" />
        <button className="btn-navy" disabled={state === "busy"}>{t.send}</button>
      </form>
    </section>
  );
}
