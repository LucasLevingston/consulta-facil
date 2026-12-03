import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

test.describe("Responsive appointments — mobile 375px", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("appointments page loads at 375px", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/appointments/);
	});

	test("main content visible at 375px", async ({ authenticatedPage: page }) => {
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		const main = page.locator("main, [role='main']").first();
		await expect(main).toBeVisible();
	});
});

test.describe("Responsive appointments — desktop 1280px", () => {
	test.use({ viewport: { width: 1280, height: 720 } });

	test("appointments page loads at 1280px", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/appointments/);
	});
});
