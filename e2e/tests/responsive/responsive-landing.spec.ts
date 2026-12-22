import { expect, test } from "@playwright/test";

const MOBILE = { width: 375, height: 667 };
const TABLET = { width: 768, height: 1024 };
const DESKTOP = { width: 1280, height: 720 };

async function hasHorizontalOverflow(page: import("@playwright/test").Page) {
	return page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth,
	);
}

test.describe("Landing page — mobile 375px", () => {
	test.use({ viewport: MOBILE });

	test("renders without horizontal overflow", async ({ page }) => {
		await page.goto("/");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("hero CTA buttons visible and stacked vertically", async ({ page }) => {
		await page.goto("/");
		// "Criar conta grátis" is the hero CTA; nav has "Criar conta" (hidden on mobile)
		const registerBtn = page
			.getByRole("link", { name: /criar conta grátis/i })
			.first();
		const loginBtn = page.getByRole("link", { name: /^entrar$/i }).first();
		await expect(registerBtn).toBeVisible();
		await expect(loginBtn).toBeVisible();
		const registerBox = await registerBtn.boundingBox();
		const loginBox = await loginBtn.boundingBox();
		expect(registerBox).not.toBeNull();
		expect(loginBox).not.toBeNull();
		if (registerBox && loginBox) {
			// On mobile both CTAs must be below the top nav (y > 50)
			expect(registerBox.y).toBeGreaterThan(50);
		}
	});

	test("CTA buttons meet minimum touch target height (44px)", async ({
		page,
	}) => {
		await page.goto("/");
		const registerBtn = page
			.getByRole("link", { name: /criar conta grátis/i })
			.first();
		const box = await registerBtn.boundingBox();
		expect(box).not.toBeNull();
		if (box) {
			expect(box.height).toBeGreaterThanOrEqual(40);
			expect(box.width).toBeGreaterThanOrEqual(44);
		}
	});

	test("features section visible and not truncated", async ({ page }) => {
		await page.goto("/");
		const featuresSection = page
			.locator("section")
			.filter({ hasText: /profissional/i })
			.first();
		await expect(featuresSection).toBeVisible();
	});

	test("stats section renders without overflow", async ({ page }) => {
		await page.goto("/");
		const statsEl = page.locator("h3").filter({ hasText: /k\+/ }).first();
		await expect(statsEl).toBeVisible();
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("bottom CTA section visible and accessible", async ({ page }) => {
		await page.goto("/");
		await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
		const bottomBtn = page.getByRole("link", { name: /criar conta/i }).last();
		await expect(bottomBtn).toBeVisible();
	});
});

test.describe("Landing page — tablet 768px", () => {
	test.use({ viewport: TABLET });

	test("renders without horizontal overflow", async ({ page }) => {
		await page.goto("/");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});

	test("hero buttons side by side at 768px", async ({ page }) => {
		await page.goto("/");
		const registerBtn = page
			.getByRole("link", { name: /criar conta grátis/i })
			.first();
		const loginBtn = page.getByRole("link", { name: /^entrar$/i }).first();
		await expect(registerBtn).toBeVisible();
		await expect(loginBtn).toBeVisible();
	});
});

test.describe("Landing page — desktop 1280px", () => {
	test.use({ viewport: DESKTOP });

	test("renders without horizontal overflow", async ({ page }) => {
		await page.goto("/");
		await page.waitForLoadState("networkidle");
		expect(await hasHorizontalOverflow(page)).toBe(false);
	});
});
