import { expect, test } from "../../fixtures/auth.fixture";
import { createProfessional, uniqueSuffix } from "../../helpers/factories";
import { generateCpf } from "../../helpers/generate-cpf";
import { open } from "../../helpers/ui";

test.describe("Atendimento avulso", () => {
	test("profissional registra atendimento gratuito de quem chegou sem consulta", async ({
		as,
	}) => {
		const professional = await createProfessional("Avulso");
		const page = await as(professional);
		await open(page, "/dashboard/reception/walk-in");

		const name = `Paciente Avulso ${uniqueSuffix()}`;
		await page.getByLabel(/Nome do paciente/).fill(name);
		// Test data only: a generated CPF with valid check digits.
		await page.getByLabel(/CPF/).fill(generateCpf());
		await page.getByLabel("Pagamento *", { exact: true }).selectOption("FREE");

		const saved = page.waitForResponse(
			(r) =>
				r.url().includes("/appointments/walk-in") &&
				r.request().method() === "POST",
		);
		await page.getByRole("button", { name: "Registrar atendimento" }).click();
		expect((await saved).status()).toBe(201);
		await expect(
			page.getByText(`Atendimento registrado: ${name}`),
		).toBeVisible();
	});
});
