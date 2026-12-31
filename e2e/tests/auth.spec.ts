import { expect, test } from "../fixtures/auth.fixture";
import { ACCOUNTS, type SeedRole } from "../helpers/accounts";
import { apiRequest } from "../helpers/api";
import { createPatient, uniqueSuffix } from "../helpers/factories";
import { generateCpf } from "../helpers/generate-cpf";
import { loginViaForm } from "../helpers/login.helper";
import { logout } from "../helpers/logout.helper";

test.describe("Login pelo formulário", () => {
	for (const role of Object.keys(ACCOUNTS) as SeedRole[]) {
		test(`${role} entra e chega ao dashboard`, async ({ page }) => {
			await loginViaForm(page, role);
			await expect(page).toHaveURL(/\/dashboard/);
			await expect(page.getByTestId("user-menu")).toBeVisible();
		});
	}

	test("senha errada mostra mensagem e permanece no login", async ({
		page,
	}) => {
		const user = await createPatient("Senha Errada");
		await loginViaForm(page, { email: user.email, password: "senha-errada-1" });
		await expect(page.getByText(/use “Entrar com Google”/i)).toBeVisible();
		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("e-mail vazio mostra validação", async ({ page }) => {
		await loginViaForm(page, { email: "", password: "12345678" });
		await expect(page.getByText(/e-mail inválido/i)).toBeVisible();
	});

	test("conta bloqueada recusa até a senha correta com a mesma mensagem genérica", async ({
		page,
	}) => {
		const user = await createPatient("Bloqueio");
		for (let i = 0; i < 5; i++) {
			await apiRequest("POST", "/auth/login", {
				email: user.email,
				password: "senha-errada-1",
			});
		}
		// A senha correta também é recusada: o bloqueio não revela que a conta existe.
		await loginViaForm(page, user);
		await expect(
			page.getByText(/não foi possível entrar com este e-mail e senha/i),
		).toBeVisible();
		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("login respeita o parâmetro redirect", async ({ page }) => {
		await page.goto("/dashboard/appointments");
		await expect(page).toHaveURL(/\/auth\/login\?redirect=/);
		await page
			.locator('[data-testid="login-form"][data-hydrated="true"]')
			.waitFor();
		await page.getByLabel(/e-?mail/i).fill(ACCOUNTS.patient.email);
		await page
			.getByLabel("Senha", { exact: true })
			.fill(ACCOUNTS.patient.password);
		await page
			.getByTestId("login-form")
			.getByRole("button", { name: /entrar/i })
			.click();
		await expect(page).toHaveURL(/\/dashboard\/appointments$/);
	});
});

test.describe("Cadastro", () => {
	test("cria a conta, completa o cadastro e os dados ficam salvos", async ({
		page,
	}) => {
		const suffix = uniqueSuffix();
		const email = `e2e_cadastro_${suffix}@example.com`;
		const cpf = generateCpf();

		await page.goto("/auth/register");
		await page.getByTestId("register-form").waitFor();
		await page.waitForLoadState("networkidle");
		await page.getByLabel("Nome", { exact: true }).fill(`Novo ${suffix}`);
		await page.getByLabel("CPF").fill(cpf);
		await page.getByLabel(/e-?mail/i).fill(email);
		await page.getByLabel("Senha", { exact: true }).fill("SenhaE2e!123");
		await page.getByLabel("Confirmar senha").fill("SenhaE2e!123");
		await page
			.getByTestId("register-form")
			.getByRole("button", { name: /criar conta/i })
			.click();
		await expect(page).toHaveURL(/\/auth\/complete-profile/);

		await page.getByLabel("Número de Telefone").fill("85999990000");
		await page
			.getByLabel("Endereço", { exact: true })
			.fill("Rua das Flores, 123");
		await page.getByLabel("Ocupação").fill("Engenheira");
		await page.getByLabel("Nome do Contato de Emergência").fill("Contato E2E");
		await page
			.getByLabel("Número do Contato de Emergência")
			.fill("85988880000");
		await page.getByLabel("CPF").fill(cpf);
		for (const consent of [
			/consinto em receber/i,
			/uso e divulgação/i,
			/política de privacidade/i,
		]) {
			await page.getByLabel(consent).check();
		}
		const saved = page.waitForResponse(
			(r) => r.request().method() === "PUT" && r.url().includes("/patients/me"),
		);
		await page.getByRole("button", { name: /enviar e continuar/i }).click();
		expect((await saved).status(), await (await saved).text()).toBe(200);
		await expect(page.getByText("Dados salvos com sucesso!")).toBeVisible();
	});

	test("e-mail já usado mostra erro", async ({ page }) => {
		await page.goto("/auth/register");
		await page.getByTestId("register-form").waitFor();
		await page.waitForLoadState("networkidle");
		await page.getByLabel("Nome", { exact: true }).fill("Duplicado");
		await page.getByLabel("CPF").fill(generateCpf());
		await page.getByLabel(/e-?mail/i).fill(ACCOUNTS.patient.email);
		await page.getByLabel("Senha", { exact: true }).fill("SenhaE2e!123");
		await page.getByLabel("Confirmar senha").fill("SenhaE2e!123");
		await page
			.getByTestId("register-form")
			.getByRole("button", { name: /criar conta/i })
			.click();
		await expect(page.getByText(/erro ao criar conta/i)).toBeVisible();
		await expect(page).toHaveURL(/\/auth\/register/);
	});

	test("senhas diferentes são recusadas no formulário", async ({ page }) => {
		await page.goto("/auth/register");
		await page.getByTestId("register-form").waitFor();
		await page.waitForLoadState("networkidle");
		await page.getByLabel("Nome", { exact: true }).fill("Teste");
		await page.getByLabel(/e-?mail/i).fill("diferente@example.com");
		await page.getByLabel("Senha", { exact: true }).fill("SenhaE2e!123");
		await page.getByLabel("Confirmar senha").fill("OutraSenha!123");
		await page
			.getByTestId("register-form")
			.getByRole("button", { name: /criar conta/i })
			.click();
		await expect(
			page.getByText(/senhas não (coincidem|conferem)/i),
		).toBeVisible();
	});
});

test.describe("Recuperação de acesso", () => {
	test("esqueci minha senha confirma o envio", async ({ page }) => {
		await page.goto("/auth/forgot-password");
		await page
			.locator('[data-testid="forgot-form"][data-hydrated="true"]')
			.waitFor();
		await page.getByLabel(/e-?mail/i).fill(ACCOUNTS.patient.email);
		await page.getByRole("button", { name: /enviar instruções/i }).click();
		await expect(
			page.getByRole("heading", { name: /verifique seu e-mail/i }),
		).toBeVisible();
	});

	test("esqueci minha senha valida o e-mail", async ({ page }) => {
		await page.goto("/auth/forgot-password");
		await page
			.locator('[data-testid="forgot-form"][data-hydrated="true"]')
			.waitFor();
		await page.getByLabel(/e-?mail/i).fill("nao-e-email");
		await page.getByRole("button", { name: /enviar instruções/i }).click();
		await expect(page.getByText(/e-mail inválido/i)).toBeVisible();
	});

	test("redefinição sem token mostra link inválido", async ({ page }) => {
		await page.goto("/auth/reset-password");
		await expect(page.getByText(/inválido|expirado/i).first()).toBeVisible();
	});

	test("redefinição com token falso mostra erro", async ({ page }) => {
		await page.goto("/auth/reset-password?token=token-falso");
		await page.waitForLoadState("networkidle");
		await page.getByLabel("Nova senha").fill("SenhaE2e!456");
		await page.getByLabel("Confirmar senha").fill("SenhaE2e!456");
		await page.getByRole("button", { name: /redefinir senha/i }).click();
		await expect(page.getByText(/inválido ou expirado/i)).toBeVisible();
	});

	test("pedido de link mágico é aceito", async ({ page }) => {
		await page.goto("/auth/magic-link");
		await page.waitForLoadState("networkidle");
		await page.getByLabel(/e-?mail/i).fill(ACCOUNTS.patient.email);
		await page.getByRole("button", { name: /enviar link de acesso/i }).click();
		await expect(
			page.getByText(/verifique (seu|o seu) e-mail/i).first(),
		).toBeVisible();
	});

	test("link mágico inválido volta ao pedido com aviso", async ({ page }) => {
		await page.goto("/auth/magic-link/verify?token=token-falso");
		await expect(page.getByText(/link inválido/i).first()).toBeVisible();
		await expect(page).toHaveURL(/\/auth\/magic-link$/);
	});
});

test.describe("Sessão e proteção de rotas", () => {
	test("sair encerra a sessão", async ({ page }) => {
		await loginViaForm(page, "patient");
		await expect(page).toHaveURL(/\/dashboard/);
		await logout(page);
		await page.goto("/dashboard");
		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("usuário autenticado não vê a tela de login", async ({
		authenticatedPage: page,
	}) => {
		await page.goto("/auth/login");
		await expect(page).toHaveURL(/\/dashboard/);
	});

	for (const route of [
		"/dashboard",
		"/settings",
		"/settings/billing",
		"/admin",
	]) {
		test(`visitante em ${route} é levado ao login`, async ({ page }) => {
			await page.goto(route);
			await expect(page).toHaveURL(/\/auth\/login/);
		});
	}
});
