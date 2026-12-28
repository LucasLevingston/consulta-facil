import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	ALL_DAY,
	book,
	createClinic,
	createPatient,
	createProfessional,
	createReceptionist,
	getAppointment,
	laterToday,
	localDateTime,
	uniqueSuffix,
} from "../../helpers/factories";
import { generateCpf } from "../../helpers/generate-cpf";
import { open } from "../../helpers/ui";

test.describe("Minha clínica", () => {
	test("profissional cria a clínica, edita e define o funcionamento", async ({
		as,
	}) => {
		const owner = await createProfessional("Dona");
		const name = `Clinica UI ${uniqueSuffix()}`;
		const page = await as(owner);
		await open(page, "/settings/my-clinic");
		await page.getByLabel("Nome", { exact: true }).fill(name);
		await page.getByLabel("Cidade").fill("Fortaleza");
		await page.getByLabel("Estado").fill("CE");
		await page.getByRole("button", { name: "Criar clínica" }).click();
		await expect(
			page.getByRole("button", { name: "Salvar alterações" }),
		).toBeVisible();

		await page.getByLabel("Cidade").fill("Sobral");
		await page.getByRole("button", { name: "Salvar alterações" }).click();
		await expect
			.poll(async () => {
				const [clinic] = await apiJson<{ name: string; city: string }[]>(
					"GET",
					"/clinics/my",
					undefined,
					await tokenFor(owner),
				);
				return `${clinic?.name}|${clinic?.city}`;
			})
			.toBe(`${name}|Sobral`);

		const saved = page.waitForResponse(
			(r) =>
				r.url().includes("/working-hours") && r.request().method() === "PUT",
		);
		await page
			.getByRole("button", { name: /salvar (horários|funcionamento)/i })
			.click();
		expect((await saved).status()).toBe(200);

		await open(page, "/clinics");
		await expect(page.getByText(name).first()).toBeVisible();
	});

	test("convite de clínica: profissional aceita pelo sino", async ({ as }) => {
		const owner = await createProfessional("Dona");
		const clinic = await createClinic(owner);
		const guest = await createProfessional("Convidado");

		const boss = await as(owner);
		await open(boss, `/clinics/${clinic.id}?tab=members`);
		await boss.getByRole("button", { name: "Convidar profissional" }).click();
		const dialog = boss.getByRole("dialog", { name: "Convidar profissional" });
		await dialog
			.getByPlaceholder("Buscar por nome ou especialidade...")
			.fill(guest.name);
		await dialog.getByRole("button", { name: new RegExp(guest.name) }).click();
		await expect(
			boss.getByText("Convite enviado ao profissional."),
		).toBeVisible();

		const page = await as(guest);
		await page.getByRole("button", { name: "Notificações" }).click();
		await page.getByRole("button", { name: "Aceitar" }).click();
		await expect(page.getByText("Você entrou na clínica!")).toBeVisible();
		await open(boss, `/clinics/${clinic.id}?tab=members`);
		await expect(boss.getByText(guest.name)).toBeVisible();
	});

	test("convite de clínica: profissional recusa pelo sino", async ({ as }) => {
		const owner = await createProfessional("Dona");
		const clinic = await createClinic(owner);
		const guest = await createProfessional("Recusa");
		await apiJson(
			"POST",
			`/clinics/${clinic.id}/invites/${guest.profileId}`,
			undefined,
			await tokenFor(owner),
		);
		const page = await as(guest);
		await page.getByRole("button", { name: "Notificações" }).click();
		await page.getByRole("button", { name: "Recusar" }).click();
		await expect(page.getByText("Convite recusado.")).toBeVisible();
	});

	test("convite de recepcionista: convidado aceita pelo sino", async ({
		as,
	}) => {
		const owner = await createProfessional("Dona");
		const clinic = await createClinic(owner);
		const invitee = await createPatient("Futura Recepcao");

		const boss = await as(owner);
		await open(boss, "/settings/my-clinic");
		await boss.getByRole("button", { name: "Adicionar" }).click();
		await boss.getByLabel("E-mail do usuário").fill(invitee.email);
		await boss.getByRole("button", { name: "Adicionar", exact: true }).click();
		await expect(boss.getByText(/convite enviado/i)).toBeVisible();

		const page = await as(invitee);
		await page.getByRole("button", { name: "Notificações" }).click();
		await expect(page.getByText(clinic.name).first()).toBeVisible();
		await page.getByRole("button", { name: "Aceitar" }).click();
		await expect(page.getByText(/você agora é recepcionista/i)).toBeVisible();
		await expect
			.poll(
				async () =>
					(
						await apiJson<unknown[]>(
							"GET",
							`/clinics/${clinic.id}/receptionists`,
							undefined,
							await tokenFor(owner),
						)
					).length,
			)
			.toBe(1);
	});

	test("abas de consultas e financeiro da clínica carregam", async ({ as }) => {
		const owner = await createProfessional("Dona");
		const clinic = await createClinic(owner);
		const page = await as(owner);
		for (const tab of ["overview", "members", "appointments", "financial"]) {
			await open(page, `/clinics/${clinic.id}?tab=${tab}`);
			await expect(page.getByRole("tab", { selected: true })).toBeVisible();
			await expect(
				page.getByText(/erro ao carregar|algo deu errado/i),
			).toHaveCount(0);
		}
	});
});

test.describe("Recepção, fila e check-in", () => {
	test("recepção coloca na fila, chama e o painel público mostra", async ({
		as,
		page: visitor,
	}) => {
		const owner = await createProfessional("Dona", ALL_DAY);
		const clinic = await createClinic(owner);
		const receptionist = await createReceptionist(owner, clinic.id);
		const patient = await createPatient("Fila");
		const appointment = await book(patient, owner, laterToday(30));

		const desk = await as(receptionist);
		await open(desk, "/dashboard/reception");
		await expect(desk.getByText(patient.name)).toBeVisible();
		await desk.getByRole("button", { name: "Colocar na fila" }).click();
		await expect(desk.getByText(`${patient.name} está na fila.`)).toBeVisible();
		// Calling is the professional's action; the front desk has no button for it.
		await expect(desk.getByRole("button", { name: "Chamar" })).toHaveCount(0);
		const doctor = await as(owner);
		await open(doctor, "/dashboard/reception");
		await doctor.getByRole("button", { name: "Chamar" }).click();
		await expect(doctor.getByText("Em atendimento").first()).toBeVisible();
		expect((await getAppointment(owner, appointment.id)).status).toBe(
			"IN_PROGRESS",
		);

		await open(desk, `/clinics/${clinic.id}/queue`);
		await expect(desk.getByText(patient.name)).toBeVisible();

		// The panel lists patient names, so it must not leak them to anonymous visitors.
		await visitor.goto(`/clinics/${clinic.id}/queue`);
		await visitor.waitForLoadState("networkidle");
		await expect(visitor.getByText(patient.name)).toHaveCount(0);
	});

	test("paciente faz check-in pela página da clínica", async ({ as }) => {
		const owner = await createProfessional("Dona", ALL_DAY);
		const clinic = await createClinic(owner);
		const patient = await createPatient("CheckIn");
		const appointment = await book(patient, owner, laterToday(20));
		await apiJson(
			"PUT",
			`/appointments/${appointment.id}/confirm`,
			undefined,
			await tokenFor(owner),
		);
		const page = await as(patient);
		await open(page, `/clinics/${clinic.id}/checkin`);
		await page.getByRole("button", { name: "Check-in", exact: true }).click();
		await expect(page.getByText("Na fila", { exact: true })).toBeVisible();
		expect((await getAppointment(owner, appointment.id)).status).toBe(
			"CHECKED_IN",
		);
	});

	test("paciente mostra o QR code e a recepção valida o token", async ({
		as,
	}) => {
		const owner = await createProfessional("Dona", ALL_DAY);
		const clinic = await createClinic(owner);
		const receptionist = await createReceptionist(owner, clinic.id);
		const patient = await createPatient("QR");
		const appointment = await book(patient, owner, laterToday());
		await apiJson(
			"PUT",
			`/appointments/${appointment.id}/confirm`,
			undefined,
			await tokenFor(owner),
		);

		const page = await as(patient);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await page.getByRole("button", { name: "QR Check-in" }).click();
		await expect(page.getByRole("dialog").locator("svg").last()).toBeVisible();
		await expect(page.getByText(/válido por 1 hora/i)).toBeVisible();

		const { token } = await apiJson<{ token: string }>(
			"GET",
			`/appointments/${appointment.id}/checkin-token`,
			undefined,
			await tokenFor(patient),
		);
		const desk = await as(receptionist);
		await open(desk, "/dashboard/reception");
		await desk.getByPlaceholder("Token do QR Code...").fill("token-invalido");
		await desk.getByRole("button", { name: "Check-in", exact: true }).click();
		await expect(desk.getByText("Token inválido ou expirado.")).toBeVisible();
		await desk.getByPlaceholder("Token do QR Code...").fill(token);
		await desk.getByRole("button", { name: "Check-in", exact: true }).click();
		await expect(
			desk.getByText(`Check-in realizado: ${patient.name}`),
		).toBeVisible();
	});

	test("paciente não opera a recepção", async () => {
		const patient = await createPatient("SemAcesso");
		const response = await apiRequest(
			"GET",
			"/appointments/queue",
			undefined,
			await tokenFor(patient),
		);
		expect(response.status).toBe(403);
	});
});

// The web app has no screen for these two features: covered at API level only.
test.describe("Somente API (sem tela na web)", () => {
	test("atendimento sem agendamento (walk-in)", async () => {
		const owner = await createProfessional("Dona");
		const response = await apiRequest(
			"POST",
			"/appointments/walk-in",
			{
				patientName: "Paciente Balcao",
				patientCpf: generateCpf(),
				professionalId: owner.profileId,
				performedAt: localDateTime(-1, 10),
				paymentStatus: "PAID",
				paymentAmount: 150,
				paymentMethod: "CASH",
			},
			await tokenFor(owner),
		);
		expect(response.status, await response.text()).toBe(201);
	});

	test("receita digital sem S3 responde sem erro 500", async () => {
		const owner = await createProfessional("Dona");
		const patient = await createPatient("Receita");
		const appointment = await book(patient, owner, localDateTime(3, 9));
		const response = await apiRequest(
			"POST",
			"/prescriptions",
			{
				appointmentId: appointment.id,
				medications: "Dipirona 500mg de 8/8h por 3 dias",
				instructions: "Tomar após as refeições",
			},
			await tokenFor(owner),
		);
		expect(response.status, await response.text()).toBeLessThan(500);
		const mine = await apiRequest(
			"GET",
			"/prescriptions/mine",
			undefined,
			await tokenFor(patient),
		);
		expect(mine.status).toBe(200);
	});
});
