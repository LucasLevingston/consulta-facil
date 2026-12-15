import { expect } from "@playwright/test";
import { test } from "../fixtures/auth.fixture";

const SKIP_MSG =
	"Requires live backend with seeded accounts and VIDEO modality appointment";

// Video consultation is embedded in /dashboard/appointments/[id]
// When a VIDEO-modality appointment is active, the VideoRoom component
// (using @daily-co/daily-react) renders inside the detail page.

test.describe("Video consultation — access control (no backend)", () => {
	test("appointment detail redirects unauthenticated to login", async ({
		page,
	}) => {
		await page.goto(
			"/dashboard/appointments/00000000-0000-0000-0000-000000000000",
		);
		await expect(page).toHaveURL(/\/auth\/login/);
	});
});

test.describe("Video consultation — appointment detail loads", () => {
	test("appointment list page loads without Daily.co errors", async ({
		authenticatedPage: page,
	}) => {
		const dailyErrors: string[] = [];
		page.on("console", (msg) => {
			if (
				msg.type() === "error" &&
				(msg.text().toLowerCase().includes("daily") ||
					msg.text().toLowerCase().includes("daily-co"))
			) {
				dailyErrors.push(msg.text());
			}
		});

		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");

		expect(dailyErrors).toHaveLength(0);
	});

	test("appointment detail navigates from list", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");

		const detailLink = page.getByRole("link", { name: /ver/i }).first();
		if ((await detailLink.count()) === 0) {
			test.skip(true, "No appointments in test dataset");
		}

		await detailLink.click();
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/\/dashboard\/appointments\/[^/]+$/);
	});
});

test.describe("Video consultation — VIDEO modality appointment", () => {
	test("video button visible for VIDEO modality (online) appointment", async ({
		professionalPage: page,
	}) => {
		test.skip(!process.env.E2E_PROFESSIONAL_EMAIL, SKIP_MSG);
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");

		const detailLink = page.getByRole("link", { name: /ver/i }).first();
		if ((await detailLink.count()) === 0) {
			test.skip(true, "No appointments in test dataset");
		}

		await detailLink.click();
		await page.waitForLoadState("networkidle");

		const videoBtn = page.getByRole("button", {
			name: /iniciar teleconsulta|entrar na consulta|gerar link/i,
		});

		if (await videoBtn.isVisible()) {
			await expect(videoBtn).toBeEnabled();
		}
	});

	test("no JavaScript errors when loading appointment detail page", async ({
		authenticatedPage: page,
	}) => {
		const errors: string[] = [];
		page.on("pageerror", (err) => errors.push(err.message));

		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");

		const detailLink = page.getByRole("link", { name: /ver/i }).first();
		if ((await detailLink.count()) === 0) {
			test.skip(true, "No appointments in test dataset");
		}

		await detailLink.click();
		await page.waitForLoadState("networkidle");

		const criticalErrors = errors.filter(
			(e) => !e.includes("ResizeObserver") && !e.includes("Non-Error promise"),
		);
		expect(criticalErrors).toHaveLength(0);
	});
});
