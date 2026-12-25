import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

/** Cambiar cuando cambie la política o el texto de la casilla: queda guardada con cada autorización. */
export const PRIVACY_VERSION = "2026-12-25";

const optional = (max: number) => z.string().trim().max(max).optional().transform((v) => v || undefined);

export const LeadSchema = z.object({
  kind: z.enum(["estimate", "call"]),
  language: z.enum(["es", "en"]),
  name: z.string().trim().min(2).max(120),
  email: z.email().max(200),
  phone: optional(40),
  company: optional(160),
  message: optional(2000),
  estimate: z
    .object({
      tier: z.string().max(20),
      usd: z.tuple([z.number(), z.number()]),
      weeks: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  // Autorización expresa: solo se acepta `true`.
  consent: z.literal(true),
  // Campo trampa para bots; una persona nunca lo ve.
  website: z.string().max(200).optional(),
});

export type LeadInput = z.infer<typeof LeadSchema>;

/** Guarda un archivo por interesado, para que atender una solicitud de supresión sea borrar uno. */
export async function saveLead(input: LeadInput) {
  const { website: _trap, consent: _consent, ...data } = input;
  const receivedAt = new Date().toISOString();
  const lead = {
    id: `${receivedAt.slice(0, 10)}-${randomUUID()}`,
    receivedAt,
    ...data,
    consent: { granted: true, at: receivedAt, policyVersion: PRIVACY_VERSION, language: input.language },
  };
  const dir = process.env.LEADS_DIR || path.join(process.cwd(), "data", "leads");
  await mkdir(dir, { recursive: true, mode: 0o700 });
  await writeFile(path.join(dir, `${lead.id}.json`), JSON.stringify(lead, null, 2), { mode: 0o600, flag: "wx" });

  if (process.env.LEADS_WEBHOOK_URL) {
    try {
      const res = await fetch(process.env.LEADS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) console.error("[leads] El aviso respondió", res.status, "para", lead.id);
    } catch {
      // Ya quedó guardado en disco: un aviso fallido no debe mostrarle error a la persona.
      console.error("[leads] No se pudo enviar el aviso de", lead.id);
    }
  }
  return lead.id;
}
