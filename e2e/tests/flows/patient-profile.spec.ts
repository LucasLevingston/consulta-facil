import type { Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, tokenFor } from "../../helpers/api";
import { createPatient, type TestUser } from "../../helpers/factories";
import { open } from "../../helpers/ui";

const PIXEL = Buffer.from(
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
	"base64",
);

async function myProfile(person: TestUser) {
	return apiJson<Record<string, unknown>>(
		"GET",
		"/patients/me",
		undefined,
		await tokenFor(person),
	);
}

const healthForm = (page: Page) =>
	page.locator("form").filter({ has: page.getByText("Tipo sanguíneo") });

async function saveHealth(page: Page) {
	const saved = page.waitForResponse(
		(r) =>
			r.request().method() === "PUT" && r.url().includes("/medical-records"),
	);
	await healthForm(page).getByRole("button", { name: "Salvar" }).click();
	expect((await saved).status()).toBe(200);
}

test.describe("Perfil do paciente", () => {
	test("dados de saúde reabrem preenchidos; campo não tocado mantém e campo limpo apaga", async ({
		as,
	}) => {
		const person = await createPatient("Saude");
		const page = await as(person);
		await open(page, "/settings");
		const allergies = healthForm(page).getByLabel("Alergias");
		await allergies.fill("Penicilina");
		await saveHealth(page);

		await open(page, "/settings");
		await expect(healthForm(page).getByLabel("Alergias")).toHaveValue(
			"Penicilina",
		);
		await expect(page.getByLabel("Alergias (se houver)")).toHaveValue(
			"Penicilina",
		);

		// Saving with allergies untouched must not erase it.
		await healthForm(page).getByLabel("Medicações atuais").fill("Losartana");
		await saveHealth(page);
		expect((await myProfile(person)).allergies).toBe("Penicilina");

		// A cleared field is saved as cleared: the form and the API both show it empty.
		await healthForm(page).getByLabel("Alergias").fill("");
		await saveHealth(page);

		await expect(healthForm(page).getByLabel("Alergias")).toHaveValue("");
		expect((await myProfile(person)).allergies).toBeNull();
	});

	test("cadastro: exige consentimentos, não grava gênero e avisa falha de envio", async ({
		as,
		health,
	}) => {
		health.allow(/HTTP 503 .*(users\/me\/avatar|patients\/me\/documents)/);
		const person = await createPatient("Cadastro");
		const page = await as(person);
		// Simulates a storage outage, so the failure warnings stay covered.
		await page.route(
			/\/(users\/me\/avatar|patients\/me\/documents)$/,
			(route) =>
				route.request().method() === "POST"
					? route.fulfill({
							status: 503,
							json: { message: "indisponível" },
							headers: { "Access-Control-Allow-Origin": "*" },
						})
					: route.continue(),
		);
		await open(page, "/auth/complete-profile");

		await expect(
			page.getByRole("combobox", { name: "Gênero" }),
		).not.toContainText(/Homem|Mulher|Outro/);
		await page.getByLabel("Número de Telefone").fill("85999990000");
		await page
			.getByLabel("Endereço", { exact: true })
			.fill("Rua das Flores, 123");
		await page.getByLabel("Ocupação").fill("Engenheira");
		await page.getByLabel("Nome do Contato de Emergência").fill("Contato E2E");
		await page
			.getByLabel("Número do Contato de Emergência")
			.fill("85988880000");
		const files = page.locator('input[type="file"]');
		for (const [index, name] of ["foto.png", "documento.png"].entries()) {
			await files
				.nth(index)
				.setInputFiles({ name, mimeType: "image/png", buffer: PIXEL });
		}

		const submit = page.getByRole("button", { name: "Enviar e Continuar" });
		await submit.click();
		await expect(
			page.getByText("Aceite o consentimento de tratamento para continuar"),
		).toBeVisible();
		await expect(
			page.getByText("Aceite a política de privacidade para continuar"),
		).toBeVisible();

		await page.getByLabel(/consinto em receber/i).check();
		await page.getByLabel(/política de privacidade/i).check();
		await submit.click();

		await expect(page.getByText(/Foto de perfil não enviada/)).toBeVisible();
		await expect(page.getByText(/Documento não enviado/)).toBeVisible();
		await expect(page).not.toHaveURL(/complete-profile/);
		const profile = await myProfile(person);
		expect(profile.gender).toBeNull();
		expect(profile.phone).toBe("85999990000");
	});

	test("troca de plano não oferece checkout do plano gratuito", async ({
		as,
	}) => {
		const page = await as(await createPatient("Gratuito"));
		await open(page, "/settings/billing/change-plan");
		await expect(
			page.getByRole("button", { name: "Plano gratuito" }).first(),
		).toBeDisabled();
	});
});
