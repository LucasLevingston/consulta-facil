import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, forgetToken, tokenFor } from "../../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	localDateTime,
} from "../../helpers/factories";
import { generateCpf } from "../../helpers/generate-cpf";
import { open } from "../../helpers/ui";

test.describe("Conta do paciente", () => {
	test("dependentes: adiciona, edita e exclui", async ({ as }) => {
		const page = await as(await createPatient("Responsavel"));
		await open(page, "/dashboard/dependents");
		await page.getByRole("button", { name: "Adicionar dependente" }).click();
		const dialog = page.getByRole("dialog");
		await dialog.getByLabel("Nome *").fill("Filho E2E");
		await dialog.getByLabel("Relação *").click();
		await page.getByRole("option").first().click();
		await dialog.getByRole("button", { name: "Salvar" }).click();
		await expect(page.getByText("Filho E2E")).toBeVisible();

		await page.getByRole("button", { name: "Editar dependente" }).click();
		await dialog.getByLabel("Nome *").fill("Filha E2E");
		await dialog.getByRole("button", { name: "Salvar" }).click();
		await expect(page.getByText("Filha E2E")).toBeVisible();

		await page.getByRole("button", { name: "Excluir dependente" }).click();
		await page.getByRole("button", { name: "Excluir", exact: true }).click();
		await expect(page.getByText("Filha E2E")).toHaveCount(0);
	});

	test("configurações: salva os dados pessoais", async ({ as }) => {
		const person = await createPatient("Perfil");
		const page = await as(person);
		await open(page, "/settings");
		await page.getByLabel("Número de Telefone").fill("85977776666");
		await page
			.getByLabel("Endereço", { exact: true })
			.fill("Avenida Central, 500");
		await page.getByLabel("Ocupação").fill("Professora");
		await page.getByLabel("Nome do Contato de Emergência").fill("Maria E2E");
		await page
			.getByLabel("Número do Contato de Emergência")
			.fill("85988880000");
		await page.getByLabel("CPF").fill(generateCpf());
		const saved = page.waitForResponse(
			(r) => r.request().method() === "PUT" && r.url().includes("/patients/me"),
		);
		await page
			.locator("form")
			.filter({ has: page.getByLabel("Ocupação") })
			.getByRole("button", { name: "Salvar", exact: true })
			.click();
		const response = await saved;
		expect(response.status(), await response.text()).toBe(200);
		await page.reload();
		await page.waitForLoadState("networkidle");
		await expect(page.getByLabel("Endereço", { exact: true })).toHaveValue(
			"Avenida Central, 500",
		);
		await expect(page.getByLabel("Ocupação")).toHaveValue("Professora");
		await expect(page.getByLabel("Número de Telefone")).toHaveValue(
			"85977776666",
		);
	});

	test("virar profissional: envia, fica em análise e é aprovado", async ({
		as,
	}) => {
		const person = await createPatient("Candidata");
		const page = await as(person);
		await open(page, "/dashboard/become-professional");
		await page.getByLabel("Profissão").click();
		await page.getByRole("option", { name: "Médico", exact: true }).click();
		await page.getByLabel("Especialidade").click();
		await page.getByRole("option", { name: "Cardiologia" }).click();
		await page
			.getByLabel("Número de registro")
			.fill(`CRM/CE ${String(Date.now()).slice(-6)}`);
		await page.getByRole("button", { name: "Enviar solicitação" }).click();
		await expect(
			page.getByText("Solicitação enviada com sucesso!"),
		).toBeVisible();
		await page.reload();
		await page.waitForLoadState("networkidle");
		await expect(page.getByText(/em análise/i).first()).toBeVisible();

		const application = await apiJson<{ id: string }>(
			"GET",
			"/professionals/application-status",
			undefined,
			await tokenFor(person),
		);
		await apiJson(
			"PUT",
			`/professionals/${application.id}/approve`,
			undefined,
			await tokenFor("admin"),
		);
		forgetToken(person.email);
		const doctor = await as(person);
		await open(doctor, "/settings/schedule");
		await expect(doctor.getByText("Dias da semana")).toBeVisible();
	});
});

test.describe("Perfil profissional", () => {
	test("serviços: cria, edita, remove e aparece no agendamento", async ({
		as,
	}) => {
		const professional = await createProfessional("Servicos");
		const page = await as(professional);
		await open(page, "/settings/services");
		await page.getByRole("button", { name: "Novo serviço" }).click();
		const dialog = page.getByRole("dialog");
		await dialog.getByLabel("Nome *").fill("Eletrocardiograma E2E");
		await dialog.getByLabel("Preço (R$) *").fill("180");
		await dialog.getByLabel("Duração (min) *").fill("30");
		await dialog
			.getByRole("button", { name: /salvar|criar|adicionar/i })
			.click();
		await expect(page.getByText("Serviço criado!")).toBeVisible();

		const patient = await as(await createPatient("Servico"));
		await open(
			patient,
			`/dashboard/appointments/create?professionalid=${professional.profileId}`,
		);
		await expect(patient.getByText("Eletrocardiograma E2E")).toBeVisible();

		await page.getByRole("button", { name: "Editar serviço" }).click();
		await dialog.getByLabel("Nome *").fill("Ecocardiograma E2E");
		await dialog.getByRole("button", { name: /salvar|atualizar/i }).click();
		await expect(page.getByText("Ecocardiograma E2E")).toBeVisible();
		await page.getByRole("button", { name: "Remover serviço" }).click();
		await expect(page.getByText("Serviço removido.")).toBeVisible();
	});

	test("preço da consulta é salvo", async ({ as }) => {
		const professional = await createProfessional("Preco");
		const page = await as(professional);
		await open(page, "/settings/services");
		await page.getByLabel("Valor (R$)").fill("250");
		await page
			.getByRole("button", { name: /salvar preço|salvar/i })
			.first()
			.click();
		await expect(page.getByText("Preço da consulta atualizado!")).toBeVisible();
		await page.reload();
		await page.waitForLoadState("networkidle");
		await expect(page.getByLabel("Valor (R$)")).toHaveValue(/^250/);
	});

	test("horários: desativa um dia, salva e persiste", async ({ as }) => {
		const professional = await createProfessional("Horarios");
		const page = await as(professional);
		await open(page, "/settings/schedule");
		await expect(page.getByText("Dias da semana")).toBeVisible();
		// The header also has a switch (theme): look only at the page content.
		const monday = page.getByRole("main").getByRole("switch").first();
		await expect(monday).toHaveAttribute("data-state", "checked");
		await monday.click();
		const saved = page.waitForResponse(
			(r) => r.url().includes("/me/schedule") && r.request().method() === "PUT",
		);
		await page.getByRole("button", { name: "Salvar horários" }).click();
		expect((await saved).status()).toBe(200);
		await page.reload();
		await page.waitForLoadState("networkidle");
		await expect(monday).toHaveAttribute("data-state", "unchecked");
	});

	for (const [route, message] of [
		["/settings/schedule", /apenas profissionais podem configurar/i],
		["/settings/services", /apenas profissionais podem gerenciar/i],
	] as const) {
		test(`paciente em ${route} vê a restrição`, async ({
			authenticatedPage: page,
		}) => {
			await open(page, route);
			await expect(page.getByText(message)).toBeVisible();
		});
	}
});

test.describe("Procedimentos", () => {
	test("profissional solicita e o paciente agenda o procedimento", async ({
		as,
	}) => {
		const professional = await createProfessional("Procedimento");
		const person = await createPatient("Procedimento");
		const token = await tokenFor(professional);
		await apiJson(
			"POST",
			"/professional-services",
			{
				name: "Holter E2E",
				price: 300,
				durationMinutes: 30,
				requiresConsultation: true,
			},
			token,
		);
		await book(person, professional, localDateTime(2, 9));

		const doctor = await as(professional);
		await open(doctor, "/dashboard/procedure-requests");
		await doctor.getByRole("button", { name: "Nova solicitação" }).click();
		const dialog = doctor.getByRole("dialog");
		await dialog.getByRole("combobox").nth(0).click();
		await doctor.getByRole("option", { name: /holter e2e/i }).click();
		await dialog.getByRole("combobox").nth(1).click();
		await doctor.getByRole("option", { name: new RegExp(person.name) }).click();
		await dialog.getByRole("button", { name: "Criar solicitação" }).click();
		await expect(doctor.getByText("Solicitação criada!")).toBeVisible();

		const page = await as(person);
		await open(page, "/dashboard/procedure-requests");
		await page.getByRole("button", { name: "Agendar", exact: true }).click();
		const form = page.getByRole("dialog", { name: "Agendar procedimento" });
		await form
			.getByLabel("Data e hora *")
			.fill(localDateTime(5, 15).slice(0, 16));
		await form.getByRole("button", { name: "Confirmar agendamento" }).click();
		await expect(page.getByText("Procedimento agendado!")).toBeVisible();
		const patientToken = await tokenFor(person);
		const [mine] = await apiJson<{ status: string; appointmentId: string }[]>(
			"GET",
			"/procedure-requests/mine",
			undefined,
			patientToken,
		);
		expect(mine.status).toBe("SCHEDULED");
		const appointment = await apiJson<{ scheduledAt: string }>(
			"GET",
			`/appointments/${mine.appointmentId}`,
			undefined,
			patientToken,
		);
		expect(appointment.scheduledAt).toContain(
			localDateTime(5, 15).slice(0, 16),
		);
	});
});
