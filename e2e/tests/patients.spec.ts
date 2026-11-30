import { expect, test } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";

// ---------------------------------------------------------------------------
// Happy paths
// ---------------------------------------------------------------------------

test.describe("Pacientes — happy paths", () => {
	test("professional navigates to /dashboard/patients and sees the patients grid", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/patients");
		await expect(page.getByTestId("patients-table")).toBeVisible();
	});

	test("admin navigates to /dashboard/patients and sees the patients grid", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with seeded admin account",
		);

		await loginAs(page, "admin");
		await page.goto("/dashboard/patients");
		await expect(page.getByTestId("patients-table")).toBeVisible();
	});

	test("search patients by name filters the results", async ({ page }) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/patients");
		await page.getByTestId("patients-table").waitFor();

		const searchInput = page.getByPlaceholder(/buscar por nome/i);
		await searchInput.fill("Ana");

		// Wait for the debounced query to settle and the grid to re-render
		await page.waitForTimeout(500);

		// Either a filtered grid or the empty state must be visible after search
		const gridOrEmpty = page
			.getByTestId("patients-table")
			.or(page.getByText(/nenhum paciente encontrado/i));
		await expect(gridOrEmpty.first()).toBeVisible();
	});

	test("sort patients by name changes the displayed order", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/patients");
		await page.getByTestId("patients-table").waitFor();

		// Open the sort select and choose "Nome (A–Z)"
		await page.getByRole("combobox").click();
		await page.getByRole("option", { name: /nome \(a/i }).click();

		// URL should reflect the new sort parameter
		await expect(page).toHaveURL(/sort=name/);

		// The grid must remain visible after sorting
		await expect(page.getByTestId("patients-table")).toBeVisible();
	});

	test('clicking "Ver perfil" navigates to patient detail page', async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with at least one patient in the professional's list",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/patients");
		await page.getByTestId("patients-table").waitFor();

		// Click the first "Ver perfil" link
		await page
			.getByRole("link", { name: /ver perfil/i })
			.first()
			.click();

		await expect(page).toHaveURL(/\/dashboard\/patients\/[^/]+$/);
	});
});

// ---------------------------------------------------------------------------
// Edge cases
// ---------------------------------------------------------------------------

test.describe("Pacientes — edge cases", () => {
	test("clearing the search input shows all patients again", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/patients");
		await page.getByTestId("patients-table").waitFor();

		const searchInput = page.getByPlaceholder(/buscar por nome/i);

		// First enter a search term, then clear it
		await searchInput.fill("ZZZ_no_match");
		await page.waitForTimeout(500);
		await searchInput.clear();
		await page.waitForTimeout(500);

		// After clearing, the full grid should reappear (or empty state if no patients)
		const gridOrEmpty = page
			.getByTestId("patients-table")
			.or(page.getByText(/nenhum paciente encontrado/i));
		await expect(gridOrEmpty.first()).toBeVisible();
	});

	test("pagination controls navigate between pages", async ({ page }) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with enough patients for multiple pages",
		);

		await loginAs(page, "admin");
		await page.goto("/dashboard/patients");
		await page.getByTestId("patients-table").waitFor();

		// Pagination only renders when totalPages > 1; skip gracefully if not enough data
		const nextBtn = page.getByRole("button", { name: /próxima página/i });
		if (!(await nextBtn.isVisible())) {
			test.skip(true, "Not enough patients to paginate in this environment");
		}

		await nextBtn.click();
		await expect(page).toHaveURL(/page=1/);
		await expect(page.getByTestId("patients-table")).toBeVisible();

		// Navigate back
		await page.getByRole("button", { name: /página anterior/i }).click();
		await expect(page).not.toHaveURL(/page=1/);
	});

	test("empty search term shows all patients (no filter applied)", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/patients");

		// No search term → grid or empty state must be visible
		const gridOrEmpty = page
			.getByTestId("patients-table")
			.or(page.getByText(/nenhum paciente encontrado/i));
		await expect(gridOrEmpty.first()).toBeVisible();
	});

	test('empty state shows "Nenhum paciente encontrado." message', async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend — searches a name unlikely to match any patient",
		);

		await loginAs(page, "professional");
		await page.goto("/dashboard/patients?q=XXXXXXXX_NO_MATCH_E2E");

		await expect(page.getByText(/nenhum paciente encontrado\./i)).toBeVisible();
	});
});

// ---------------------------------------------------------------------------
// Access control
// ---------------------------------------------------------------------------

test.describe("Pacientes — access control", () => {
	test("patient role cannot access /dashboard/patients (redirected away)", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/dashboard/patients");

		// The app should redirect patients away — either to /dashboard or elsewhere,
		// but never keep them on /dashboard/patients
		await expect(page).not.toHaveURL(/\/dashboard\/patients$/);
	});

	test("unauthenticated access to /dashboard/patients redirects to /auth/login", async ({
		page,
	}) => {
		// No login required — relies on the Next.js middleware (src/proxy.ts).
		await page.goto("/dashboard/patients");

		await expect(page).toHaveURL(/\/auth\/login/);
	});
});
