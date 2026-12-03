import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";

export class PatientsPage {
	readonly page: Page;
	readonly table: Locator;
	readonly searchInput: Locator;
	readonly emptyState: Locator;

	constructor(page: Page) {
		this.page = page;
		this.table = page.getByTestId("patients-table");
		this.searchInput = page.getByRole("searchbox").or(
			page.getByPlaceholder(/buscar|pesquisar|search/i),
		);
		this.emptyState = page.getByTestId("patients-empty").or(
			page.getByText(/nenhum paciente|no patients/i),
		);
	}

	async goto(): Promise<void> {
		await this.page.goto("/dashboard/patients");
	}

	async assertList(): Promise<void> {
		await expect(this.table).toBeVisible();
	}

	async searchBy(name: string): Promise<void> {
		await this.searchInput.fill(name);
	}

	async clearSearch(): Promise<void> {
		await this.searchInput.clear();
	}

	async assertEmpty(): Promise<void> {
		await expect(this.emptyState).toBeVisible();
	}
}
