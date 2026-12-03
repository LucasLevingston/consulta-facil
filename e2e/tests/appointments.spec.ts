import { expect, test } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";

// ---------------------------------------------------------------------------
// Happy paths
// ---------------------------------------------------------------------------

test.describe("Appointments — happy paths", () => {
	test.beforeEach(async ({ page }) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
	});

	test("professional views appointments list — table is visible", async ({
		page,
	}) => {
		await expect(page.getByTestId("appointments-table")).toBeVisible();
	});

	test("filter by PENDING status updates URL param", async ({ page }) => {
		await page.getByRole("button", { name: /pendentes/i }).click();

		await expect(page).toHaveURL(/status=PENDING/);
		await expect(page.getByTestId("appointments-table")).toBeVisible();
	});

	test("filter by CONFIRMED status updates URL param", async ({ page }) => {
		await page.getByRole("button", { name: /confirmadas/i }).click();

		await expect(page).toHaveURL(/status=CONFIRMED/);
		await expect(page.getByTestId("appointments-table")).toBeVisible();
	});

	test("clearing status filter via Todas restores unfiltered list", async ({
		page,
	}) => {
		await page.getByRole("button", { name: /pendentes/i }).click();
		await expect(page).toHaveURL(/status=PENDING/);

		await page.getByRole("button", { name: /todas/i }).click();

		await expect(page).not.toHaveURL(/status=/);
		await expect(page.getByTestId("appointments-table")).toBeVisible();
	});

	test("search appointments — URL param q updates on input", async ({
		page,
	}) => {
		const searchInput = page.getByPlaceholder(
			/buscar por paciente, profissional/i,
		);

		await searchInput.fill("João");
		await page.waitForTimeout(400);

		await expect(page).toHaveURL(/q=Jo/);
		await expect(page.getByTestId("appointments-table")).toBeVisible();
	});

	test("clearing search restores full list", async ({ page }) => {
		const searchInput = page.getByPlaceholder(
			/buscar por paciente, profissional/i,
		);

		await searchInput.fill("alguma coisa");
		await page.waitForTimeout(400);
		await searchInput.clear();
		await page.waitForTimeout(400);

		await expect(page).not.toHaveURL(/[?&]q=/);
		await expect(page.getByTestId("appointments-table")).toBeVisible();
	});

	test("navigate to appointment detail page", async ({ page }) => {
		const verLink = page.getByRole("link", { name: /ver/i }).first();

		const count = await verLink.count();
		test.skip(count === 0, "No appointments in test dataset");

		await verLink.click();

		await expect(page).toHaveURL(/\/dashboard\/appointments\/[^/]+$/);
		await page.waitForLoadState("networkidle");
	});
});

// ---------------------------------------------------------------------------
// Edge cases
// ---------------------------------------------------------------------------

test.describe("Appointments — edge cases", () => {
	test("empty state shows Sem resultados when search matches nothing", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");

		const searchInput = page.getByPlaceholder(
			/buscar por paciente, profissional/i,
		);

		await searchInput.fill("zzz_no_match_xqz_e2e");
		await page.waitForTimeout(400);

		await expect(page.getByText(/sem resultados/i)).toBeVisible();
	});

	test("pagination — next page updates URL and table stays visible", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with enough appointments to paginate",
		);

		await loginAs(page, "admin");
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");

		const nextButton = page.getByRole("button", { name: /próximo/i });
		const isNextVisible = await nextButton.isVisible();
		test.skip(!isNextVisible, "Not enough appointments to paginate");

		await nextButton.click();

		await expect(page).toHaveURL(/page=1/);
		await expect(page.getByTestId("appointments-table")).toBeVisible();
	});

	test("pagination — previous button returns to first page", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with enough appointments to paginate",
		);

		await loginAs(page, "admin");
		await page.goto("/dashboard/appointments?page=1");
		await page.waitForLoadState("networkidle");

		const prevButton = page.getByRole("button", { name: /anterior/i });
		const isPrevVisible = await prevButton.isVisible();
		test.skip(!isPrevVisible, "Pagination not rendered");

		await prevButton.click();

		await expect(page).not.toHaveURL(/page=1/);
		await expect(page.getByTestId("appointments-table")).toBeVisible();
	});
});

// ---------------------------------------------------------------------------
// Navigation / access control
// ---------------------------------------------------------------------------

test.describe("Appointments — navigation guards", () => {
	test("unauthenticated user is redirected to login from appointments", async ({
		page,
	}) => {
		await page.goto("/dashboard/appointments");

		await expect(page).toHaveURL(/\/auth\/login/);
	});
});
