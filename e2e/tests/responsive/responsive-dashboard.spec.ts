import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

async function hasHorizontalOverflow(page: import("@playwright/test").Page) {
	return page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth,
	);
}

test.describe("Responsive dashboard — mobile 375px", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("dashboard loads without horizontal overflow", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/dashboard/);
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("main content visible at 375px", async ({ authenticatedPage: page }) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		const main = page.locator("main, [role='main']").first();
		await expect(main).toBeVisible();
	});

	test("bottom navigation visible on mobile", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		const bottomNav = page.locator("nav").last();
		await expect(bottomNav).toBeVisible();
	});

	test("dashboard cards not horizontally truncated", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});
});

test.describe("Responsive dashboard — tablet 768px", () => {
	test.use({ viewport: { width: 768, height: 1024 } });

	test("dashboard loads without horizontal overflow at 768px", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/dashboard/);
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});
});

test.describe("Responsive dashboard — desktop 1280px", () => {
	test.use({ viewport: { width: 1280, height: 720 } });

	test("dashboard loads without horizontal overflow at 1280px", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/dashboard/);
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});
});
