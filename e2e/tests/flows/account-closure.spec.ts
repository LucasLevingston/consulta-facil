import { expect, test } from "../../fixtures/auth.fixture";
import { apiRequest } from "../../helpers/api";
import { createPatient } from "../../helpers/factories";
import { open } from "../../helpers/ui";

test.describe("Encerramento de conta do paciente", () => {
	test("cancelar o diálogo mantém a conta ativa", async ({ as }) => {
		const person = await createPatient("Mantem");
		const page = await as(person);
		await open(page, "/settings");
		await page.getByRole("button", { name: "Encerrar minha conta" }).click();
		const dialog = page.getByRole("alertdialog");
		await expect(dialog).toContainText("Encerrar sua conta?");
		await dialog.getByRole("button", { name: "Cancelar" }).click();
		await expect(dialog).toHaveCount(0);

		const login = await apiRequest("POST", "/auth/login", {
			email: person.email,
			password: person.password,
		});
		expect(login.status).toBe(200);
	});

	test("confirmar encerra a conta: sai, volta à home e o login é recusado", async ({
		as,
	}) => {
		const person = await createPatient("Encerra");
		const page = await as(person);
		await open(page, "/settings");
		await page.getByRole("button", { name: "Encerrar minha conta" }).click();
		const dialog = page.getByRole("alertdialog");
		await dialog
			.getByRole("button", { name: "Confirmar encerramento" })
			.click();

		await expect(page.getByText("Sua conta foi encerrada.")).toBeVisible();
		await page.waitForURL((url) => url.pathname === "/");

		const login = await apiRequest("POST", "/auth/login", {
			email: person.email,
			password: person.password,
		});
		expect(login.status).toBeGreaterThanOrEqual(400);
		expect(login.status).toBeLessThan(500);
	});
});
