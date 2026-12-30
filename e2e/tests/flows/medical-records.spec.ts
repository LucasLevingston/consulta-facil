import type { Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	localDateTime,
	type TestProfessional,
	type TestUser,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

const healthForm = (page: Page) =>
	page.locator("form").filter({ has: page.getByText("Tipo sanguíneo") });

async function myProfile(person: TestUser) {
	return apiJson<{ allergies: string | null }>(
		"GET",
		"/patients/me",
		undefined,
		await tokenFor(person),
	);
}

test.describe("Prontuário do paciente", () => {
	test("paciente edita dados de saúde pela tela e a API devolve o mesmo valor", async ({
		as,
	}) => {
		const person = await createPatient("ProntuarioEdit");
		const page = await as(person);
		await open(page, "/settings");

		const saved = page.waitForResponse(
			(r) =>
				r.request().method() === "PUT" && r.url().includes("/medical-records"),
		);
		await healthForm(page).getByLabel("Alergias").fill("Dipirona E2E");
		await healthForm(page).getByRole("button", { name: "Salvar" }).click();
		expect((await saved).status()).toBe(200);

		expect((await myProfile(person)).allergies).toBe("Dipirona E2E");
		await open(page, "/settings");
		await expect(healthForm(page).getByLabel("Alergias")).toHaveValue(
			"Dipirona E2E",
		);
	});

	test("outro paciente não edita e profissional sem consulta não lê o prontuário", async () => {
		const owner = await createPatient("ProntuarioDono");
		const stranger = await createPatient("ProntuarioAlheio");
		const professional: TestProfessional =
			await createProfessional("ProntuarioMedica");
		const path = `/patients/${owner.userId}/medical-records`;

		const edit = await apiRequest(
			"PUT",
			path,
			{ allergies: "Invadido E2E" },
			await tokenFor(stranger),
		);
		expect(edit.status).toBe(403);

		const read = await apiRequest(
			"GET",
			path,
			undefined,
			await tokenFor(professional),
		);
		expect(read.status).toBe(403);

		expect((await myProfile(owner)).allergies).not.toBe("Invadido E2E");
	});

	test("profissional com consulta lê o prontuário do paciente", async () => {
		const owner = await createPatient("ProntuarioConsulta");
		const professional = await createProfessional("ProntuarioLeitura");
		await book(owner, professional, localDateTime(25, 9));

		const read = await apiRequest(
			"GET",
			`/patients/${owner.userId}/medical-records`,
			undefined,
			await tokenFor(professional),
		);
		expect(read.status).toBe(200);
	});
});
