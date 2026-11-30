import type { Page } from "@playwright/test";

export async function waitForPageLoad(page: Page): Promise<void> {
	await page.waitForLoadState("networkidle");
}
