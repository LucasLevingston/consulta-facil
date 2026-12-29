import { expect, test } from "../fixtures/auth.fixture";
import {
	createPatient,
	createProfessional,
	type TestProfessional,
} from "../helpers/factories";
import { noHorizontalOverflow, open } from "../helpers/ui";

let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Assinante");
});

test.describe("Assinatura", () => {
	for (const route of [
		"/settings/billing",
		"/settings/billing/change-plan",
		"/settings/billing/history",
		"/settings/billing/invoices",
		"/settings/billing/payment-method",
		"/settings/wallet",
		"/settings/coupons",
	]) {
		test(`visitante em ${route} é levado ao login`, async ({ page }) => {
			await page.goto(route);
			await expect(page).toHaveURL(/\/auth\/login/);
		});
	}

	test("tela de assinatura lista os planos", async ({ as }) => {
		const page = await as(professional);
		await open(page, "/settings/billing");
		await expect(
			page.getByRole("heading", { name: "Assinatura" }).first(),
		).toBeVisible();
		await expect(page.getByText(/R\$/).first()).toBeVisible();
		await noHorizontalOverflow(page);
	});

	test("escolher um plano sem Mercado Pago configurado avisa sem quebrar", async ({
		as,
		health,
	}) => {
		health.allow(/HTTP 50[23] .*subscriptions\/checkout/);
		const page = await as(professional);
		await open(page, "/settings/billing/change-plan");
		const answered = page.waitForResponse((r) =>
			r.url().includes("/subscriptions/checkout"),
		);
		await page.getByRole("button", { name: "Selecionar" }).first().click();
		await page.getByRole("button", { name: "Confirmar troca" }).click();
		const response = await answered;
		expect(response.status(), await response.text()).not.toBe(500);
		expect(response.ok(), "sem credenciais não pode haver checkout").toBe(
			false,
		);
		await expect(page.getByText("Erro ao iniciar checkout.")).toBeVisible();
	});

	test("sem assinatura, a forma de pagamento orienta a assinar", async ({
		as,
	}) => {
		const page = await as(await createPatient("SemPlano"));
		await open(page, "/settings/billing/payment-method");
		await expect(page.getByText("Sem assinatura ativa")).toBeVisible();
	});

	for (const result of ["success", "failure", "pending"]) {
		test(`página de retorno ${result} mostra o resultado`, async ({ as }) => {
			const page = await as(professional);
			await open(page, `/settings/billing/${result}`);
			await expect(page).toHaveURL(new RegExp(`/settings/billing/${result}`));
			await expect(
				page.getByRole("main").getByRole("heading").first(),
			).toBeVisible();
		});
	}
});
