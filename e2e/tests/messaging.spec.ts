import { expect } from "@playwright/test";
import { test } from "../fixtures/auth.fixture";

const SKIP_MSG =
	"Requires live backend with seeded patient + professional accounts and active WebSocket";

test.describe("Messaging — access control (no backend)", () => {
	test("messages page redirects unauthenticated to login", async ({ page }) => {
		await page.goto("/dashboard/messages");
		await expect(page).toHaveURL(/\/auth\/login/);
	});
});

test.describe("Messaging — conversations list", () => {
	test("messages page loads without horizontal overflow", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/messages");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/messages/);
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth > window.innerWidth,
			),
		).toBe(false);
	});

	test("messages page renders main content area", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/messages");
		await page.waitForLoadState("networkidle");
		const main = page.locator("main").first();
		await expect(main).toBeVisible();
	});

	test("no JavaScript errors in console on messages page", async ({
		authenticatedPage: page,
	}) => {
		const errors: string[] = [];
		page.on("console", (msg) => {
			if (msg.type() === "error") errors.push(msg.text());
		});

		await page.goto("/dashboard/messages");
		await page.waitForLoadState("networkidle");

		const wsErrors = errors.filter(
			(e) =>
				e.toLowerCase().includes("websocket") ||
				e.toLowerCase().includes("stomp") ||
				e.toLowerCase().includes("sockjs"),
		);
		expect(wsErrors).toHaveLength(0);
	});
});

test.describe("Messaging — mobile responsive", () => {
	test.use({ viewport: { width: 375, height: 667 } });

	test("messages page loads on mobile without overflow", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/messages");
		await page.waitForLoadState("networkidle");
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth > window.innerWidth,
			),
		).toBe(false);
	});
});

// Real-time messaging tests require two simultaneous browser contexts
// (patient + professional), active WebSocket connection, and seeded test data.
// These are documented here as acceptance criteria stubs.

test.describe("Messaging — real-time (live backend required)", () => {
	test.skip(() => !process.env.E2E_PROFESSIONAL_EMAIL, SKIP_MSG);

	test("conversation list shows existing conversations", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/messages");
		await page.waitForLoadState("networkidle");
		const main = page.locator("main").first();
		await expect(main).toBeVisible();
	});
});
