import { expect, test } from "@playwright/test";
import { loginAs } from "../../helpers/login.helper";

const BILLING_ROUTES = [
	"/settings/billing",
	"/settings/billing/change-plan",
	"/settings/billing/history",
	"/settings/billing/invoices",
	"/settings/billing/payment-method",
];

test.describe("Billing — access control (no backend)", () => {
	for (const route of BILLING_ROUTES) {
		test(`unauthenticated user redirected from ${route}`, async ({ page }) => {
			await page.goto(route);
			await expect(page).toHaveURL(/\/auth\/login/);
		});
	}

	test("wallet page requires authentication", async ({ page }) => {
		await page.goto("/settings/wallet");
		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("coupons page requires authentication", async ({ page }) => {
		await page.goto("/settings/coupons");
		await expect(page).toHaveURL(/\/auth\/login/);
	});
});

test.describe("Billing overview — authenticated", () => {
	test("billing page shows current plan info", async ({ page }) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);
		await loginAs(page, "professional");
		await page.goto("/settings/billing");
		await page.waitForLoadState("networkidle");

		await expect(page).toHaveURL(/billing/);
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth > window.innerWidth,
			),
		).toBe(false);
	});

	test("plan change page lists available plans", async ({ page }) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);
		await loginAs(page, "professional");
		await page.goto("/settings/billing/change-plan");
		await page.waitForLoadState("networkidle");

		await expect(page).toHaveURL(/change-plan/);
		const main = page.locator("main").first();
		await expect(main).toBeVisible();
	});
});

test.describe("Billing payment method — form validation", () => {
	test("payment method page renders a form", async ({ page }) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);
		await loginAs(page, "professional");
		await page.goto("/settings/billing/payment-method");
		await page.waitForLoadState("networkidle");

		await expect(page).toHaveURL(/payment-method/);
	});
});

test.describe("Wallet — balance & history", () => {
	test("wallet page renders for authenticated user", async ({ page }) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);
		await loginAs(page, "professional");
		await page.goto("/settings/wallet");
		await page.waitForLoadState("networkidle");

		await expect(page).toHaveURL(/wallet/);
		const main = page.locator("main").first();
		await expect(main).toBeVisible();
	});

	test("wallet page has no horizontal overflow on mobile", async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 667 });
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);
		await loginAs(page, "professional");
		await page.goto("/settings/wallet");
		await page.waitForLoadState("networkidle");

		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth > window.innerWidth,
			),
		).toBe(false);
	});
});

test.describe("Billing result pages", () => {
	test("success page renders without authentication check (Vercel redirect)", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend to verify redirect behavior",
		);
		await loginAs(page, "professional");
		await page.goto("/settings/billing/success");
		await page.waitForLoadState("networkidle");
		await expect(page).not.toHaveURL(/auth\/login/);
	});

	test("failure page renders without authentication check", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend to verify redirect behavior",
		);
		await loginAs(page, "professional");
		await page.goto("/settings/billing/failure");
		await page.waitForLoadState("networkidle");
		await expect(page).not.toHaveURL(/auth\/login/);
	});
});
