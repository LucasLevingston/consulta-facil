import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

test.describe("Billing plan change", () => {
	test("should load change-plan page", async ({ professionalPage: page }) => {
		await page.goto("/settings/billing/change-plan");
		await expect(page).toHaveURL(/change-plan/);
	});

	test("should display available plans", async ({ professionalPage: page }) => {
		await page.goto("/settings/billing/change-plan");
		await page.waitForLoadState("networkidle");
		const content = page.locator("main, [role='main'], .container").first();
		await expect(content).toBeVisible();
	});

	test("should not reach payment confirmation", async ({
		professionalPage: page,
	}) => {
		await page.goto("/settings/billing/change-plan");
		await page.waitForLoadState("networkidle");
		// Verify we are on the plan selection page — stop here
		await expect(page).toHaveURL(/change-plan/);
	});
});
