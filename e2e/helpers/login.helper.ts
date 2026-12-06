import type { Page } from "@playwright/test";

type UserRole = "patient" | "professional" | "admin";

const credentials: Record<UserRole, { email: string; password: string }> = {
	patient: {
		email: process.env.E2E_PATIENT_EMAIL ?? "patient@test.com",
		password: process.env.E2E_PATIENT_PASSWORD ?? "Test@1234",
	},
	professional: {
		email: process.env.E2E_PROFESSIONAL_EMAIL ?? "professional@test.com",
		password: process.env.E2E_PROFESSIONAL_PASSWORD ?? "Test@1234",
	},
	admin: {
		email: process.env.E2E_ADMIN_EMAIL ?? "admin@test.com",
		password: process.env.E2E_ADMIN_PASSWORD ?? "Test@1234",
	},
};

export async function loginAs(page: Page, role: UserRole): Promise<void> {
	const { email, password } = credentials[role];
	await page.goto("/auth/login");
	await page.waitForLoadState("networkidle");
	// Wait for useEffect to set data-hydrated="true" — reliable signal that React
	// has mounted LoginForm and form.handleSubmit is attached.
	await page.waitForSelector(
		'[data-testid="login-form"][data-hydrated="true"]',
		{
			timeout: 15000,
		},
	);
	await page.getByLabel(/e-?mail/i).fill(email);
	await page.getByLabel(/senha|password/i).fill(password);
	await page
		.getByTestId("login-form")
		.getByRole("button", { name: /entrar|login/i })
		.click();
	await page.waitForURL("**/dashboard**");
}
