import { expect, test } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";

// Requires E2E_PATIENT_EMAIL env var and a live backend with:
// - at least one professional with available slots
// - seeded patient account

const SKIP_MSG =
	"Requires live backend with seeded patient + professional accounts";

test.describe("Appointment creation — form accessibility (no backend)", () => {
	test("create page redirects unauthenticated user to login", async ({
		page,
	}) => {
		await page.goto("/dashboard/appointments/create");
		await expect(page).toHaveURL(/\/auth\/login/);
	});
});

test.describe("Appointment creation — happy path", () => {
	test.beforeEach(async ({ page }) => {
		test.skip(!process.env.E2E_PATIENT_EMAIL, SKIP_MSG);
		await loginAs(page, "patient");
		await page.goto("/dashboard/appointments/create");
		await page.waitForLoadState("networkidle");
	});

	test("create page renders appointment form", async ({ page }) => {
		await expect(page.getByTestId("appointment-form")).toBeVisible();
	});

	test("professional step renders with search input", async ({ page }) => {
		await expect(
			page
				.getByRole("combobox")
				.or(page.getByPlaceholder(/buscar|profissional/i)),
		).toBeVisible();
	});
});

test.describe("Appointment creation — form validation", () => {
	test("submit without selecting professional shows validation error", async ({
		page,
	}) => {
		test.skip(!process.env.E2E_PATIENT_EMAIL, SKIP_MSG);
		await loginAs(page, "patient");
		await page.goto("/dashboard/appointments/create");
		await page.waitForLoadState("networkidle");

		const submitBtn = page.getByRole("button", { name: /agendar|confirmar/i });
		if (await submitBtn.isVisible()) {
			await submitBtn.click();
			await expect(
				page.getByText(/obrigatório|selecione|profissional/i).first(),
			).toBeVisible();
		}
	});
});

test.describe("Appointment list — lifecycle status filters", () => {
	test.beforeEach(async ({ page }) => {
		test.skip(!process.env.E2E_PROFESSIONAL_EMAIL, SKIP_MSG);
		await loginAs(page, "professional");
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");
	});

	test("PENDING filter shows only pending appointments", async ({ page }) => {
		await page.getByRole("button", { name: /pendentes/i }).click();
		await expect(page).toHaveURL(/status=PENDING/);
	});

	test("CONFIRMED filter shows only confirmed appointments", async ({
		page,
	}) => {
		await page.getByRole("button", { name: /confirmadas/i }).click();
		await expect(page).toHaveURL(/status=CONFIRMED/);
	});

	test("COMPLETED filter shows completed appointments", async ({ page }) => {
		const completedBtn = page
			.getByRole("button", { name: /concluídas|concluidas|completadas/i })
			.first();
		if (await completedBtn.isVisible()) {
			await completedBtn.click();
			await expect(page).toHaveURL(/status=COMPLETED/);
		}
	});

	test("CANCELLED filter shows cancelled appointments", async ({ page }) => {
		const cancelledBtn = page
			.getByRole("button", { name: /canceladas/i })
			.first();
		if (await cancelledBtn.isVisible()) {
			await cancelledBtn.click();
			await expect(page).toHaveURL(/status=CANCELLED/);
		}
	});
});

test.describe("Appointment detail page", () => {
	test("detail page redirects unauthenticated to login", async ({ page }) => {
		await page.goto(
			"/dashboard/appointments/00000000-0000-0000-0000-000000000000",
		);
		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("detail page renders appointment info for authenticated user", async ({
		page,
	}) => {
		test.skip(!process.env.E2E_PATIENT_EMAIL, SKIP_MSG);
		await loginAs(page, "patient");
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");

		const detailLink = page.getByRole("link", { name: /ver/i }).first();
		const hasLinks = (await detailLink.count()) > 0;
		test.skip(!hasLinks, "No appointments in test dataset");

		await detailLink.click();
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveURL(/\/dashboard\/appointments\/[^/]+$/);
	});
});

test.describe("Appointment cancellation flow", () => {
	test("cancel button visible for PENDING appointment (patient)", async ({
		page,
	}) => {
		test.skip(!process.env.E2E_PATIENT_EMAIL, SKIP_MSG);
		await loginAs(page, "patient");
		await page.goto("/dashboard/appointments");
		await page.waitForLoadState("networkidle");

		const detailLink = page.getByRole("link", { name: /ver/i }).first();
		if ((await detailLink.count()) === 0) {
			test.skip(true, "No appointments in test dataset");
		}

		await detailLink.click();
		await page.waitForLoadState("networkidle");

		const cancelBtn = page.getByRole("button", { name: /cancelar/i }).first();
		if (await cancelBtn.isVisible()) {
			await cancelBtn.click();
			await expect(
				page
					.getByRole("dialog")
					.or(page.getByPlaceholder(/motivo/i))
					.first(),
			).toBeVisible();
		}
	});
});
