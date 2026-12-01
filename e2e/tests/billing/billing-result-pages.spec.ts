import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

test.describe("Billing result pages", () => {
	test("success page renders", async ({ professionalPage: page }) => {
		await page.goto("/settings/billing/success");
		await expect(page).toHaveURL(/billing\/success/);
		await page.waitForLoadState("networkidle");
		const content = page.locator("main, [role='main'], .container").first();
		await expect(content).toBeVisible();
	});

	test("failure page renders", async ({ professionalPage: page }) => {
		await page.goto("/settings/billing/failure");
		await expect(page).toHaveURL(/billing\/failure/);
		await page.waitForLoadState("networkidle");
		const content = page.locator("main, [role='main'], .container").first();
		await expect(content).toBeVisible();
	});

	test("pending page renders", async ({ professionalPage: page }) => {
		await page.goto("/settings/billing/pending");
		await expect(page).toHaveURL(/billing\/pending/);
		await page.waitForLoadState("networkidle");
		const content = page.locator("main, [role='main'], .container").first();
		await expect(content).toBeVisible();
	});
});
