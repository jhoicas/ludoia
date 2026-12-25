/** @jest-environment node */
const parse = jest.fn();
jest.mock("@anthropic-ai/sdk", () => ({
  __esModule: true,
  default: jest.fn(() => ({ messages: { parse } })),
}));
import { POST } from "@/app/api/quote/route";

let ip = 0;
const post = (body: unknown, realIp = `ip-${ip++}`) =>
  POST(new Request("http://x/api/quote", { method: "POST", headers: { "x-real-ip": realIp }, body: JSON.stringify(body) }));
const hospital = { projectDescription: "Necesito un sistema hospitalario para 12 sedes", language: "es" };

beforeEach(() => {
  parse.mockReset();
  process.env.ANTHROPIC_API_KEY = "test";
  jest.spyOn(console, "error").mockImplementation(() => {});
  jest.spyOn(console, "warn").mockImplementation(() => {});
});

it("usa la IA y devuelve un rango", async () => {
  parse.mockResolvedValue({
    stop_reason: "end_turn",
    parsed_output: { tier: "enterprise", lowUSD: 35000, highUSD: 60000, lowWeeks: 14, highWeeks: 22, summary: "s", questions: ["q"] },
  });
  const { estimate } = await (await post(hospital)).json();
  expect(estimate).toMatchObject({ source: "ai", usd: [35000, 60000], openEnded: true });
  expect(parse.mock.calls[0][0].model).toBe("claude-haiku-5-5");
});

it("si la IA falla, el hospital sigue siendo un sistema crítico", async () => {
  parse.mockRejectedValue(new Error("404 model not found"));
  const { estimate } = await (await post(hospital)).json();
  expect(estimate).toMatchObject({ source: "rules", tier: "enterprise" });
  expect(estimate.usd[0]).toBeGreaterThanOrEqual(28000);
  expect(console.error).toHaveBeenCalled();
});

it("sin clave no llama a la IA", async () => {
  delete process.env.ANTHROPIC_API_KEY;
  const { estimate } = await (await post(hospital)).json();
  expect(estimate.source).toBe("rules");
  expect(parse).not.toHaveBeenCalled();
});

it("rechaza descripciones cortas y cuerpos rotos", async () => {
  expect((await post({ projectDescription: "CRM" })).status).toBe(400);
  expect((await post(null)).status).toBe(400);
});

it("limita a 5 por minuto", async () => {
  delete process.env.ANTHROPIC_API_KEY;
  for (let i = 0; i < 5; i++) expect((await post(hospital, "same")).status).toBe(200);
  expect((await post(hospital, "same")).status).toBe(429);
});
