import { expect, type Page } from "@playwright/test";

/** Picks a day in the shadcn calendar, moving to the next month when needed. */
export async function pickDay(page: Page, daysAhead: number): Promise<void> {
	const date = new Date(Date.now() + daysAhead * 86_400_000);
	const day = page.locator(
		`[data-slot="popover-content"] button[data-day="${date.toLocaleDateString("pt-BR")}"]`,
	);
	await page
		.locator('[data-slot="popover-content"] button[data-day]')
		.first()
		.waitFor();
	if ((await day.count()) === 0) {
		await page
			.locator('[data-slot="popover-content"]')
			.getByRole("button", { name: /next month|próximo mês/i })
			.click();
	}
	await day.first().click();
}

export async function noHorizontalOverflow(page: Page): Promise<void> {
	await expect
		.poll(() =>
			page.evaluate(
				() => document.documentElement.scrollWidth - window.innerWidth,
			),
		)
		.toBeLessThanOrEqual(0);
}

/** Opens the app's page and waits for the client data fetching to settle. */
export async function open(page: Page, path: string): Promise<void> {
	await page.goto(path);
	await page.waitForLoadState("networkidle");
}
