import type { Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, forgetToken, tokenFor } from "../../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	getAppointment,
	localDateTime,
	type TestProfessional,
	uniqueSuffix,
} from "../../helpers/factories";
import { open, pickDay } from "../../helpers/ui";

// Funil de venda: a agenda do profissional, o serviço escolhido pelo paciente e a confirmação.

const WEEK = [
	"MONDAY",
	"TUESDAY",
	"WEDNESDAY",
	"THURSDAY",
	"FRIDAY",
	"SATURDAY",
	"SUNDAY",
];

async function createDirectService(
	professional: TestProfessional,
	name: string,
): Promise<{ id: string }> {
	return apiJson<{ id: string }>(
		"POST",
		"/professional-services",
		{ name, price: 120, durationMinutes: 30, requiresConsultation: false },
		await tokenFor(professional),
	);
}

/** Opens the booking form's service card, a day three days ahead and the given slot. */
async function pickServiceAndSlot(
	page: Page,
	serviceName: string,
	slot: string,
): Promise<void> {
	await page.getByRole("button", { name: new RegExp(serviceName) }).click();
	await page.getByRole("button", { name: /selecione uma data/i }).click();
	await pickDay(page, 3);
	await page.keyboard.press("Escape");
	await page.getByRole("button", { name: slot, exact: true }).click();
}

test.describe("Funil de venda: agendamento e confirmação", () => {
	test("paciente escolhe um serviço cadastrado e a consulta é gravada com ele", async ({
		as,
	}) => {
		const professional = await createProfessional("Servico Agenda");
		const serviceName = `Retorno E2E ${uniqueSuffix()}`;
		const service = await createDirectService(professional, serviceName);
		const patient = await createPatient("Escolhe Servico");

		const page = await as(patient);
		await open(
			page,
			`/dashboard/appointments/create?professionalid=${professional.profileId}`,
		);
		await pickServiceAndSlot(page, serviceName, "10:00");
		await page.getByLabel("Motivo da consulta").fill("Retorno E2E");

		const posted = page.waitForResponse(
			(r) =>
				r.request().method() === "POST" && r.url().endsWith("/appointments"),
		);
		await page.getByRole("button", { name: /confirmar agendamento/i }).click();
		const response = await posted;
		expect(response.status(), await response.text()).toBe(201);

		const created = (await response.json()) as { id: string };
		const saved = await apiJson<{ serviceId?: string | null }>(
			"GET",
			`/appointments/${created.id}`,
			undefined,
			await tokenFor(patient),
		);
		expect(saved.serviceId).toBe(service.id);
	});

	test("profissional confirma e o paciente vê a consulta confirmada", async ({
		as,
	}) => {
		const professional = await createProfessional("Confirma Paciente");
		const patient = await createPatient("Ve Confirmacao");
		const appointment = await book(patient, professional, localDateTime(6, 9));

		const page = await as(patient);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await expect(page.getByText("Confirmada", { exact: true })).toHaveCount(0);

		const doctor = await as(professional);
		await open(doctor, "/dashboard/appointments");
		const row = doctor
			.getByTestId("appointments-table")
			.getByRole("row", { name: new RegExp(patient.name) });
		await row.getByRole("button", { name: "Confirmar" }).click();
		await expect(row.getByText("Confirmada")).toBeVisible();
		expect((await getAppointment(patient, appointment.id)).status).toBe(
			"CONFIRMED",
		);

		await open(page, `/dashboard/appointments/${appointment.id}`);
		await expect(
			page.getByText("Confirmada", { exact: true }).first(),
		).toBeVisible();
	});

	test("candidata vira profissional, cadastra a agenda e recebe um agendamento confirmado", async ({
		as,
	}) => {
		// Cadastro pela tela, aprovação pela API (a tela de admin tem o próprio teste).
		const person = await createPatient("Jornada Venda");
		const applicant = await as(person);
		await open(applicant, "/dashboard/become-professional");
		await applicant.getByLabel("Profissão").click();
		await applicant
			.getByRole("option", { name: "Médico", exact: true })
			.click();
		await applicant.getByLabel("Especialidade").click();
		await applicant.getByRole("option", { name: "Cardiologia" }).click();
		await applicant
			.getByLabel("Número de registro")
			.fill(`CRM/CE ${String(Date.now()).slice(-6)}`);
		await applicant.getByRole("button", { name: "Enviar solicitação" }).click();
		await expect(
			applicant.getByText("Solicitação enviada com sucesso!"),
		).toBeVisible();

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
		// The role changes on approval; drop the token issued before it.
		forgetToken(person.email);
		const professional: TestProfessional = {
			...person,
			profileId: application.id,
		};

		// Agenda: todos os dias, 08:00 às 18:00, como nos demais testes de agenda.
		await apiJson(
			"PUT",
			"/professionals/me/schedule",
			WEEK.map((dayOfWeek) => ({
				dayOfWeek,
				startTime: "08:00",
				endTime: "18:00",
				consultationDurationMinutes: 30,
				breakBetweenConsultationsMinutes: 0,
				isActive: true,
			})),
			await tokenFor(professional),
		);

		const doctor = await as(professional);
		await open(doctor, "/settings/services");
		const serviceName = `Consulta Inicial ${uniqueSuffix()}`;
		await doctor.getByRole("button", { name: "Novo serviço" }).click();
		const dialog = doctor.getByRole("dialog");
		await dialog.getByLabel("Nome *").fill(serviceName);
		await dialog.getByLabel("Preço (R$) *").fill("150");
		await dialog.getByLabel("Duração (min) *").fill("30");
		await dialog
			.getByRole("button", { name: /salvar|criar|adicionar/i })
			.click();
		await expect(doctor.getByText("Serviço criado!")).toBeVisible();

		const client = await createPatient("Cliente Jornada");
		const clientPage = await as(client);
		await open(
			clientPage,
			`/dashboard/appointments/create?professionalid=${professional.profileId}`,
		);
		await expect(clientPage.getByText(serviceName)).toBeVisible();
		await clientPage
			.getByRole("button", { name: /selecione uma data/i })
			.click();
		await pickDay(clientPage, 3);
		await clientPage.keyboard.press("Escape");
		await clientPage
			.getByRole("button", { name: "10:00", exact: true })
			.click();

		const posted = clientPage.waitForResponse(
			(r) =>
				r.request().method() === "POST" && r.url().endsWith("/appointments"),
		);
		await clientPage
			.getByRole("button", { name: /confirmar agendamento/i })
			.click();
		const response = await posted;
		expect(response.status(), await response.text()).toBe(201);
		const created = (await response.json()) as { id: string };

		await open(doctor, "/dashboard/appointments");
		const row = doctor
			.getByTestId("appointments-table")
			.getByRole("row", { name: new RegExp(client.name) });
		await row.getByRole("button", { name: "Confirmar" }).click();
		await expect(row.getByText("Confirmada")).toBeVisible();

		await open(clientPage, `/dashboard/appointments/${created.id}`);
		await expect(
			clientPage.getByText("Confirmada", { exact: true }).first(),
		).toBeVisible();
	});
});
