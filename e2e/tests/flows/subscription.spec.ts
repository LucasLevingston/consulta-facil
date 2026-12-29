import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	createPatient,
	createProfessional,
	type TestProfessional,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

// CI has no Mercado Pago credentials: these specs go as far as the hand-off.
let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Plano");
});

interface Plan {
	id: string;
	slug: string;
	price: number;
}

test.describe("Assinatura até o Mercado Pago", () => {
	test("escolher um plano pago envia o plano e segue para o checkout", async ({
		as,
		baseURL,
	}) => {
		const plans = await apiJson<Plan[]>(
			"GET",
			"/plans",
			undefined,
			await tokenFor(professional),
		);
		const paid = plans.filter((p) => Number(p.price) > 0);
		const page = await as(professional);
		const checkoutUrl = `${baseURL}/settings/billing/pending?checkout=e2e`;
		// Only the call that needs Mercado Pago is replaced.
		await page.route("**/subscriptions/checkout", (route) =>
			route.request().method() === "POST"
				? route.fulfill({
						json: { checkoutUrl, preferenceId: "e2e" },
						headers: { "Access-Control-Allow-Origin": "*" },
					})
				: route.continue(),
		);
		await open(page, "/settings/billing/change-plan");
		const sent = page.waitForRequest(
			(r) =>
				r.url().endsWith("/subscriptions/checkout") && r.method() === "POST",
		);
		await page.getByRole("button", { name: "Selecionar" }).first().click();
		await page.getByRole("button", { name: "Confirmar troca" }).click();
		const body = (await sent).postDataJSON() as { planId: string };
		expect(paid.flatMap((p) => [p.id, p.slug])).toContain(body.planId);
		await expect(page).toHaveURL(checkoutUrl);
	});

	test("a API responde sem erro 500 quando não há como cobrar", async () => {
		const token = await tokenFor(await createPatient("Checkout"));
		const plans = await apiJson<Plan[]>("GET", "/plans", undefined, token);
		const free = plans.find((p) => Number(p.price) <= 0);
		const paid = plans.find((p) => Number(p.price) > 0);
		const checkout = (planId: string) =>
			apiRequest("POST", "/subscriptions/checkout", { planId }, token);

		if (free) expect((await checkout(free.id)).status).toBe(400);
		expect((await checkout("plano-que-nao-existe")).status).toBe(400);
		expect((await checkout(paid?.id ?? "")).status).toBe(503);

		const mine = await apiRequest("GET", "/subscriptions/me", undefined, token);
		expect(mine.status, "um checkout recusado não cria assinatura").toBe(204);
		const cancel = await apiRequest(
			"POST",
			"/subscriptions/cancel",
			undefined,
			token,
		);
		expect(cancel.status).toBeGreaterThanOrEqual(400);
		expect(cancel.status).toBeLessThan(500);
	});

	test("webhook de pagamento sem assinatura é recusado", async () => {
		const response = await apiRequest("POST", "/subscriptions/webhook", {
			type: "payment",
			data: { id: "123456" },
		});
		expect(response.status).toBe(401);
	});

	test("só o admin lista as assinaturas", async () => {
		const admin = await apiRequest(
			"GET",
			"/admin/subscriptions",
			undefined,
			await tokenFor("admin"),
		);
		expect(admin.status).toBe(200);
		const patient = await apiRequest(
			"GET",
			"/admin/subscriptions",
			undefined,
			await tokenFor("patient"),
		);
		expect(patient.status).toBe(403);
	});

	test("tela de assinatura de quem não assinou cabe e não mostra erro", async ({
		as,
	}) => {
		const page = await as(await createPatient("SemAssinatura"));
		await open(page, "/settings/billing/history");
		await expect(page.getByText(/erro ao carregar/i)).toHaveCount(0);
		await expect(
			page.getByRole("main").getByRole("heading").first(),
		).toBeVisible();
	});
});
