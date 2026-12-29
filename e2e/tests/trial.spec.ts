import { expect, test } from "../fixtures/auth.fixture";

test.describe("Trial landing page", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/trial");
	});

	test("renders hero with 14-day trial headline", async ({ page }) => {
		await expect(page.getByRole("heading", { level: 1 })).toContainText(
			"14 dias grátis",
		);
	});

	test("shows trust badges", async ({ page }) => {
		await expect(page.getByText("Sem cartão de crédito").first()).toBeVisible();
		await expect(page.getByText("Cancele quando quiser").first()).toBeVisible();
	});

	test("CTA buttons link to register with trial param", async ({ page }) => {
		const ctaLinks = page.locator('a[href="/auth/register?trial=true"]');
		await expect(ctaLinks.first()).toBeVisible();
	});

	test("shows only the features that are configured", async ({ page }) => {
		await expect(
			page.getByRole("heading", { name: "Agenda inteligente" }),
		).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Prontuário digital" }),
		).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Telemedicina" }),
		).toHaveCount(0);
	});

	test("shows trial offer box with all Pro features", async ({ page }) => {
		await expect(page.getByText("14 dias para testar tudo")).toBeVisible();
		await expect(page.getByText("Prescrições digitais").first()).toBeVisible();
		await expect(
			page.getByText("Lembretes automáticos").first(),
		).toBeVisible();
	});

	test("shows 4 professional pricing plans", async ({ page }) => {
		await expect(page.getByRole("heading", { name: "Gratuito" })).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Essencial" }),
		).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Pro", exact: true }),
		).toBeVisible();
		await expect(page.getByRole("heading", { name: "Premium" })).toBeVisible();
	});

	test("annual toggle switches prices", async ({ page }) => {
		await page.getByRole("button", { name: /anual/i }).click();
		await expect(page.getByText("63,92")).toBeVisible();
	});

	test("link to clinic plan exists", async ({ page }) => {
		await expect(page.getByText("plano Clínica")).toBeVisible();
	});

	test("final CTA section is visible", async ({ page }) => {
		await expect(
			page.getByText("Pronto para começar?", { exact: false }),
		).toBeVisible();
	});
});

test.describe("Pricing page", () => {
	test("shows 14-day trial copy", async ({ page }) => {
		await page.goto("/pricing");
		await expect(page.getByText(/14 dias/i).first()).toBeVisible();
	});

	test("shows all 4 professional plans", async ({ page }) => {
		await page.goto("/pricing");
		await expect(
			page.getByRole("heading", { name: "Essencial" }),
		).toBeVisible();
		await expect(page.getByRole("heading", { name: "Premium" })).toBeVisible();
	});
});
