import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";

export class DashboardPage {
	readonly page: Page;
	readonly heading: Locator;
	readonly nav: Locator;

	constructor(page: Page) {
		this.page = page;
		this.heading = page.getByTestId("dashboard-heading");
		this.nav = page.getByRole("navigation");
	}

	async goto(): Promise<void> {
		await this.page.goto("/dashboard");
	}

	async assertLoaded(): Promise<void> {
		await this.page.waitForURL("**/dashboard**");
		await expect(
			this.page
				.getByTestId("dashboard-heading")
				.or(
					this.page.getByRole("heading", { name: /dashboard|início|painel/i }),
				),
		).toBeVisible();
	}

	async navigateTo(module: string): Promise<void> {
		await this.nav.getByRole("link", { name: new RegExp(module, "i") }).click();
	}
}
