import { test as base, expect, type Page } from "@playwright/test";
import type { Credentials, SeedRole } from "../helpers/accounts";
import { loginAs } from "../helpers/login.helper";

type Fixtures = {
	/** Fails the test on uncaught page errors or 5xx answers from the API. */
	health: { allow: (pattern: RegExp) => void };
	authenticatedPage: Page;
	professionalPage: Page;
	adminPage: Page;
	receptionistPage: Page;
	as: (who: SeedRole | Credentials) => Promise<Page>;
};

export const test = base.extend<Fixtures>({
	health: [
		async ({ context }, use) => {
			const problems: string[] = [];
			const allowed: RegExp[] = [];
			context.on("weberror", (error) =>
				problems.push(`pageerror: ${error.error().message}`),
			);
			context.on("response", (response) => {
				if (response.status() >= 500) {
					problems.push(
						`HTTP ${response.status()} ${response.request().method()} ${response.url()}`,
					);
				}
			});
			await use({ allow: (pattern) => allowed.push(pattern) });
			expect(
				problems.filter((p) => !allowed.some((a) => a.test(p))),
				"erros de página ou respostas 5xx",
			).toEqual([]);
		},
		{ auto: true },
	],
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
	receptionistPage: async ({ page }, use) => {
		await loginAs(page, "receptionist");
		await use(page);
	},
	as: async ({ browser, contextOptions, baseURL, viewport }, use) => {
		const contexts: Awaited<ReturnType<typeof browser.newContext>>[] = [];
		await use(async (who) => {
			const context = await browser.newContext({
				...contextOptions,
				baseURL,
				viewport,
				locale: "pt-BR",
				timezoneId: "America/Fortaleza",
			});
			contexts.push(context);
			const page = await context.newPage();
			await loginAs(page, who);
			return page;
		});
		await Promise.all(contexts.map((c) => c.close()));
	},
});

export { expect } from "@playwright/test";
