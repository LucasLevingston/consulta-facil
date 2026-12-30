import type { Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import { createPatient, type TestUser } from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface EmergencyContact {
	id: string;
	name: string;
	phone: string;
	relationship: string | null;
}

interface PatientVaccine {
	id: string;
	vaccineName: string;
	doseNumber: string | null;
	administeredAt: string | null;
	notes: string | null;
}

const contactsPath = "/patients/me/emergency-contacts";
const vaccinesPath = "/patients/me/vaccines";

const item = (page: Page, text: string) =>
	page.getByRole("listitem").filter({ hasText: text });

async function listContacts(person: TestUser): Promise<EmergencyContact[]> {
	return apiJson<EmergencyContact[]>(
		"GET",
		contactsPath,
		undefined,
		await tokenFor(person),
	);
}

async function listVaccines(person: TestUser): Promise<PatientVaccine[]> {
	return apiJson<PatientVaccine[]>(
		"GET",
		vaccinesPath,
		undefined,
		await tokenFor(person),
	);
}

test.describe("Contatos de emergência: contrato da API", () => {
	test("cria, altera e remove um contato pelo mesmo contrato da tela", async () => {
		const person = await createPatient("ContatoApi");
		const token = await tokenFor(person);

		const created = await apiJson<EmergencyContact>(
			"POST",
			contactsPath,
			{ name: "Irmã E2E", phone: "85977776666", relationship: "SIBLING" },
			token,
		);
		expect(created.id).toBeTruthy();
		expect(created.relationship).toBe("SIBLING");
		expect((await listContacts(person)).map((c) => c.id)).toContain(created.id);

		const updated = await apiJson<EmergencyContact>(
			"PUT",
			`${contactsPath}/${created.id}`,
			{
				name: "Irmã E2E Editada",
				phone: "85977776666",
				relationship: "SIBLING",
			},
			token,
		);
		expect(updated.name).toBe("Irmã E2E Editada");

		const removed = await apiRequest(
			"DELETE",
			`${contactsPath}/${created.id}`,
			undefined,
			token,
		);
		expect(removed.ok).toBe(true);
		expect((await listContacts(person)).map((c) => c.id)).not.toContain(
			created.id,
		);
	});

	test("campos inválidos do contato recebem 422, e parentesco fora da lista recebe 400", async () => {
		const token = await tokenFor(await createPatient("ContatoInvalido"));
		const cases: Array<[string, Record<string, unknown>, number]> = [
			["nome em branco", { name: "", phone: "85977776666" }, 422],
			["sem telefone", { name: "Tio E2E" }, 422],
			[
				"nome acima de 150 caracteres",
				{ name: "A".repeat(151), phone: "85977776666" },
				422,
			],
			[
				"parentesco inexistente",
				{ name: "Tio E2E", phone: "85977776666", relationship: "ALIEN" },
				400,
			],
		];
		for (const [label, body, status] of cases) {
			const response = await apiRequest("POST", contactsPath, body, token);
			expect(response.status, label).toBe(status);
		}
	});

	test("contatos de emergência são exclusivos do paciente", async () => {
		const response = await apiRequest(
			"GET",
			contactsPath,
			undefined,
			await tokenFor("admin"),
		);
		expect(response.status).toBe(403);
	});

	test("contato de emergência: editar pela tela mantém o contato", async ({
		as,
	}) => {
		const person = await createPatient("ContatoEdicao");
		await apiJson(
			"POST",
			contactsPath,
			{ name: "Tia E2E", phone: "85966665555", relationship: "OTHER" },
			await tokenFor(person),
		);

		const page = await as(person);
		await open(page, "/settings");
		await item(page, "Tia E2E")
			.getByRole("button", { name: "Editar contato de emergência" })
			.click();
		const dialog = page.getByRole("dialog");
		await expect(dialog.getByText("Editar contato")).toBeVisible();
		await dialog.getByLabel("Nome", { exact: true }).fill("Tia E2E Editada");
		await dialog.getByRole("button", { name: "Salvar" }).click();

		await expect(item(page, "Tia E2E Editada")).toBeVisible();
		await expect(page.getByText("Tia E2E", { exact: true })).toHaveCount(0);
		const names = (await listContacts(person)).map((c) => c.name);
		expect(names).toContain("Tia E2E Editada");
	});
});

test.describe("Vacinas: contrato da API", () => {
	test("registra dose e data, lista e remove pelo mesmo contrato da tela", async () => {
		const person = await createPatient("VacinaApi");
		const token = await tokenFor(person);

		const created = await apiJson<PatientVaccine>(
			"POST",
			vaccinesPath,
			{
				vaccineName: "Hepatite B E2E",
				doseNumber: "1ª dose",
				administeredAt: "2026-03-10",
				notes: "Braço esquerdo",
			},
			token,
		);
		expect(created.administeredAt).toBe("2026-03-10");
		expect(created.doseNumber).toBe("1ª dose");
		expect((await listVaccines(person)).map((v) => v.id)).toContain(created.id);

		const removed = await apiRequest(
			"DELETE",
			`${vaccinesPath}/${created.id}`,
			undefined,
			token,
		);
		expect(removed.ok).toBe(true);
		expect((await listVaccines(person)).map((v) => v.id)).not.toContain(
			created.id,
		);
	});

	test("vacina sem nome ou com nota longa recebe 422; data fora do formato recebe 400", async () => {
		const token = await tokenFor(await createPatient("VacinaInvalida"));
		const cases: Array<[string, Record<string, unknown>, number]> = [
			["sem nome da vacina", { doseNumber: "2ª dose" }, 422],
			[
				"observação acima de 500 caracteres",
				{ vaccineName: "Influenza E2E", notes: "n".repeat(501) },
				422,
			],
			[
				"data no formato brasileiro",
				{ vaccineName: "Influenza E2E", administeredAt: "10/03/2026" },
				400,
			],
		];
		for (const [label, body, status] of cases) {
			const response = await apiRequest("POST", vaccinesPath, body, token);
			expect(response.status, label).toBe(status);
		}
	});

	test("vacinas são exclusivas do paciente", async () => {
		const response = await apiRequest(
			"GET",
			vaccinesPath,
			undefined,
			await tokenFor("admin"),
		);
		expect(response.status).toBe(403);
	});
});
