import { expect, test } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";

// ---------------------------------------------------------------------------
// Happy paths — admin navigating the panel
// ---------------------------------------------------------------------------

test.describe("Painel Admin — happy paths", () => {
	test("admin navigates to /admin — dashboard loads with 'Painel Administrativo' heading", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with seeded admin account",
		);

		await loginAs(page, "admin");
		await page.goto("/admin");
		await page.waitForLoadState("networkidle");

		await expect(
			page.getByRole("heading", { name: /painel administrativo/i }),
		).toBeVisible();
	});

	test("admin navigates to /admin/users — users list is visible", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with seeded admin account",
		);

		await loginAs(page, "admin");
		await page.goto("/admin/users");
		await page.waitForLoadState("networkidle");

		// PageHeader renders the title "Usuários"
		await expect(
			page.getByRole("heading", { name: /usuários/i }),
		).toBeVisible();
	});

	test("admin navigates to /admin/billing — financial module overview loads", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with seeded admin account",
		);

		await loginAs(page, "admin");
		await page.goto("/admin/billing");
		await page.waitForLoadState("networkidle");

		// Billing page renders "Módulo Financeiro" heading
		await expect(
			page.getByRole("heading", { name: /módulo financeiro/i }),
		).toBeVisible();

		// At least one of the section cards must be present (e.g. Planos)
		await expect(page.getByRole("link", { name: /planos/i })).toBeVisible();
	});

	test("admin navigates to /admin/usage — platform usage stats load", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with seeded admin account",
		);

		await loginAs(page, "admin");
		await page.goto("/admin/usage");
		await page.waitForLoadState("networkidle");

		// AdminUsageView renders "Uso da Plataforma" heading
		await expect(
			page.getByRole("heading", { name: /uso da plataforma/i }),
		).toBeVisible();

		// At least the "Total de usuários" stat card must be present
		await expect(page.getByText(/total de usuários/i)).toBeVisible();
	});
});

// ---------------------------------------------------------------------------
// Access control — non-admin roles are redirected
// ---------------------------------------------------------------------------

test.describe("Painel Admin — controle de acesso", () => {
	test("professional role cannot access /admin — is redirected away", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/admin");
		await page.waitForLoadState("networkidle");

		// The app redirects non-admins to /dashboard (see admin-view.tsx useEffect)
		await expect(page).not.toHaveURL(/\/admin$/);
	});

	test("patient role cannot access /admin — is redirected away", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/admin");
		await page.waitForLoadState("networkidle");

		// The app redirects non-admins to /auth (see admin-view.tsx useEffect when
		// isAuthenticated is false or role lacks admin:access)
		await expect(page).not.toHaveURL(/\/admin$/);
	});

	test("unauthenticated user accessing /admin is redirected to /auth/login", async ({
		page,
	}) => {
		await page.goto("/admin");

		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("professional role cannot access /admin/users — is redirected away", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/admin/users");
		await page.waitForLoadState("networkidle");

		// UsersListContent redirects non-admins to /dashboard
		await expect(page).not.toHaveURL(/\/admin\/users/);
	});

	test("professional role cannot access /admin/usage — is redirected away", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.goto("/admin/usage");
		await page.waitForLoadState("networkidle");

		// AdminUsageView redirects non-admins to /dashboard
		await expect(page).not.toHaveURL(/\/admin\/usage/);
	});
});

// ---------------------------------------------------------------------------
// Admin billing sub-routes
// ---------------------------------------------------------------------------

test.describe("Painel Admin — sub-rotas de billing", () => {
	test("admin navigates to /admin/billing/plans — plans page loads", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with seeded admin account",
		);

		await loginAs(page, "admin");
		await page.goto("/admin/billing/plans");
		await page.waitForLoadState("networkidle");

		// URL should still be /admin/billing/plans (not redirected)
		await expect(page).toHaveURL(/\/admin\/billing\/plans/);
	});

	test("admin navigates to /admin/billing/subscriptions — subscriptions page loads", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with seeded admin account",
		);

		await loginAs(page, "admin");
		await page.goto("/admin/billing/subscriptions");
		await page.waitForLoadState("networkidle");

		await expect(page).toHaveURL(/\/admin\/billing\/subscriptions/);
	});
});
