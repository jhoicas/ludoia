/** @jest-environment node */
import { mkdtemp, readdir, readFile, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { POST } from "@/app/api/leads/route";

let ip = 0;
const post = (body: unknown) =>
  POST(new Request("http://x/api/leads", { method: "POST", headers: { "x-real-ip": `ip-${ip++}` }, body: JSON.stringify(body) }));
const lead = { kind: "estimate", language: "es", name: "Ana Ruiz", email: "ana@example.com", consent: true };

beforeEach(async () => {
  process.env.LEADS_DIR = await mkdtemp(path.join(os.tmpdir(), "leads-"));
});

it("guarda con prueba de la autorización y permisos privados", async () => {
  expect((await post(lead)).status).toBe(200);
  const [file] = await readdir(process.env.LEADS_DIR!);
  const full = path.join(process.env.LEADS_DIR!, file);
  expect(JSON.parse(await readFile(full, "utf8"))).toMatchObject({
    name: "Ana Ruiz",
    consent: { granted: true, policyVersion: expect.any(String), at: expect.any(String) },
  });
  expect((await stat(full)).mode & 0o777).toBe(0o600);
});

it.each([[{ ...lead, consent: false }], [{ ...lead, consent: undefined }], [{ ...lead, email: "no" }]])(
  "no guarda sin autorización o con datos inválidos",
  async (body) => {
    expect((await post(body)).status).toBe(400);
    expect(await readdir(process.env.LEADS_DIR!)).toHaveLength(0);
  },
);

it("descarta bots sin guardar", async () => {
  expect((await post({ ...lead, website: "spam" })).status).toBe(200);
  expect(await readdir(process.env.LEADS_DIR!)).toHaveLength(0);
});

it("dice la verdad si no pudo guardar", async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  process.env.LEADS_DIR = "/dev/null/x";
  expect((await post(lead)).status).toBe(500);
});
