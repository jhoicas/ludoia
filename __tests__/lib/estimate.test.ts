import { classify, estimateByRules, estimateFromAi, TIERS } from "@/lib/estimate";

describe("classify", () => {
  it.each([
    ["Necesito un sistema hospitalario para 12 sedes", "enterprise"],
    ["Necesito un sistema hospitalario con historia clínica, turnos de médicos y laboratorio para 12 sedes", "enterprise"],
    ["Hospital management for 12 locations", "enterprise"],
    ["Core bancario con alta disponibilidad", "enterprise"],
    ["Tienda en línea con pasarela de pagos e inventario", "platform"],
    ["Una app con login y registro de usuarios", "mvp"],
    ["Una landing page para mi restaurante", "informational"],
    ["Página web informativa para un hospital", "informational"],
    ["Algo para mejorar mi negocio, no sé bien", "unclear"],
  ])("%s → %s", (text, tier) => expect(classify(text)).toBe(tier));

  it("un blog mencionado de paso no abarata un sistema", () => {
    expect(classify("Plataforma con CRM, inventario, pagos y un blog")).toBe("platform");
  });
});

describe("rangos", () => {
  it("sin señales claras da un rango amplio y no el nivel informativo", () => {
    const e = estimateByRules("Algo para mejorar mi negocio", "es");
    expect(e.usd[0]).toBeGreaterThan(TIERS.informational.usd[1]);
    expect(e.usd[1]).toBeGreaterThan(e.usd[0]);
  });

  const ai = { tier: "platform" as const, lowUSD: 1, highUSD: 999999, lowWeeks: 0, highWeeks: 99, summary: "x", questions: [] };

  it("limita lo que diga la IA al nivel", () => {
    const e = estimateFromAi(ai, "crm con inventario", "es");
    expect(e.usd).toEqual([11000, 25000]);
    expect(e.weeks).toEqual([6, 12]);
  });

  it("ensancha una cifra exacta hasta volverla rango", () => {
    for (const usd of [11000, 18000, 25000]) {
      const e = estimateFromAi({ ...ai, lowUSD: usd, highUSD: usd }, "crm con inventario", "es");
      expect(e.usd[1] / e.usd[0]).toBeGreaterThanOrEqual(1.25);
      expect(e.usd[1]).toBeLessThanOrEqual(25000);
    }
  });

  it("corrige a la IA si llama informativo a un hospital", () => {
    const e = estimateFromAi({ ...ai, tier: "informational" }, "sistema hospitalario para 12 sedes", "es");
    expect(e.tier).toBe("enterprise");
  });
});
