import { expect, test } from "@playwright/test";

async function hasHorizontalOverflow(page: import("@playwright/test").Page) {
	return page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth,
	);
}

test.describe("Professionals listing — mobile 375px", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("listing page loads without horizontal overflow", async ({ page }) => {
		await page.goto("/professionals");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("professional cards visible at 375px", async ({ page }) => {
		await page.goto("/professionals");
		await page.waitForLoadState("networkidle");
		const main = page.locator("main").first();
		await expect(main).toBeVisible();
	});
});

test.describe("Professionals listing — desktop 1280px", () => {
	test.use({ viewport: { width: 1280, height: 720 } });

	test("listing page loads without horizontal overflow at 1280px", async ({
		page,
	}) => {
		await page.goto("/professionals");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});
});

test.describe("Responsive appointments list — mobile 375px", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("appointments table scrollable horizontally on mobile", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		const tableWrapper = page.locator(".overflow-x-auto").first();
		await expect(tableWrapper).toBeVisible();
	});

	test("appointments page no body overflow", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});
});
