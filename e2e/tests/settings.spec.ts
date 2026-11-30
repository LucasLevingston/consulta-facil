import { expect, test } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";

// ---------------------------------------------------------------------------
// Schedule settings — happy paths
// ---------------------------------------------------------------------------

test.describe("Settings/Schedule — happy paths", () => {
	test("professional navigates to /settings/schedule — schedule form is visible", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/settings/schedule");
		await page.waitForLoadState("networkidle");

		await expect(
			page.getByRole("heading", { name: /horários de atendimento/i }),
		).toBeVisible();

		// Schedule form renders the week day rows section
		await expect(page.getByText(/dias da semana/i)).toBeVisible();

		// Save button is present
		await expect(
			page.getByRole("button", { name: /salvar horários/i }),
		).toBeVisible();
	});

	test("professional can toggle a day off — switch state changes", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/settings/schedule");
		await page.waitForLoadState("networkidle");

		// Wait for the schedule editor to fully render
		await expect(page.getByText(/dias da semana/i)).toBeVisible();

		// Find the first switch (Monday) and read its initial state
		const firstSwitch = page.getByRole("switch").first();
		await firstSwitch.waitFor({ state: "visible" });
		const initialChecked = await firstSwitch.isChecked();

		// Toggle the switch
		await firstSwitch.click();

		// Assert the state has flipped
		await expect(firstSwitch).toHaveAttribute(
			"data-state",
			initialChecked ? "unchecked" : "checked",
		);
	});

	test("professional applies global consultation settings to all days", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/settings/schedule");
		await page.waitForLoadState("networkidle");

		await expect(page.getByText(/configurações de consulta/i)).toBeVisible();

		// The "Apply to all days" button is accessible
		await expect(
			page.getByRole("button", { name: /aplicar a todos os dias/i }),
		).toBeVisible();

		// Change duration field
		const durationInput = page.getByLabel(/duração da consulta/i);
		await durationInput.fill("45");

		// Apply global settings
		await page
			.getByRole("button", { name: /aplicar a todos os dias/i })
			.click();

		// No error toast should appear; the page stays on schedule
		await expect(page).toHaveURL(/\/settings\/schedule/);
	});
});

// ---------------------------------------------------------------------------
// Services settings — happy paths
// ---------------------------------------------------------------------------

test.describe("Settings/Services — happy paths", () => {
	test("professional navigates to /settings/services — services list visible", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/settings/services");
		await page.waitForLoadState("networkidle");

		// Page header is rendered
		await expect(
			page.getByRole("heading", { name: /meus serviços/i }),
		).toBeVisible();

		// Services card heading is visible
		await expect(
			page.getByRole("heading", { name: /procedimentos/i }),
		).toBeVisible();
	});

	test("professional clicks 'Novo serviço' — dialog opens with form", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/settings/services");
		await page.waitForLoadState("networkidle");

		// Open new service dialog
		await page.getByRole("button", { name: /novo serviço/i }).click();

		// Dialog title becomes visible
		await expect(
			page.getByRole("dialog").getByRole("heading", { name: /novo serviço/i }),
		).toBeVisible();
	});

	test("new service dialog closes on Escape key", async ({ page }) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/settings/services");
		await page.waitForLoadState("networkidle");

		await page.getByRole("button", { name: /novo serviço/i }).click();

		// Confirm dialog is open
		const dialog = page.getByRole("dialog");
		await expect(dialog).toBeVisible();

		// Close via Escape key
		await page.keyboard.press("Escape");

		await expect(dialog).not.toBeVisible();
	});
});

// ---------------------------------------------------------------------------
// Access control — patient role
// ---------------------------------------------------------------------------

test.describe("Settings — patient role restrictions", () => {
	test("patient on /settings/schedule sees restriction message, not form", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings/schedule");
		await page.waitForLoadState("networkidle");

		// The schedule editor must NOT be rendered for patients
		await expect(
			page.getByRole("button", { name: /salvar horários/i }),
		).not.toBeVisible();

		// A message explaining the restriction is shown
		await expect(
			page.getByText(/apenas profissionais podem configurar/i),
		).toBeVisible();
	});

	test("patient on /settings/services sees restriction message, not service form", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings/services");
		await page.waitForLoadState("networkidle");

		// The "Novo serviço" button must NOT be rendered for patients
		await expect(
			page.getByRole("button", { name: /novo serviço/i }),
		).not.toBeVisible();

		// A message explaining the restriction is shown
		await expect(
			page.getByText(/apenas profissionais podem gerenciar/i),
		).toBeVisible();
	});
});

// ---------------------------------------------------------------------------
// Navigation guards — unauthenticated access
// ---------------------------------------------------------------------------

test.describe("Settings — navigation guards", () => {
	test("unauthenticated user is redirected to /auth/login from /settings/schedule", async ({
		page,
	}) => {
		await page.goto("/settings/schedule");

		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("unauthenticated user is redirected to /auth/login from /settings/services", async ({
		page,
	}) => {
		await page.goto("/settings/services");

		await expect(page).toHaveURL(/\/auth\/login/);
	});
});
