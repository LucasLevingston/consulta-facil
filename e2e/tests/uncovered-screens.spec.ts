import type { ConsoleMessage, Page } from "@playwright/test";
import { expect, test } from "../fixtures/auth.fixture";
import type { SeedRole } from "../helpers/accounts";
import { noHorizontalOverflow } from "../helpers/ui";

// Telas de src/app que nenhum outro spec abria. Cada teste confere: a página
// carrega, não há erro de console nem exceção, nenhuma resposta 5xx e não há
// rolagem horizontal (os projetos mobile e tablet medem no viewport do aparelho).

const SUCCESS_ROUTE = "/dashboard/appointments/create/success";
const GOOGLE_CALLBACK_ROUTE = "/auth/google-callback";
const ROLES: SeedRole[] = ["patient", "professional", "admin", "receptionist"];

function watchProblems(page: Page): string[] {
	const problems: string[] = [];
	page.on("console", (message: ConsoleMessage) => {
		if (message.type() === "error") {
			problems.push(`console: ${message.text()}`);
		}
	});
	page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
	page.on("response", (response) => {
		if (response.status() >= 500) {
			problems.push(`HTTP ${response.status()} ${response.url()}`);
		}
	});
	return problems;
}

test.describe("Telas sem cobertura E2E", () => {
	test("visitante: callback do Google sem token volta ao login", async ({
		page,
	}) => {
		const problems = watchProblems(page);

		const response = await page.goto(GOOGLE_CALLBACK_ROUTE);
		expect(response?.status(), "status HTTP da carga").toBeLessThan(500);

		// Sem token na fragmentação, o componente redireciona para o login.
		await expect(page).toHaveURL(/\/auth\/login/);
		await expect(page.getByRole("heading").first()).toBeVisible();
		await page.waitForLoadState("networkidle");

		await noHorizontalOverflow(page);
		expect(problems, "erros na página").toEqual([]);
	});

	for (const role of ROLES) {
		test(`${role}: tela de solicitação enviada carrega`, async ({ as }) => {
			const page = await as(role);
			const problems = watchProblems(page);

			const response = await page.goto(SUCCESS_ROUTE);
			expect(response?.status(), "status HTTP da carga").toBeLessThan(500);

			await expect(page).toHaveURL(new RegExp(`${SUCCESS_ROUTE}/?$`));
			await expect(
				page.getByRole("heading", { name: /solicitação de consulta/i }),
			).toBeVisible();
			await expect(
				page.getByRole("link", { name: "Nova Consulta" }),
			).toBeVisible();
			await page.waitForLoadState("networkidle");

			await noHorizontalOverflow(page);
			expect(problems, "erros na página").toEqual([]);
		});
	}
});
