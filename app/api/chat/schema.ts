import { z } from "zod";

const clean = (max: number) =>
  z.string().transform((s) => s.replace(/<[^>]*>?/g, "").trim()).pipe(z.string().min(1).max(max));

export const ChatRequestSchema = z.object({
  message: clean(500),
  language: z.enum(["es", "en"]).default("es"),
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: clean(2000) }))
    .max(10)
    .default([]),
});
