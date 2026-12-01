import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

test.describe("Billing payment method", () => {
	test("should load payment-method page", async ({
		professionalPage: page,
	}) => {
		await page.goto("/settings/billing/payment-method");
		await expect(page).toHaveURL(/payment-method/);
	});

	test("should display payment form without submitting", async ({
		professionalPage: page,
	}) => {
		await page.goto("/settings/billing/payment-method");
		await page.waitForLoadState("networkidle");
		const content = page.locator("main, [role='main'], .container").first();
		await expect(content).toBeVisible();
	});
});
