import { expect, test } from "../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	getAppointment,
	localDateTime,
	type TestProfessional,
	type TestUser,
} from "../helpers/factories";
import { open, pickDay } from "../helpers/ui";

let professional: TestProfessional;
let patient: TestUser;

test.beforeAll(async () => {
	professional = await createProfessional();
	patient = await createPatient();
});

test.describe("Agendamento pela interface", () => {
	for (const [days, slot] of [
		[2, "09:00"],
		[3, "17:00"],
	] as const) {
		test(`paciente agenda às ${slot} e o horário é gravado como escolhido`, async ({
			as,
		}) => {
			const page = await as(patient);
			await open(
				page,
				`/dashboard/appointments/create?professionalid=${professional.profileId}`,
			);
			await page.getByRole("button", { name: /selecione uma data/i }).click();
			await pickDay(page, days);
			await page.keyboard.press("Escape");
			await page.getByRole("button", { name: slot, exact: true }).click();
			await page.getByLabel("Motivo da consulta").fill("Check-up E2E");

			const posted = page.waitForResponse(
				(r) =>
					r.request().method() === "POST" && r.url().endsWith("/appointments"),
			);
			await page
				.getByRole("button", { name: /confirmar agendamento/i })
				.click();
			const response = await posted;
			expect(response.status(), await response.text()).toBe(201);

			const created = (await response.json()) as { id: string };
			const saved = await getAppointment(patient, created.id);
			expect(saved.scheduledAt.slice(11, 16)).toBe(slot);
			await expect(page).toHaveURL(
				new RegExp(`/dashboard/appointments/${created.id}`),
			);
			await expect(page.getByText(slot, { exact: true })).toBeVisible();
		});
	}

	test("horário já reservado aparece desabilitado", async ({ as }) => {
		const other = await createPatient();
		await book(other, professional, localDateTime(4, 10));
		const page = await as(patient);
		await open(
			page,
			`/dashboard/appointments/create?professionalid=${professional.profileId}`,
		);
		await page.getByRole("button", { name: /selecione uma data/i }).click();
		await pickDay(page, 4);
		await page.keyboard.press("Escape");
		await expect(
			page.getByRole("button", { name: "10:00", exact: true }),
		).toBeDisabled();
		await expect(
			page.getByRole("button", { name: "10:30", exact: true }),
		).toBeEnabled();
	});

	test("escolhe o profissional pela busca", async ({ as }) => {
		const page = await as(patient);
		await open(page, "/dashboard/appointments/create");
		await page.getByRole("combobox").first().click();
		await page
			.getByPlaceholder("Pesquisar por nome ou especialidade...")
			.fill("Profissional Teste");
		await page.getByRole("option", { name: /profissional teste/i }).click();
		await expect(page.getByText("O que você quer agendar?")).toBeVisible();
	});

	test("sem profissional o envio mostra a validação", async ({ as }) => {
		const page = await as(patient);
		await open(page, "/dashboard/appointments/create");
		await page.getByRole("button", { name: /confirmar agendamento/i }).click();
		await expect(
			page
				.getByTestId("appointment-form")
				.getByText(/selecione|obrigatório/i)
				.first(),
		).toBeVisible();
		await expect(page).toHaveURL(/\/create$/);
	});

	test("a API recusa horário fora da agenda e horário ocupado", async () => {
		const token = await tokenFor(patient);
		const outside = await apiRequest(
			"POST",
			"/appointments",
			{
				professionalId: professional.profileId,
				scheduledAt: localDateTime(5, 22),
			},
			token,
		);
		expect(outside.status).toBeGreaterThanOrEqual(400);
		expect(outside.status).toBeLessThan(500);
		await book(patient, professional, localDateTime(5, 9));
		const conflict = await apiRequest(
			"POST",
			"/appointments",
			{
				professionalId: professional.profileId,
				scheduledAt: localDateTime(5, 9),
			},
			token,
		);
		expect(conflict.status).toBeGreaterThanOrEqual(400);
		expect(conflict.status).toBeLessThan(500);
	});
});

test.describe("Ciclo de vida da consulta", () => {
	test("profissional confirma, conclui e o paciente avalia", async ({ as }) => {
		const person = await createPatient("Ciclo");
		const appointment = await book(person, professional, localDateTime(6, 9));

		const doctor = await as(professional);
		await open(doctor, "/dashboard/appointments");
		const row = doctor
			.getByTestId("appointments-table")
			.getByRole("row", { name: new RegExp(person.name) });
		await row.getByRole("button", { name: "Confirmar" }).click();
		await expect(row.getByText("Confirmada")).toBeVisible();
		await row.getByRole("button", { name: "Concluir" }).click();
		await expect(row.getByText(/concluída/i)).toBeVisible();

		const page = await as(person);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await page.getByRole("button", { name: /avaliar/i }).click();
		await page.getByRole("button", { name: "5 estrelas" }).click();
		await page.getByLabel(/comentário/i).fill("Atendimento ótimo");
		await page.getByRole("button", { name: /enviar avaliação/i }).click();
		await expect(
			page.getByText("Avaliação enviada com sucesso!"),
		).toBeVisible();
		await page.reload();
		await expect(page.getByText("Atendimento ótimo")).toBeVisible();
	});

	test("paciente cancela pela lista e o motivo aparece no detalhe", async ({
		as,
	}) => {
		const person = await createPatient("Cancela");
		const appointment = await book(person, professional, localDateTime(7, 9));
		const page = await as(person);
		await open(page, "/dashboard/appointments");
		const row = page
			.getByTestId("appointments-table")
			.getByRole("row", { name: new RegExp(person.name) });
		await row.getByRole("button", { name: /cancelar/i }).click();
		const dialog = page.getByRole("dialog");
		await dialog
			.getByLabel("Motivo do cancelamento")
			.fill("Imprevisto no trabalho");
		await dialog
			.getByRole("button", {
				name: /confirmar cancelamento|cancelar consulta/i,
			})
			.click();
		await expect(row.getByText("Cancelada")).toBeVisible();
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await expect(page.getByText("Imprevisto no trabalho")).toBeVisible();
	});

	test("paciente remarca para outro dia e horário", async ({ as }) => {
		const person = await createPatient("Remarca");
		const appointment = await book(person, professional, localDateTime(8, 9));
		const page = await as(person);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await page.getByRole("button", { name: "Remarcar" }).click();
		const dialog = page.getByRole("dialog", { name: "Remarcar consulta" });
		await dialog
			.getByRole("button", {
				name: /selecione a nova data|\d{2}\/\d{2}\/\d{4}/i,
			})
			.click();
		await pickDay(page, 9);
		await dialog.getByRole("heading", { name: "Remarcar consulta" }).click();
		await dialog
			.getByLabel(/horário/i)
			.last()
			.fill("14:30");
		await dialog.getByRole("button", { name: /confirmar remarcação/i }).click();
		await expect(
			page.getByText("Consulta remarcada com sucesso!"),
		).toBeVisible();
		const saved = await getAppointment(person, appointment.id);
		expect(saved.scheduledAt.slice(0, 16)).toBe(
			localDateTime(9, 14, 30).slice(0, 16),
		);
		await expect(page.getByText("14:30", { exact: true })).toBeVisible();
		await expect(page.getByText("Data original")).toBeVisible();
	});

	test("filtros de status atualizam a URL e a tabela", async ({ as }) => {
		const person = await createPatient("Filtro");
		await book(person, professional, localDateTime(10, 9));
		const page = await as(person);
		await open(page, "/dashboard/appointments");
		const table = page.getByTestId("appointments-table");
		for (const [button, status, rows] of [
			[/pendentes/i, "PENDING", 1],
			[/confirmadas/i, "CONFIRMED", 0],
			[/concluídas/i, "COMPLETED", 0],
			[/canceladas/i, "CANCELED", 0],
		] as const) {
			await page.getByRole("button", { name: button }).click();
			await expect(page).toHaveURL(new RegExp(`status=${status}`));
			await expect(
				table.getByRole("row", { name: new RegExp(person.name) }),
			).toHaveCount(rows);
		}
		await page.getByRole("button", { name: /todas/i }).click();
		await expect(
			table.getByRole("row", { name: new RegExp(person.name) }),
		).toHaveCount(1);
	});

	test("outro paciente não vê a consulta alheia", async ({ as }) => {
		const owner = await createPatient("Dono");
		const appointment = await book(owner, professional, localDateTime(11, 9));
		const intruder = await createPatient("Intruso");
		const response = await apiRequest(
			"GET",
			`/appointments/${appointment.id}`,
			undefined,
			await tokenFor(intruder),
		);
		expect([403, 404]).toContain(response.status);
		const page = await as(intruder);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await expect(page.getByText(owner.name)).toHaveCount(0);
	});
});

test.describe("Prontuário, anamnese e exames", () => {
	test("profissional preenche anamnese e prontuário; paciente lê", async ({
		as,
	}) => {
		const person = await createPatient("Prontuario");
		const appointment = await book(person, professional, localDateTime(12, 9));
		const doctor = await as(professional);
		await open(doctor, `/dashboard/appointments/${appointment.id}`);

		const prontuario = doctor
			.locator('[data-slot="card"]')
			.filter({ has: doctor.getByText("Prontuário", { exact: true }) })
			.last();
		await prontuario.getByRole("button", { name: "Preencher" }).click();
		await prontuario.locator("textarea").first().fill("Queixa principal E2E");
		await prontuario.locator("textarea").nth(1).fill("Hipertensão leve E2E");
		await prontuario.getByRole("button", { name: "Salvar" }).click();
		await expect(prontuario.getByText("Hipertensão leve E2E")).toBeVisible();

		const anamnese = doctor
			.locator('[data-slot="card"]')
			.filter({ hasText: "Anamnese" })
			.last();
		await anamnese
			.getByRole("button", { name: "Preencher", exact: true })
			.click();
		await anamnese.locator("textarea").first().fill("Dor de cabeça E2E");
		await anamnese.getByRole("button", { name: "Salvar" }).click();
		await expect(anamnese.getByText("Dor de cabeça E2E")).toBeVisible();

		const page = await as(person);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await expect(page.getByText("Hipertensão leve E2E")).toBeVisible();
		await expect(page.getByText("Dor de cabeça E2E")).toBeVisible();
	});

	test("profissional pede exame, paciente envia resultado", async ({
		as,
		health,
	}) => {
		// Storage outage, simulated: the screen must say the upload failed.
		health.allow(/HTTP 503 .*\/exams\/[^/]+\/upload/);
		const person = await createPatient("Exame");
		const appointment = await book(person, professional, localDateTime(13, 9));
		const doctor = await as(professional);
		await open(doctor, `/dashboard/appointments/${appointment.id}`);
		await doctor.getByRole("button", { name: "Solicitar exame" }).click();
		await doctor.getByLabel("Nome do exame").click();
		await doctor.getByRole("option").first().click();
		await doctor
			.getByLabel("Instruções (opcional)")
			.fill("Jejum de 8 horas E2E");
		await doctor
			.getByRole("button", { name: "Solicitar", exact: true })
			.click();
		await expect(
			doctor.getByText("Solicitação de exame criada!"),
		).toBeVisible();

		const page = await as(person);
		await open(page, "/dashboard/exams");
		await expect(page.getByText("Jejum de 8 horas E2E")).toBeVisible();
		await expect(
			page.getByRole("link", { name: /escolher laboratório/i }),
		).toBeVisible();

		await page.route("**/exams/*/upload", (route) =>
			route.request().method() === "PUT"
				? route.fulfill({
						status: 503,
						json: { message: "indisponível" },
						headers: { "Access-Control-Allow-Origin": "*" },
					})
				: route.continue(),
		);
		await page.locator('input[type="file"]').setInputFiles({
			name: "resultado.pdf",
			mimeType: "application/pdf",
			buffer: Buffer.from("%PDF-1.4\n%E2E\n"),
		});
		await expect(page.getByText("Erro ao enviar arquivo.")).toBeVisible();
	});

	test("laboratórios aparecem para o paciente que vai agendar o exame", async ({
		as,
	}) => {
		const person = await createPatient("Lab");
		const appointment = await book(person, professional, localDateTime(14, 9));
		await apiJson(
			"POST",
			`/appointments/${appointment.id}/exams`,
			{ examName: "HEMOGRAMA_COMPLETO" },
			await tokenFor(professional),
		);
		const page = await as(person);
		await open(page, "/dashboard/exams");
		await page.getByRole("link", { name: /escolher laboratório/i }).click();
		await expect(page).toHaveURL(/\/laboratories\?examId=/);
		await expect(
			page.getByRole("button", { name: /agendar/i }).first(),
		).toBeVisible();
	});
});

test.describe("Teleconsulta e pagamento sem serviços externos", () => {
	test("iniciar teleconsulta sem Daily configurado avisa sem quebrar", async ({
		as,
		health,
	}) => {
		health.allow(/HTTP 503 .*video-room/);
		const person = await createPatient("Video");
		const appointment = await book(person, professional, localDateTime(15, 9), {
			modality: "ONLINE",
		});
		const doctor = await as(professional);
		await open(doctor, `/dashboard/appointments/${appointment.id}`);
		await expect(doctor.getByText("Teleconsulta").first()).toBeVisible();
		const answered = doctor.waitForResponse(
			(r) => r.url().includes("/video-room") && r.request().method() === "POST",
		);
		await doctor.getByRole("button", { name: "Iniciar teleconsulta" }).click();
		const response = await answered;
		expect(response.status(), await response.text()).not.toBe(500);
		if (!response.ok()) {
			await expect(
				doctor.locator("[data-sonner-toast], .Toastify__toast").first(),
			).toBeVisible();
		}
	});

	test("pagar consulta sem Mercado Pago configurado avisa sem quebrar", async ({
		as,
		health,
	}) => {
		health.allow(/HTTP 50[23] .*\/payment/);
		const person = await createPatient("Pagamento");
		await apiJson(
			"PUT",
			"/professionals/me/consultation-price",
			{ price: 200 },
			await tokenFor(professional),
		);
		const appointment = await book(person, professional, localDateTime(16, 9));
		const page = await as(person);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		const answered = page.waitForResponse(
			(r) => r.url().includes("/payment") && r.request().method() === "POST",
		);
		await page.getByRole("button", { name: "Pagar consulta" }).click();
		const response = await answered;
		expect(response.status(), await response.text()).not.toBe(500);
		expect(response.ok(), "sem credenciais não pode haver checkout").toBe(
			false,
		);
		await expect(
			page.locator("[data-sonner-toast], .Toastify__toast").first(),
		).toBeVisible();
	});
});
