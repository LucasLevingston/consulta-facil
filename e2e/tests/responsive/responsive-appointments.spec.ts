import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

async function hasHorizontalOverflow(page: import("@playwright/test").Page) {
	return page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth,
	);
}

test.describe("Responsive appointments — mobile 375px", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("appointments page loads without horizontal overflow", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/appointments/);
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("main content visible at 375px", async ({ authenticatedPage: page }) => {
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		const main = page.locator("main, [role='main']").first();
		await expect(main).toBeVisible();
	});

	test("create appointment button accessible on mobile", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		const createBtn = page.getByRole("link", { name: /nova|agendar|criar/i });
		if (await createBtn.isVisible()) {
			const box = await createBtn.boundingBox();
			expect(box).not.toBeNull();
			if (box) {
				expect(box.height).toBeGreaterThanOrEqual(36);
			}
		}
	});
});

test.describe("Responsive appointments — desktop 1280px", () => {
	test.use({ viewport: { width: 1280, height: 720 } });

	test("appointments page loads without horizontal overflow at 1280px", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/appointments/);
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});
});
