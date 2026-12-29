import { z } from "zod";

export const QuoteRequestSchema = z.object({
  projectDescription: z
    .string()
    .transform((s) => s.replace(/<[^>]*>?/g, "").trim())
    .pipe(z.string().min(20).max(2000)),
  language: z.enum(["es", "en"]).default("es"),
});

export const AiProposalSchema = z.object({
  tier: z.enum(["informational", "mvp", "platform", "enterprise"]),
  lowUSD: z.number(),
  highUSD: z.number(),
  lowWeeks: z.number(),
  highWeeks: z.number(),
  summary: z.string(),
  questions: z.array(z.string()),
});
