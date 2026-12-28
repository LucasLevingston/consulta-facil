import {
	type BrowserContext,
	test as base,
	expect,
	type Page,
} from "@playwright/test";
import type { Credentials, SeedRole } from "../helpers/accounts";
import { loginAs } from "../helpers/login.helper";

type Fixtures = {
	/** Fails the test on uncaught page errors or 5xx answers from the API. */
	health: {
		allow: (pattern: RegExp) => void;
		watch: (context: BrowserContext) => void;
	};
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
			const watch = (target: BrowserContext) => {
				target.on("weberror", (error) =>
					problems.push(`pageerror: ${error.error().message}`),
				);
				target.on("response", (response) => {
					const status = response.status();
					if (status < 400 || !response.url().includes("/v1/")) return;
					const line = `HTTP ${status} ${response.request().method()} ${response.url()}`;
					// Printed so that a failed CI run shows which call the API refused.
					console.log(`[api] ${line}`);
					if (status >= 500) problems.push(line);
				});
			};
			watch(context);
			await use({ allow: (pattern) => allowed.push(pattern), watch });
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
	as: async (
		{ browser, contextOptions, baseURL, viewport, health },
		use,
		testInfo,
	) => {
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
			health.watch(context);
			const page = await context.newPage();
			await loginAs(page, who);
			return page;
		});
		// The error-context file skips these pages: print what was on screen when a test fails.
		if (testInfo.status !== testInfo.expectedStatus) {
			for (const page of contexts.flatMap((c) => c.pages())) {
				const tree = await page
					.locator("body")
					.ariaSnapshot({ timeout: 2000 })
					.catch(() => "(indisponível)");
				console.log(`[screen] ${testInfo.title} ${page.url()}\n${tree}`);
			}
		}
		await Promise.all(contexts.map((c) => c.close()));
	},
});

export { expect } from "@playwright/test";
