import { expect, test } from "../../fixtures/auth.fixture";
import type { SeedRole } from "../../helpers/accounts";
import { apiRequest, tokenFor } from "../../helpers/api";

// Telas do painel admin. admin.spec.ts cobre só /admin; aqui cada rota é checada.
const ADMIN_PAGES = [
	"/admin/users",
	"/admin/requests",
	"/admin/analytics/financial",
	"/admin/billing/plans",
	"/admin/billing/wallets",
];

// Endpoints da API protegidos por política de admin (ver AdminPolicy no backend).
const ADMIN_API = [
	"/users",
	"/admin/billing/features",
	"/admin/billing/commissions",
];

const NON_ADMIN_ROLES: SeedRole[] = ["patient", "professional"];

test.describe("Controle de acesso entre papéis", () => {
	for (const role of NON_ADMIN_ROLES) {
		for (const route of ADMIN_PAGES) {
			test(`${role} em ${route} é levado ao dashboard`, async ({ as }) => {
				const page = await as(role);
				await page.goto(route);
				await expect(page).toHaveURL(/\/dashboard/);
				await expect(page).not.toHaveURL(/\/admin/);
			});
		}

		for (const path of ADMIN_API) {
			test(`${role} recebe 403 em GET ${path}`, async () => {
				const response = await apiRequest(
					"GET",
					path,
					undefined,
					await tokenFor(role),
				);
				expect(response.status).toBe(403);
			});
		}
	}
});
