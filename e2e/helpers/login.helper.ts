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
	// Wait for React hydration before interacting — without this, clicking submit
	// triggers a native browser form GET instead of react-hook-form validation.
	await page.waitForFunction(() => {
		const el = document.querySelector('[data-testid="login-form"]');
		return (
			!!el &&
			Object.getOwnPropertyNames(el).some((k) => k.startsWith("__react"))
		);
	});
	await page.getByLabel(/e-?mail/i).fill(email);
	await page.getByLabel(/senha|password/i).fill(password);
	await page
		.getByTestId("login-form")
		.getByRole("button", { name: /entrar|login/i })
		.click();
	await page.waitForURL("**/dashboard**");
}
