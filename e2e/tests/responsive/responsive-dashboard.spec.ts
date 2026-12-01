import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

test.describe("Responsive dashboard — mobile 375px", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("dashboard loads at 375px", async ({ authenticatedPage: page }) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/dashboard/);
	});

	test("main content visible at 375px", async ({ authenticatedPage: page }) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		const main = page.locator("main, [role='main']").first();
		await expect(main).toBeVisible();
	});
});

test.describe("Responsive dashboard — tablet 768px", () => {
	test.use({ viewport: { width: 768, height: 1024 } });

	test("dashboard loads at 768px", async ({ authenticatedPage: page }) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/dashboard/);
	});
});

test.describe("Responsive dashboard — desktop 1280px", () => {
	test.use({ viewport: { width: 1280, height: 720 } });

	test("dashboard loads at 1280px", async ({ authenticatedPage: page }) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/dashboard/);
	});
});
