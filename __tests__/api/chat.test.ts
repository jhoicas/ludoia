/** @jest-environment node */
const create = jest.fn();
jest.mock("@anthropic-ai/sdk", () => ({
  __esModule: true,
  default: jest.fn(() => ({ messages: { create } })),
}));
import { POST } from "@/app/api/chat/route";

let ip = 0;
const post = (body: unknown, forwarded = `ip-${ip++}`) =>
  POST(new Request("http://x/api/chat", { method: "POST", headers: { "x-forwarded-for": forwarded }, body: JSON.stringify(body) }));
const reply = (text: string) => ({ stop_reason: "end_turn", content: [{ type: "thinking", thinking: "" }, { type: "text", text }] });

beforeEach(() => {
  create.mockReset();
  jest.spyOn(console, "error").mockImplementation(() => {});
});

it("lee el texto aunque la respuesta empiece con razonamiento", async () => {
  create.mockResolvedValue(reply("Hola"));
  expect(await (await post({ message: "Hola" })).json()).toEqual({ text: "Hola" });
});

it("pasa a una persona cuando la piden", async () => {
  create.mockResolvedValue(reply("[HUMAN]"));
  expect(await (await post({ message: "Quiero hablar con un asesor" })).json()).toEqual({ handoff: true });
});

it("avisa con error si la IA falla", async () => {
  create.mockRejectedValue(new Error("x"));
  expect((await post({ message: "Hola" })).status).toBe(502);
});

it("rechaza mensajes vacíos, largos o solo con etiquetas", async () => {
  for (const message of ["", "a".repeat(501), "<b></b>"]) expect((await post({ message })).status).toBe(400);
});

it("no se salta el límite falsificando x-forwarded-for", async () => {
  create.mockResolvedValue(reply("ok"));
  for (let i = 0; i < 10; i++) expect((await post({ message: "Hola" }, `fake-${i}, 9.9.9.9`)).status).toBe(200);
  expect((await post({ message: "Hola" }, "fake-x, 9.9.9.9")).status).toBe(429);
});
