import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import { createPatient } from "../../helpers/factories";
import { open } from "../../helpers/ui";

// Create, edit and delete through the screen live in account.spec.ts.
test.describe("Dependentes", () => {
	test("visitante é levado ao login", async ({ page }) => {
		await page.goto("/dashboard/dependents");
		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("o dependente continua lá depois de recarregar", async ({ as }) => {
		const person = await createPatient("Guardiao");
		await apiJson(
			"POST",
			"/users/me/dependents",
			{ name: "Persistente E2E", relationship: "CHILD" },
			await tokenFor(person),
		);
		const page = await as(person);
		await open(page, "/dashboard/dependents");
		await expect(page.getByText("Persistente E2E")).toBeVisible();
		await page.reload();
		await expect(page.getByText("Persistente E2E")).toBeVisible();
	});

	test("outro usuário não vê, altera nem exclui o dependente", async () => {
		const owner = await createPatient("DonoDep");
		const other = await tokenFor(await createPatient("OutroDep"));
		const dependent = await apiJson<{ id: string }>(
			"POST",
			"/users/me/dependents",
			{ name: "Privado E2E", relationship: "CHILD" },
			await tokenFor(owner),
		);

		const listed = await apiJson<{ id: string }[]>(
			"GET",
			"/users/me/dependents",
			undefined,
			other,
		);
		expect(listed).toEqual([]);
		for (const response of [
			await apiRequest(
				"PUT",
				`/dependents/${dependent.id}`,
				{ name: "Trocado", relationship: "CHILD" },
				other,
			),
			await apiRequest(
				"DELETE",
				`/dependents/${dependent.id}`,
				undefined,
				other,
			),
		]) {
			expect(response.status).toBeGreaterThanOrEqual(400);
			expect(response.status).toBeLessThan(500);
		}
		const mine = await apiJson<{ name: string }[]>(
			"GET",
			"/users/me/dependents",
			undefined,
			await tokenFor(owner),
		);
		expect(mine.map((d) => d.name)).toEqual(["Privado E2E"]);
	});
});
