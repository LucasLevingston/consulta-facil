import type { Locator, Page } from "@playwright/test";

export class LoginPage {
	readonly page: Page;
	readonly emailInput: Locator;
	readonly passwordInput: Locator;
	readonly submitButton: Locator;
	readonly forgotPasswordLink: Locator;

	constructor(page: Page) {
		this.page = page;
		this.emailInput = page.getByLabel(/e-?mail/i);
		this.passwordInput = page.getByLabel(/senha|password/i);
		this.submitButton = page.getByRole("button", { name: /entrar|login/i });
		this.forgotPasswordLink = page.getByRole("link", {
			name: /esqueci|forgot/i,
		});
	}

	async goto(): Promise<void> {
		await this.page.goto("/auth/login");
	}

	async login(email: string, password: string): Promise<void> {
		await this.emailInput.fill(email);
		await this.passwordInput.fill(password);
		await this.submitButton.click();
	}
}
