import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import { createPatient, type TestUser } from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface ReferralCode {
	code: string;
}

interface ReferralStats {
	code: string;
	totalReferred: number;
}

async function myCode(person: TestUser): Promise<string> {
	const { code } = await apiJson<ReferralCode>(
		"GET",
		"/referrals/me",
		undefined,
		await tokenFor(person),
	);
	return code;
}

async function register(person: TestUser, code: string): Promise<number> {
	const response = await apiRequest(
		"POST",
		"/referrals/register",
		{ code },
		await tokenFor(person),
	);
	return response.status;
}

test.describe("Programa de indicação", () => {
	test("regras de cadastro: código válido vale uma vez; autoindicação, código inexistente e repetição são recusados", async () => {
		const referrer = await createPatient("Indicador");
		const code = await myCode(referrer);
		const friend = await createPatient("Amigo");

		expect(await register(referrer, code), "autoindicação").toBe(400);
		expect(await register(friend, "ZZZZZZ"), "código inexistente").toBe(404);
		expect(await register(friend, code), "código válido").toBe(200);
		expect(await register(friend, code), "segunda indicação").toBe(409);

		const stats = await apiJson<ReferralStats>(
			"GET",
			"/referrals/me",
			undefined,
			await tokenFor(referrer),
		);
		expect(stats.totalReferred).toBe(1);
	});

	test("link /ref/{código} leva ao cadastro com o código", async ({
		request,
	}) => {
		const code = await myCode(await createPatient("Link"));
		const response = await request.get(`/ref/${code}`, { maxRedirects: 0 });
		expect([301, 302, 303, 307, 308]).toContain(response.status());
		expect(response.headers().location).toMatch(
			new RegExp(`/auth/register\\?ref=${code}$`),
		);
	});

	test("paciente gera novo código na tela e o código antigo deixa de valer", async ({
		as,
	}) => {
		const referrer = await createPatient("Regenera");
		const oldCode = await myCode(referrer);
		const page = await as(referrer);
		await open(page, "/settings/referrals");

		await expect(page.getByText("Seu código de indicação")).toBeVisible();
		await expect(page.getByText(oldCode, { exact: true })).toBeVisible();
		await expect(page.getByText("Total Indicados")).toBeVisible();

		const regenerated = page.waitForResponse(
			(r) =>
				r.request().method() === "POST" &&
				r.url().endsWith("/referrals/me/regenerate") &&
				r.status() === 200,
		);
		await page.getByRole("button", { name: "Gerar novo código" }).click();
		const { code: newCode } = (await (
			await regenerated
		).json()) as ReferralCode;

		expect(newCode).not.toBe(oldCode);
		await expect(page.getByText(newCode, { exact: true })).toBeVisible();
		await expect(page.getByText(oldCode, { exact: true })).toHaveCount(0);

		const friend = await createPatient("AmigoAntigo");
		expect(await register(friend, oldCode), "código antigo").toBe(404);
		expect(await register(friend, newCode), "código novo").toBe(200);
	});
});
