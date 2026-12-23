import { expect, test } from "@playwright/test";

test.describe("Trial landing page", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/trial");
	});

	test("renders hero with 7-day trial headline", async ({ page }) => {
		await expect(page.getByRole("heading", { level: 1 })).toContainText(
			"7 dias grátis",
		);
	});

	test("shows trust badges", async ({ page }) => {
		await expect(page.getByText("Sem cartão de crédito").first()).toBeVisible();
		await expect(page.getByText("Cancele quando quiser").first()).toBeVisible();
	});

	test("shows metrics grid", async ({ page }) => {
		await expect(page.getByText("1.200+")).toBeVisible();
		await expect(page.getByText("98%")).toBeVisible();
	});

	test("CTA buttons link to register with trial param", async ({ page }) => {
		const ctaLinks = page.locator('a[href="/auth/register?trial=true"]');
		await expect(ctaLinks.first()).toBeVisible();
	});

	test("shows mock patient search section", async ({ page }) => {
		await expect(
			page.getByText("Seus pacientes já estão buscando profissionais aqui"),
		).toBeVisible();
		await expect(page.getByText("Seu perfil aparece aqui")).toBeVisible();
	});

	test("shows features section with 3 cards", async ({ page }) => {
		await expect(
			page.getByRole("heading", { name: "Agenda inteligente" }),
		).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Prontuário digital" }),
		).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Telemedicina" }),
		).toBeVisible();
	});

	test("shows trial offer box with all Pro features", async ({ page }) => {
		await expect(page.getByText("7 dias para testar tudo")).toBeVisible();
		await expect(page.getByText("Prescrições digitais").first()).toBeVisible();
		await expect(page.getByText("Anamnese com IA").first()).toBeVisible();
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
	test("shows updated 7-day copy", async ({ page }) => {
		await page.goto("/pricing");
		await expect(page.getByText(/7 dias/i).first()).toBeVisible();
	});

	test("shows all 4 professional plans", async ({ page }) => {
		await page.goto("/pricing");
		await expect(
			page.getByRole("heading", { name: "Essencial" }),
		).toBeVisible();
		await expect(page.getByRole("heading", { name: "Premium" })).toBeVisible();
	});
});
