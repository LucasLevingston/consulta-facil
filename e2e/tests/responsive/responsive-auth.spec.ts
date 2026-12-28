import { expect, test } from "../../fixtures/auth.fixture";

async function hasHorizontalOverflow(page: import("@playwright/test").Page) {
	return page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth,
	);
}

test.describe("Responsive auth — mobile 375px", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("login page renders without horizontal overflow", async ({ page }) => {
		await page.goto("/auth/login");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("login form fields accessible at 375px", async ({ page }) => {
		await page.goto("/auth/login");
		await expect(page.getByLabel(/e-?mail/i)).toBeVisible();
		await expect(page.getByLabel(/senha|password/i).first()).toBeVisible();
	});

	test("login submit button meets touch target height (40px+)", async ({
		page,
	}) => {
		await page.goto("/auth/login");
		const submitBtn = page
			.getByTestId("login-form")
			.getByRole("button", { name: /entrar|login/i });
		await expect(submitBtn).toBeVisible();
		const box = await submitBtn.boundingBox();
		expect(box).not.toBeNull();
		if (box) {
			expect(box.height).toBeGreaterThanOrEqual(40);
		}
	});

	test("register page renders without horizontal overflow", async ({
		page,
	}) => {
		await page.goto("/auth/register");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("forgot password page renders without overflow", async ({ page }) => {
		await page.goto("/auth/forgot-password");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});
});

test.describe("Responsive auth — desktop 1280px", () => {
	test.use({ viewport: { width: 1280, height: 720 } });

	test("login page renders without horizontal overflow at 1280px", async ({
		page,
	}) => {
		await page.goto("/auth/login");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("login form fields accessible at 1280px", async ({ page }) => {
		await page.goto("/auth/login");
		await expect(page.getByLabel(/e-?mail/i)).toBeVisible();
		await expect(page.getByLabel(/senha|password/i).first()).toBeVisible();
	});
});
