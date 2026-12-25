import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Estimator } from "@/components/Estimator";

const estimate = { tier: "enterprise", usd: [28000, 70000], weeks: [12, 24], openEnded: true, summary: "Sistema crítico", questions: [], source: "rules" };
const respond = (status: number, body: unknown) => ({ ok: status < 400, status, json: async () => body });

async function calculate() {
  render(<Estimator lang="es" privacyHref="/es/privacidad" bookingHref="/x" />);
  await userEvent.type(screen.getByLabelText(/qué necesitas/i), "Un sistema hospitalario para 12 sedes");
  await userEvent.click(screen.getByRole("button", { name: "Calcular rango" }));
}

it("muestra el rango, avisa que fue por reglas y exige autorización para guardar", async () => {
  const fetchMock = jest.fn().mockResolvedValueOnce(respond(200, { estimate })).mockResolvedValueOnce(respond(200, { ok: true }));
  global.fetch = fetchMock as never;
  await calculate();
  expect(await screen.findByText(/^Desde US\$28\.000$/)).toBeInTheDocument();
  expect(screen.getByText(/sin IA/)).toBeInTheDocument();

  const consent = screen.getByRole("checkbox");
  expect(consent).not.toBeChecked();
  expect(consent).toBeRequired();

  await userEvent.type(screen.getByLabelText("Nombre"), "Ana Ruiz");
  await userEvent.type(screen.getByLabelText("Correo"), "ana@example.com");
  await userEvent.click(consent);
  await userEvent.click(screen.getByRole("button", { name: "Guardar mi estimación" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Recibimos tu estimación");
  expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toMatchObject({ consent: true, email: "ana@example.com", estimate: { usd: [28000, 70000] } });
});

it("explica el límite de cálculos", async () => {
  global.fetch = jest.fn().mockResolvedValue(respond(429, {})) as never;
  await calculate();
  expect(await screen.findByText(/límite de 5 cálculos/)).toBeInTheDocument();
});
