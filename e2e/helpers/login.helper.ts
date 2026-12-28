import type { Page } from "@playwright/test";
import { ACCOUNTS, type Credentials, type SeedRole } from "./accounts";
import { tokenFor } from "./api";

/**
 * Starts an authenticated session without driving the login form (which has its
 * own specs): same localStorage entry and cookie that setStoredToken writes.
 */
export async function loginAs(
	page: Page,
	who: SeedRole | Credentials,
): Promise<void> {
	const token = await tokenFor(who);
	await page.goto("/terms-of-service");
	await page.evaluate((value) => {
		localStorage.setItem("authToken", value);
		// biome-ignore lint/suspicious/noDocumentCookie: mirrors setStoredToken
		document.cookie = `token=${value}; path=/`;
	}, token);
	await page.goto("/dashboard");
	await page.waitForURL("**/dashboard**");
}

export async function loginViaForm(
	page: Page,
	who: SeedRole | Credentials,
): Promise<void> {
	const { email, password } = typeof who === "string" ? ACCOUNTS[who] : who;
	await page.goto("/auth/login");
	await page
		.locator('[data-testid="login-form"][data-hydrated="true"]')
		.waitFor();
	await page.getByLabel(/e-?mail/i).fill(email);
	await page.getByLabel("Senha", { exact: true }).fill(password);
	await page
		.getByTestId("login-form")
		.getByRole("button", { name: /entrar/i })
		.click();
}
