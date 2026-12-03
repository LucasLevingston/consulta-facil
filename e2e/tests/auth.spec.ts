import { expect, test } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";
import { logout } from "../helpers/logout.helper";

// ---------------------------------------------------------------------------
// Happy paths
// ---------------------------------------------------------------------------

test.describe("Login — happy path", () => {
	test("valid credentials redirect to /dashboard", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded test accounts",
		);

		await page.goto("/auth/login");
		await page.getByTestId("login-form").waitFor();

		await page
			.getByLabel(/e-?mail/i)
			.fill(process.env.E2E_PATIENT_EMAIL ?? "patient@test.com");
		await page
			.getByLabel(/senha|password/i)
			.fill(process.env.E2E_PATIENT_PASSWORD ?? "Test@1234");
		await page
			.getByTestId("login-form")
			.getByRole("button", { name: /entrar/i })
			.click();

		await expect(page).toHaveURL(/\/dashboard/);
	});
});

test.describe("Logout — happy path", () => {
	test("logout redirects to /auth/login", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded test accounts",
		);

		await loginAs(page, "patient");
		await logout(page);

		await expect(page).toHaveURL(/\/auth\/login/);
	});
});

test.describe("Register — happy path", () => {
	test("valid registration data transitions to post-register route", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with unique e-mail per run",
		);

		const uniqueEmail = `e2e+${Date.now()}@test.com`;

		await page.goto("/auth/register");
		await page.getByTestId("register-form").waitFor();

		await page.getByLabel(/nome/i).fill("Teste E2E");
		await page.getByLabel(/cpf/i).fill("12345678909");
		await page.getByLabel(/e-?mail/i).fill(uniqueEmail);
		// Use exact match to distinguish "Senha" from "Confirmar senha"
		await page.getByLabel("Senha").fill("Test@1234!");
		await page.getByLabel(/confirmar senha/i).fill("Test@1234!");
		await page.getByRole("button", { name: /criar conta/i }).click();

		// After successful registration the app auto-logs in and pushes to
		// /auth/complete-profile (or /dashboard if profile is complete)
		await expect(page).toHaveURL(/\/(auth\/complete-profile|dashboard)/);
	});
});

// ---------------------------------------------------------------------------
// Error / validation paths
// ---------------------------------------------------------------------------

test.describe("Login — error paths", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/auth/login");
		await page.waitForLoadState("networkidle");
		await page.getByTestId("login-form").waitFor();
		// Wait for React hydration: native submit fires if clicked before React attaches handlers
		await page.waitForFunction(() => {
			const el = document.querySelector('[data-testid="login-form"]');
			return (
				!!el &&
				Object.getOwnPropertyNames(el).some((k) => k.startsWith("__react"))
			);
		});
	});

	test("wrong password shows error toast", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend to return 401",
		);

		await page
			.getByLabel(/e-?mail/i)
			.fill(process.env.E2E_PATIENT_EMAIL ?? "patient@test.com");
		await page.getByLabel(/senha|password/i).fill("wrong-password-123");
		await page
			.getByTestId("login-form")
			.getByRole("button", { name: /entrar/i })
			.click();

		// LoginContent calls toast.error("E-mail ou senha incorretos.")
		await expect(page.getByText(/e-mail ou senha incorretos/i)).toBeVisible();
	});

	test("empty email shows inline validation error", async ({ page }) => {
		// Client-side Zod validation — no backend needed.
		await page.getByLabel(/senha|password/i).fill("Test@1234");
		await page
			.getByTestId("login-form")
			.getByRole("button", { name: /entrar/i })
			.click();

		// loginSchema: z.string().email("E-mail inválido")
		await expect(page.getByText(/e-mail inválido/i)).toBeVisible();
	});
});

test.describe("Forgot password — paths", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/auth/forgot-password");
		await page.waitForLoadState("networkidle");
		await page.getByTestId("forgot-form").waitFor();
		// Wait for React hydration: native submit fires if clicked before React attaches handlers
		await page.waitForFunction(() => {
			const el = document.querySelector('[data-testid="forgot-form"]');
			return (
				!!el &&
				Object.getOwnPropertyNames(el).some((k) => k.startsWith("__react"))
			);
		});
	});

	test("valid email shows email-sent confirmation screen", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend to accept the request",
		);

		await page
			.getByLabel(/e-?mail/i)
			.fill(process.env.E2E_PATIENT_EMAIL ?? "patient@test.com");
		await page.getByRole("button", { name: /enviar instruções/i }).click();

		// ForgotPasswordContent swaps to AuthEmailSentConfirmation on success —
		// the heading "Verifique seu e-mail" becomes visible.
		await expect(
			page.getByRole("heading", { name: /verifique seu e-mail/i }),
		).toBeVisible();
	});

	test("invalid email format shows inline validation error", async ({
		page,
	}) => {
		// Client-side Zod validation — no backend needed.
		await page.getByLabel(/e-?mail/i).fill("not-an-email");
		await page.getByRole("button", { name: /enviar instruções/i }).click();

		// emailSchema: z.string().email("E-mail inválido")
		await expect(page.getByText(/e-mail inválido/i)).toBeVisible();
	});
});

// ---------------------------------------------------------------------------
// Navigation / redirect paths
// ---------------------------------------------------------------------------

test.describe("Navigation guards", () => {
	test("already authenticated user is redirected away from /auth/login", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend to establish session",
		);

		await loginAs(page, "patient");

		// Try to revisit the login page while authenticated.
		// src/proxy.ts redirects auth routes to DEFAULT_LOGIN_REDIRECT (/dashboard)
		// when a session cookie is present.
		await page.goto("/auth/login");

		await expect(page).not.toHaveURL(/\/auth\/login/);
	});

	test("unauthenticated access to protected route redirects to /auth/login", async ({
		page,
	}) => {
		// No session needed — navigate cold.
		// src/proxy.ts redirects non-public, non-auth routes to /auth/login
		// when no token cookie is present.
		await page.goto("/dashboard");

		await expect(page).toHaveURL(/\/auth\/login/);
	});
});
