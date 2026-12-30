import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import { createPatient, uniqueSuffix } from "../../helpers/factories";
import { open } from "../../helpers/ui";

type PlanRow = { id: string; name: string; slug: string; status: string };
type CouponRow = {
	id: string;
	code: string;
	description?: string | null;
	status: string;
};
type ValidationResult = { valid: boolean; message: string };

async function adminPlans(): Promise<PlanRow[]> {
	return apiJson<PlanRow[]>(
		"GET",
		"/admin/plans",
		undefined,
		await tokenFor("admin"),
	);
}

async function adminCoupons(): Promise<CouponRow[]> {
	return apiJson<CouponRow[]>(
		"GET",
		"/admin/billing/coupons/codes",
		undefined,
		await tokenFor("admin"),
	);
}

/** Plan created by the test, so the seeded plans are never deactivated. */
async function createTestPlan(): Promise<PlanRow> {
	const suffix = uniqueSuffix();
	return apiJson<PlanRow>(
		"POST",
		"/admin/plans",
		{
			slug: `e2e-plano-${suffix}`.toLowerCase(),
			name: `Plano E2E ${suffix}`,
			description: "Plano criado pelo teste E2E",
			tier: "e2e",
			billingPeriod: "MONTHLY",
			price: 10,
			frequency: 1,
			frequencyType: "months",
			features: ["Teste"],
			displayOrder: 999,
		},
		await tokenFor("admin"),
	);
}

test.describe("Admin: planos e cupons", () => {
	test("admin desativa um plano de teste; ele some da lista pública e os planos semeados não mudam", async ({
		adminPage: page,
	}) => {
		const plan = await createTestPlan();
		const othersBefore = (await adminPlans())
			.filter((p) => p.id !== plan.id)
			.map((p) => `${p.id}:${p.status}`);

		await open(page, "/admin/billing/plans");
		const row = page.getByRole("row").filter({ hasText: plan.name });
		await expect(row.getByText("Ativo", { exact: true })).toBeVisible();

		await row.getByRole("button", { name: "Desativar" }).click();
		await expect(
			page.getByText(`Plano "${plan.name}" desativado.`),
		).toBeVisible();
		await expect(row.getByText("Inativo", { exact: true })).toBeVisible();
		await expect(row.getByRole("button", { name: "Desativar" })).toHaveCount(0);

		await expect
			.poll(
				async () => (await adminPlans()).find((p) => p.id === plan.id)?.status,
			)
			.toBe("INACTIVE");

		const publicPlans = await apiJson<{ id: string }[]>(
			"GET",
			"/plans",
			undefined,
			await tokenFor("patient"),
		);
		expect(publicPlans.map((p) => p.id)).not.toContain(plan.id);

		const othersAfter = (await adminPlans())
			.filter((p) => p.id !== plan.id)
			.map((p) => `${p.id}:${p.status}`);
		expect(othersAfter).toEqual(othersBefore);
	});

	test("admin edita um cupom: muda descrição e status, e a validação recusa o cupom inativo", async ({
		adminPage: page,
	}) => {
		const suffix = uniqueSuffix();
		const code = `E2E${suffix}`.toUpperCase().slice(0, 16);
		const coupon = await apiJson<CouponRow>(
			"POST",
			"/admin/billing/coupons/codes",
			{
				code,
				description: "Cupom E2E original",
				type: "PERCENT",
				value: 10,
				maxUsesPerUser: 1,
			},
			await tokenFor("admin"),
		);

		await open(page, "/admin/billing/coupons");
		const row = page.getByRole("row").filter({ hasText: code });
		await expect(row.getByText("Ativo", { exact: true })).toBeVisible();
		await row.getByRole("button", { name: "Editar" }).click();

		const dialog = page.getByRole("dialog", {
			name: `Editar Cupom — ${code}`,
		});
		await dialog.getByLabel("Descrição").fill("Cupom E2E editado");
		await dialog.getByRole("combobox").click();
		await page.getByRole("option", { name: "Inativo" }).click();
		await dialog.getByRole("button", { name: "Salvar" }).click();
		await expect(dialog).toBeHidden();
		await expect(row.getByText("Inativo", { exact: true })).toBeVisible();

		await expect
			.poll(async () => {
				const saved = (await adminCoupons()).find((c) => c.id === coupon.id);
				return `${saved?.status}|${saved?.description}`;
			})
			.toBe("INACTIVE|Cupom E2E editado");

		const patient = await createPatient("Validadora de Cupom");
		const response = await apiRequest(
			"POST",
			"/billing/coupons/validate",
			{ code, amount: 100 },
			await tokenFor(patient),
		);
		const result = (await response.json()) as ValidationResult;
		expect(result.valid).toBe(false);
		expect(result.message).toBe("Cupom inativo");
	});
});
