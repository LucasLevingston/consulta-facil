import { expect, type Page, type Request } from "@playwright/test";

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
	const pending = new Map<string, number>();
	const seen = new Map<string, number>();
	page.on("request", (request) => {
		const key = `${request.method()} ${request.url().split("?")[0]}`;
		pending.set(key, (pending.get(key) ?? 0) + 1);
		seen.set(key, (seen.get(key) ?? 0) + 1);
	});
	const settle = (request: Request) => {
		const key = `${request.method()} ${request.url().split("?")[0]}`;
		pending.set(key, (pending.get(key) ?? 0) - 1);
	};
	page.on("requestfinished", settle);
	page.on("requestfailed", settle);
	await page.goto(path);
	try {
		await page.waitForLoadState("networkidle", { timeout: 20_000 });
	} catch (error) {
		// Says which call keeps the page busy, so a failed CI run can be diagnosed.
		const top = [...seen].sort((a, b) => b[1] - a[1]).slice(0, 10);
		const open = [...pending].filter(([, count]) => count > 0);
		console.log(`[network] ${path} pending=${JSON.stringify(open)}`);
		console.log(`[network] ${path} most requested=${JSON.stringify(top)}`);
		throw error;
	}
}
