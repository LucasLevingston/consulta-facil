import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";

export class AppointmentsPage {
	readonly page: Page;
	readonly table: Locator;
	readonly createButton: Locator;
	readonly searchInput: Locator;
	readonly emptyState: Locator;

	constructor(page: Page) {
		this.page = page;
		this.table = page.getByTestId("appointments-table");
		this.createButton = page.getByRole("button", {
			name: /nova consulta|novo agendamento|agendar|criar/i,
		});
		this.searchInput = page.getByRole("searchbox").or(
			page.getByPlaceholder(/buscar|pesquisar|search/i),
		);
		this.emptyState = page.getByTestId("appointments-empty").or(
			page.getByText(/nenhum agendamento|no appointments/i),
		);
	}

	async goto(): Promise<void> {
		await this.page.goto("/dashboard/appointments");
	}

	async assertList(): Promise<void> {
		await expect(this.table).toBeVisible();
	}

	async openCreate(): Promise<void> {
		await this.createButton.click();
	}

	async searchBy(query: string): Promise<void> {
		await this.searchInput.fill(query);
	}

	async assertEmpty(): Promise<void> {
		await expect(this.emptyState).toBeVisible();
	}
}
