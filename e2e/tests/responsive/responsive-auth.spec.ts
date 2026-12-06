import { expect } from "@playwright/test";
import { test } from "../../fixtures/auth.fixture";

test.describe("Responsive auth — mobile 375px", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("login page renders at 375px", async ({ page }) => {
		await page.goto("/auth/login");
		await expect(
			page
				.getByTestId("login-form")
				.getByRole("button", { name: /entrar|login/i }),
		).toBeVisible();
	});

	test("login form fields accessible at 375px", async ({ page }) => {
		await page.goto("/auth/login");
		await expect(page.getByLabel(/e-?mail/i)).toBeVisible();
		await expect(page.getByLabel(/senha|password/i).first()).toBeVisible();
	});
});

test.describe("Responsive auth — desktop 1280px", () => {
	test.use({ viewport: { width: 1280, height: 720 } });

	test("login page renders at 1280px", async ({ page }) => {
		await page.goto("/auth/login");
		await expect(
			page
				.getByTestId("login-form")
				.getByRole("button", { name: /entrar|login/i }),
		).toBeVisible();
	});

	test("login form fields accessible at 1280px", async ({ page }) => {
		await page.goto("/auth/login");
		await expect(page.getByLabel(/e-?mail/i)).toBeVisible();
		await expect(page.getByLabel(/senha|password/i).first()).toBeVisible();
	});
});
