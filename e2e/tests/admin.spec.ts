import { expect, test } from "../fixtures/auth.fixture";
import { apiJson, apiRequest, forgetToken, tokenFor } from "../helpers/api";
import {
	applyAsProfessional,
	createPatient,
	uniqueSuffix,
} from "../helpers/factories";
import { open } from "../helpers/ui";

test.describe("Painel admin", () => {
	for (const [decision, button, message, finalStatus] of [
		["aprova", "Aprovar", /aprovad/i, "ACTIVE"],
		["recusa", "Recusar", /solicitação recusada/i, "REJECTED"],
	] as const) {
		test(`admin ${decision} um cadastro profissional`, async ({
			adminPage: page,
		}) => {
			const applicant = await applyAsProfessional(
				await createPatient(`Candidata ${decision}`),
			);
			await open(page, "/admin/requests");
			const card = page
				.getByTestId("application-card")
				.filter({ hasText: applicant.name });
			await card.getByRole("button", { name: button }).click();
			await expect(page.getByText(message).first()).toBeVisible();
			forgetToken(applicant.email);
			const status = await apiJson<{ status: string }>(
				"GET",
				"/professionals/application-status",
				undefined,
				await tokenFor(applicant),
			);
			expect(status.status).toBe(finalStatus);
		});
	}

	test("lista de usuários filtra por busca e por tipo", async ({
		adminPage: page,
	}) => {
		const user = await createPatient("Procurada");
		await open(page, "/admin/users");
		await expect(
			page.getByRole("heading", { name: /usuários/i }),
		).toBeVisible();
		await page.getByPlaceholder("Buscar por nome ou email...").fill(user.email);
		await expect(page.getByText(user.name)).toBeVisible();
		await page.getByRole("combobox").click();
		await page.getByRole("option", { name: "Admins" }).click();
		await expect(page.getByText("Nenhum usuário encontrado.")).toBeVisible();
	});

	test("admin cria um cupom pela tela e ele fica válido", async ({
		adminPage: page,
	}) => {
		const code = `E2E${uniqueSuffix()}`.toUpperCase().slice(0, 16);
		await open(page, "/admin/billing/coupons");
		await page.getByRole("button", { name: "Novo Cupom" }).click();
		const dialog = page.getByRole("dialog", { name: "Criar Cupom" });
		await dialog.getByLabel("Código").fill(code);
		await dialog.getByLabel("Descrição").fill("Cupom E2E");
		await dialog.getByLabel("Valor").fill("10");
		await dialog.getByRole("button", { name: "Criar Cupom" }).click();
		await expect(dialog).toHaveCount(0);
		await expect(page.getByText(code)).toBeVisible();
		const list = await apiRequest(
			"GET",
			"/admin/billing/coupons/codes",
			undefined,
			await tokenFor("admin"),
		);
		expect(await list.text()).toContain(code);
	});

	test("admin cria uma feature de billing", async ({ adminPage: page }) => {
		const key = `E2E_${uniqueSuffix()}`.toUpperCase().slice(0, 30);
		await open(page, "/admin/billing/features");
		await page.getByPlaceholder("CONSULTATIONS").fill(key);
		await page.getByPlaceholder("Consultas mensais").fill("Feature E2E");
		await page.getByRole("button", { name: "Adicionar" }).click();
		await expect(page.getByText(key)).toBeVisible();
	});

	test("admin abre a carteira de um usuário pelo id", async ({
		adminPage: page,
	}) => {
		const user = await createPatient("Carteira");
		await open(page, `/admin/billing/wallets/${user.userId}`);
		await expect(
			page.getByRole("heading", { name: "Carteira do Usuário" }),
		).toBeVisible();
		await expect(page.getByText(`ID: ${user.userId}`)).toBeVisible();
		await expect(page.getByText("Histórico")).toBeVisible();
	});

	for (const role of ["patient", "professional"] as const) {
		test(`${role} não acessa o painel admin nem a API admin`, async ({
			as,
		}) => {
			const page = await as(role);
			await page.goto("/admin");
			await expect(page).toHaveURL(/\/dashboard/);
			const response = await apiRequest(
				"GET",
				"/admin/billing/coupons/codes",
				undefined,
				await tokenFor(role),
			);
			expect(response.status).toBe(403);
		});
	}
});
