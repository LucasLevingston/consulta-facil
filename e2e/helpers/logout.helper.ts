import type { Page } from "@playwright/test";

export async function logout(page: Page): Promise<void> {
	await page.getByTestId("user-menu").click();
	await page.getByTestId("logout-btn").click();
	await page.waitForURL((url) => !url.pathname.startsWith("/dashboard"));
}
