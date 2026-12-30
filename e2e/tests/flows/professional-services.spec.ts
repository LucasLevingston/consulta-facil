import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson } from "../../helpers/api";
import {
	createProfessional,
	type TestProfessional,
	uniqueSuffix,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface Service {
	id: string;
	name: string;
	price: number | string;
	durationMinutes: number;
	requiresConsultation: boolean;
}

let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Procedimentos");
});

async function services(): Promise<Service[]> {
	return apiJson<Service[]>(
		"GET",
		`/professional-services/${professional.profileId}`,
	);
}

function serviceRow(page: Page, name: string): Locator {
	return page
		.locator('[data-slot="card"]')
		.filter({ hasText: "Procedimentos" })
		.locator("div.rounded-xl")
		.filter({ hasText: name })
		.first();
}

test.describe("Catálogo de serviços do profissional", () => {
	test("cria, edita e desativa um serviço pela tela", async ({ as }) => {
		const name = `Limpeza E2E ${uniqueSuffix()}`;
		const page = await as(professional);
		await open(page, "/settings/services");

		await page.getByRole("button", { name: "Novo serviço" }).click();
		const dialog = page.getByRole("dialog");
		await dialog.getByLabel("Nome *").fill(name);
		await dialog.getByLabel("Preço (R$) *").fill("150");
		await dialog.getByLabel("Duração (min) *").fill("45");

		const created = page.waitForResponse(
			(r) =>
				r.request().method() === "POST" &&
				r.url().endsWith("/professional-services"),
		);
		await dialog.getByRole("button", { name: "Criar serviço" }).click();
		expect((await created).status()).toBe(201);
		await expect(page.getByText("Serviço criado!")).toBeVisible();

		const row = serviceRow(page, name);
		await expect(row).toBeVisible();
		const saved = (await services()).find((s) => s.name === name);
		expect(saved?.durationMinutes).toBe(45);
		expect(Number(saved?.price)).toBe(150);

		await row.getByRole("button", { name: "Editar serviço" }).click();
		const editDialog = page.getByRole("dialog");
		await editDialog.getByLabel("Duração (min) *").fill("60");
		const updated = page.waitForResponse(
			(r) =>
				r.request().method() === "PUT" &&
				r.url().includes("/professional-services/"),
		);
		await editDialog.getByRole("button", { name: "Atualizar" }).click();
		expect((await updated).status()).toBe(200);
		await expect(page.getByText("Serviço atualizado!")).toBeVisible();
		await expect(
			page.getByText("60 min", { exact: true }).first(),
		).toBeVisible();
		expect(
			(await services()).find((s) => s.name === name)?.durationMinutes,
		).toBe(60);

		const removed = page.waitForResponse(
			(r) =>
				r.request().method() === "DELETE" &&
				r.url().includes("/professional-services/"),
		);
		await serviceRow(page, name)
			.getByRole("button", { name: "Remover serviço" })
			.click();
		expect((await removed).status()).toBe(204);
		await expect(page.getByText("Serviço removido.")).toBeVisible();
		await expect(serviceRow(page, name)).toHaveCount(0);
		expect((await services()).some((s) => s.name === name)).toBe(false);
	});

	test("nome vazio e duração zero não são enviados", async ({ as }) => {
		const page = await as(professional);
		await open(page, "/settings/services");

		const sent: string[] = [];
		page.on("request", (request) => {
			if (
				request.method() === "POST" &&
				request.url().endsWith("/professional-services")
			)
				sent.push(request.url());
		});

		await page.getByRole("button", { name: "Novo serviço" }).click();
		const dialog = page.getByRole("dialog");
		await dialog.getByLabel("Preço (R$) *").fill("80");
		await dialog.getByLabel("Duração (min) *").fill("0");
		await dialog.getByRole("button", { name: "Criar serviço" }).click();

		await expect(
			dialog.getByText(/obrigatório|mínima|Nome/i).first(),
		).toBeVisible();
		expect(sent).toEqual([]);
	});
});
