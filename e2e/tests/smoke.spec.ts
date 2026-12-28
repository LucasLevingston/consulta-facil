import type { Page } from "@playwright/test";
import { expect, test } from "../fixtures/auth.fixture";
import type { SeedRole } from "../helpers/accounts";
import { apiJson, tokenFor } from "../helpers/api";
import { open } from "../helpers/ui";

// Every screen of every role must load: no crash, no 5xx (auto fixture), no
// error state, no sideways scrolling.
const COMMON = [
	"/dashboard",
	"/dashboard/appointments",
	"/dashboard/profile",
	"/dashboard/messages",
	"/dashboard/procedure-requests",
	"/settings",
	"/settings/theme",
	"/professionals",
	"/clinics",
	"/laboratories",
];

const ROUTES: Record<SeedRole, string[]> = {
	patient: [
		...COMMON,
		"/dashboard/appointments/create",
		"/dashboard/exams",
		"/dashboard/dependents",
		"/dashboard/become-professional",
	],
	professional: [
		...COMMON,
		"/dashboard/appointments/create",
		"/dashboard/patients",
		"/dashboard/exams",
		"/dashboard/financial",
		"/dashboard/payments",
		"/dashboard/analytics",
		"/settings/services",
		"/settings/schedule",
		"/settings/my-clinic",
		"/settings/billing",
		"/settings/billing/change-plan",
		"/settings/billing/history",
		"/settings/billing/invoices",
		"/settings/billing/payment-method",
		"/settings/wallet",
		"/settings/coupons",
		"/settings/referrals",
	],
	admin: [
		"/dashboard",
		"/dashboard/users",
		"/dashboard/patients",
		"/dashboard/payments",
		"/dashboard/appointments",
		"/admin",
		"/admin/users",
		"/admin/requests",
		"/admin/payments",
		"/admin/usage",
		"/admin/analytics",
		"/admin/analytics/appointments",
		"/admin/analytics/financial",
		"/admin/analytics/referrals",
		"/admin/analytics/subscriptions",
		"/admin/analytics/users",
		"/admin/billing",
		"/admin/billing/commissions",
		"/admin/billing/coupons",
		"/admin/billing/features",
		"/admin/billing/invoices",
		"/admin/billing/payments",
		"/admin/billing/plans",
		"/admin/billing/referrals",
		"/admin/billing/settings",
		"/admin/billing/subscriptions",
		"/admin/billing/system-fees",
		"/admin/billing/wallets",
	],
	receptionist: [
		"/dashboard",
		"/dashboard/reception",
		"/dashboard/appointments",
		"/dashboard/patients",
		"/settings",
	],
};

const PUBLIC = [
	"/",
	"/pricing",
	"/trial",
	"/privacy-policy",
	"/terms-of-service",
	"/professionals",
	"/clinics",
	"/laboratories",
	"/auth/login",
	"/auth/register",
	"/auth/forgot-password",
	"/auth/magic-link",
];

async function assertHealthy(page: Page, route: string) {
	await open(page, route);
	await expect
		.soft(page, route)
		.toHaveURL(new RegExp(`${route.replace(/\//g, "\\/")}/?($|\\?)`));
	await expect
		.soft(page.getByRole("heading").first(), `${route}: título`)
		.toBeVisible();
	await expect
		.soft(
			page.getByText(
				/erro ao carregar|erro inesperado|algo deu errado|página não encontrada|application error/i,
			),
			`${route}: estado de erro`,
		)
		.toHaveCount(0);
	expect
		.soft(
			await page.evaluate(
				() => document.documentElement.scrollWidth - window.innerWidth,
			),
			`${route}: rolagem horizontal`,
		)
		.toBeLessThanOrEqual(0);
}

test.describe("Todas as telas carregam", () => {
	for (const [role, routes] of Object.entries(ROUTES) as [
		SeedRole,
		string[],
	][]) {
		for (const route of routes) {
			test(`${role}: ${route}`, async ({ as }) => {
				await assertHealthy(await as(role), route);
			});
		}
	}

	for (const route of PUBLIC) {
		test(`visitante: ${route}`, async ({ page }) => {
			await assertHealthy(page, route);
		});
	}

	test("visitante vê o perfil de um profissional e de uma clínica", async ({
		page,
	}) => {
		const clinics = await apiJson<{ id: string; name: string }[]>(
			"GET",
			"/clinics",
		);
		const professionals = await apiJson<{
			content: { id: string; name: string }[];
		}>("GET", "/professionals?page=0&size=1");
		await assertHealthy(page, `/professionals/${professionals.content[0].id}`);
		await expect(
			page.getByText(professionals.content[0].name).first(),
		).toBeVisible();
		await assertHealthy(page, `/clinics/${clinics[0].id}`);
		await expect(page.getByText(clinics[0].name).first()).toBeVisible();
	});

	test("rota inexistente mostra a página 404", async ({ as }) => {
		const page = await as("patient");
		const response = await page.goto("/dashboard/nao-existe");
		expect(response?.status()).toBe(404);
		await expect(page.getByText(/página não encontrada/i)).toBeVisible();
	});

	test("paciente não lê o prontuário de outra pessoa", async () => {
		const token = await tokenFor("patient");
		const me = await apiJson<{ id: string }>(
			"GET",
			"/users/me",
			undefined,
			await tokenFor("professional"),
		);
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/patients/${me.id}`,
			{
				headers: { Authorization: `Bearer ${token}` },
			},
		);
		expect([403, 404]).toContain(response.status);
	});
});
