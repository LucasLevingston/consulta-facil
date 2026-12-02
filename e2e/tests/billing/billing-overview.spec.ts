import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

test.describe("Billing overview", () => {
	test("should load /settings/billing", async ({ professionalPage: page }) => {
		await page.goto("/settings/billing");
		await expect(page).toHaveURL(/billing/);
	});

	test("should display billing page content", async ({
		professionalPage: page,
	}) => {
		await page.goto("/settings/billing");
		await page.waitForLoadState("networkidle");
		const main = page.locator("main, [role='main'], .container").first();
		await expect(main).toBeVisible();
	});

	test("should navigate to billing history", async ({
		professionalPage: page,
	}) => {
		await page.goto("/settings/billing/history");
		await expect(page).toHaveURL(/billing\/history/);
		await page.waitForLoadState("networkidle");
	});

	test("should navigate to invoices", async ({ professionalPage: page }) => {
		await page.goto("/settings/billing/invoices");
		await expect(page).toHaveURL(/billing\/invoices/);
		await page.waitForLoadState("networkidle");
	});
});
