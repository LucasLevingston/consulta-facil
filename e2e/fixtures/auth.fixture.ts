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
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account (E2E_PATIENT_EMAIL not configured)",
		);
		await loginAs(page, "patient");
		await use(page);
	},

	professionalPage: async ({ page }, use, testInfo) => {
		testInfo.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account (E2E_PROFESSIONAL_EMAIL not configured)",
		);
		await loginAs(page, "professional");
		await use(page);
	},

	adminPage: async ({ page }, use, testInfo) => {
		testInfo.skip(
			!process.env.E2E_ADMIN_EMAIL,
			"Requires live backend with seeded admin account (E2E_ADMIN_EMAIL not configured)",
		);
		await loginAs(page, "admin");
		await use(page);
	},
});

export { expect } from "@playwright/test";
