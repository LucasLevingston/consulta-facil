import type { Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { createPatient } from "../../helpers/factories";
import { open } from "../../helpers/ui";

const card = (page: Page, text: string) =>
	page.getByRole("listitem").filter({ hasText: text });

test.describe("Listas de saúde do paciente", () => {
	test("contato de emergência: adiciona e remove", async ({ as }) => {
		const page = await as(await createPatient("Contato"));
		await open(page, "/settings");
		await page
			.locator('[data-slot="card"]')
			.filter({ hasText: "Contatos de emergência" })
			.getByRole("button", { name: "Adicionar" })
			.click();
		const dialog = page.getByRole("dialog");
		await dialog.getByLabel("Nome", { exact: true }).fill("Vizinha E2E");
		await dialog.getByLabel("Telefone").fill("85988887777");
		await dialog.getByRole("button", { name: "Salvar" }).click();
		await expect(card(page, "Vizinha E2E")).toBeVisible();

		await open(page, "/settings");
		await card(page, "Vizinha E2E").getByRole("button").last().click();
		await expect(card(page, "Vizinha E2E")).toHaveCount(0);
	});

	test("vacina: adiciona e remove", async ({ as }) => {
		const page = await as(await createPatient("Vacina"));
		await open(page, "/settings");
		await page
			.locator('[data-slot="card"]')
			.filter({ hasText: "Vacinas" })
			.getByRole("button", { name: "Adicionar" })
			.click();
		const dialog = page.getByRole("dialog");
		await dialog.getByLabel("Nome da vacina").fill("Antitetânica E2E");
		await dialog.getByRole("button", { name: "Salvar" }).click();
		await expect(card(page, "Antitetânica E2E")).toBeVisible();

		await open(page, "/settings");
		await card(page, "Antitetânica E2E").getByRole("button").click();
		await expect(card(page, "Antitetânica E2E")).toHaveCount(0);
	});
});
