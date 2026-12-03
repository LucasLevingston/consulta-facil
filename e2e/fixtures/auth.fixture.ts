import { test as base, type Page } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";

type AuthFixtures = {
	authenticatedPage: Page;
	professionalPage: Page;
	adminPage: Page;
};

export const test = base.extend<AuthFixtures>({
	authenticatedPage: async ({ page }, use, testInfo) => {
		testInfo.skip(
			!process.env.NEXT_PUBLIC_API_URL,
			"Requires live backend (NEXT_PUBLIC_API_URL not configured)",
		);
		await loginAs(page, "patient");
		await use(page);
	},

	professionalPage: async ({ page }, use, testInfo) => {
		testInfo.skip(
			!process.env.NEXT_PUBLIC_API_URL,
			"Requires live backend (NEXT_PUBLIC_API_URL not configured)",
		);
		await loginAs(page, "professional");
		await use(page);
	},

	adminPage: async ({ page }, use, testInfo) => {
		testInfo.skip(
			!process.env.NEXT_PUBLIC_API_URL,
			"Requires live backend (NEXT_PUBLIC_API_URL not configured)",
		);
		await loginAs(page, "admin");
		await use(page);
	},
});

export { expect } from "@playwright/test";
