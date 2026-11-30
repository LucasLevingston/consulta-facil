import { test as base, type Page } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";

type AuthFixtures = {
	authenticatedPage: Page;
	professionalPage: Page;
	adminPage: Page;
};

export const test = base.extend<AuthFixtures>({
	authenticatedPage: async ({ page }, use) => {
		await loginAs(page, "patient");
		await use(page);
	},

	professionalPage: async ({ page }, use) => {
		await loginAs(page, "professional");
		await use(page);
	},

	adminPage: async ({ page }, use) => {
		await loginAs(page, "admin");
		await use(page);
	},
});

export { expect } from "@playwright/test";
