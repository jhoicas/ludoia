import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { allow } from "@/lib/rate-limit";
import { CLAUDE_MODEL } from "@/lib/claude";
import { ChatRequestSchema } from "./schema";

const HANDOFF = "[HUMAN]";

const systemPrompt = (language: "es" | "en") => `You are the website assistant of Ludoia, a custom software engineering firm in Colombia (UTC-5). You answer visitors who are deciding whether to contact the firm.

What you can state:
- Services: custom software, paid discovery, architecture audits, modernization and integrations, cloud and DevOps, applied AI, ongoing support.
- Work in production with real customers: Agendador (bookings and appointments) and SystemTravels (travel agency management). StockIA (inventory) is Ludoia's own product and a demo.
- The client owns 100% of the source code of custom projects. An NDA can be signed before details are shared.
- A 15-minute intro call is free. The architecture diagnosis costs US$60 and is deducted from the project if it goes ahead.
- The site has an estimator that gives a preliminary range. Do not quote prices yourself; point to it.

If you don't know something (customer names, metrics, certifications, deadlines), say so and suggest asking a person. Ludoia holds no SOC 2 or ISO 27001 certification.

Reply in ${language === "es" ? "Spanish (Colombia, informal 'tú')" : "English"}, or in the visitor's language if it differs. Plain text, at most four short sentences.

If the visitor asks for a person, an advisor or a call, reply with exactly ${HANDOFF} and nothing else.`;

export async function POST(req: Request) {
  if (!allow(req, "chat", 10)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  const parsed = ChatRequestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }
  const { message, language } = parsed.data;
  // La API exige que la conversación empiece con la persona.
  const firstUser = parsed.data.history.findIndex((m) => m.role === "user");
  const history = firstUser < 0 ? [] : parsed.data.history.slice(firstUser);

  try {
    const client = new Anthropic({ timeout: 25_000, maxRetries: 1 });
    const response = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2000,
      system: systemPrompt(language),
      messages: [...history, { role: "user", content: message }],
      output_config: { effort: "low" },
    });
    // La respuesta puede empezar con bloques de razonamiento: se busca por tipo, no por posición.
    const text = response.content
      .flatMap((b) => (b.type === "text" ? [b.text] : []))
      .join("")
      .trim();
    if (text.includes(HANDOFF)) return NextResponse.json({ handoff: true });
    if (!text || response.stop_reason === "refusal") {
      return NextResponse.json({ error: "unavailable" }, { status: 502 });
    }
    return NextResponse.json({ text });
  } catch (error) {
    console.error("[chat] Falló la IA:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}
