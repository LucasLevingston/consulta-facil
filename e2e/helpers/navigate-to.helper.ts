import type { Page } from "@playwright/test";
import { waitForPageLoad } from "./wait-for-page-load.helper";

export async function navigateTo(page: Page, path: string): Promise<void> {
	await page.goto(path);
	await waitForPageLoad(page);
}
