import { expect, test } from "../../fixtures/auth.fixture";
import { apiRequest } from "../../helpers/api";
import { createPatient } from "../../helpers/factories";
import { linkIn } from "../../helpers/link-in-mail.helper";
import { loginViaForm } from "../../helpers/login.helper";
import { waitForMail } from "../../helpers/wait-for-mail.helper";

const NEW_PASSWORD = "SenhaNova!456";

test.describe("Recuperação de acesso por e-mail", () => {
	test("redefine a senha pelo link recebido e entra com a nova", async ({
		page,
	}) => {
		const person = await createPatient("Reset");
		await page.goto("/auth/forgot-password");
		await page
			.locator('[data-testid="forgot-form"][data-hydrated="true"]')
			.waitFor();
		await page.getByLabel(/e-?mail/i).fill(person.email);
		await page.getByRole("button", { name: /enviar instruções/i }).click();

		const link = linkIn(
			await waitForMail(person.email, /redefinição de senha/i),
		);
		await page.goto(link);
		await expect(page).toHaveURL(/\/auth\/reset-password\?token=/);
		await page.getByLabel("Nova senha").fill(NEW_PASSWORD);
		await page.getByLabel("Confirmar senha").fill(NEW_PASSWORD);
		await page.getByRole("button", { name: /redefinir senha/i }).click();
		await expect(page.getByText("Senha redefinida!")).toBeVisible();

		const old = await apiRequest("POST", "/auth/login", {
			email: person.email,
			password: person.password,
		});
		expect(old.ok, "a senha antiga não pode mais entrar").toBe(false);
		const reused = await apiRequest("POST", "/auth/reset-password", {
			token: new URL(link).searchParams.get("token"),
			newPassword: "OutraSenha!789",
		});
		expect(reused.status, "o link vale uma vez só").toBe(400);

		await loginViaForm(page, { email: person.email, password: NEW_PASSWORD });
		await expect(page).toHaveURL(/\/dashboard/);
	});

	test("entra pelo link mágico recebido", async ({ page }) => {
		const person = await createPatient("Magico");
		await page.goto("/auth/magic-link");
		await page.waitForLoadState("networkidle");
		await page.getByLabel(/e-?mail/i).fill(person.email);
		await page.getByRole("button", { name: /enviar link de acesso/i }).click();

		await page.goto(linkIn(await waitForMail(person.email, /link de acesso/i)));
		await expect(page).toHaveURL(/\/dashboard/);
	});

	// The API e-mails "/planos" in the renewal and expiry notices; the web has no such page.
	test("link de assinatura dos e-mails abre a tela de assinatura", async ({
		as,
	}) => {
		const page = await as(await createPatient("Renovacao"));
		await page.goto("/planos");
		await expect(page).toHaveURL(/\/settings\/billing$/);
	});
});
