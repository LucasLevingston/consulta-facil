import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { apiRequest, tokenFor } from "../../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	getAppointment,
	localDateTime,
	type TestProfessional,
	type TestUser,
} from "../../helpers/factories";
import { open, pickDay } from "../../helpers/ui";

let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Remarcacao");
});

/** Each test books its own appointments for a fresh patient, so tests stay independent. */
async function bookedPatient(daysAhead: number, hour: number) {
	const patient: TestUser = await createPatient("Remarca");
	const appointment = await book(
		patient,
		professional,
		localDateTime(daysAhead, hour),
	);
	return { patient, appointment };
}

function appointmentRow(page: Page, professionalName: string): Locator {
	return page
		.getByTestId("appointments-table")
		.getByRole("row")
		.filter({ hasText: professionalName });
}

test.describe("Paciente remarca e cancela a consulta", () => {
	test("remarca para outro dia e horário e a API grava o novo horário", async ({
		as,
	}) => {
		const { patient, appointment } = await bookedPatient(3, 9);
		const page = await as(patient);
		await open(page, `/dashboard/appointments/${appointment.id}`);

		await page.getByRole("button", { name: "Remarcar" }).click();
		const dialog = page.getByRole("dialog");
		await expect(dialog.getByText("Remarcar consulta")).toBeVisible();

		await dialog.getByRole("button", { name: "Selecione a nova data" }).click();
		await pickDay(page, 6);
		await dialog.locator("#reschedule-time").fill("11:00");

		const rescheduled = page.waitForResponse(
			(r) =>
				r.request().method() === "PUT" &&
				r.url().endsWith(`/appointments/${appointment.id}/reschedule`),
		);
		await dialog.getByRole("button", { name: "Confirmar remarcação" }).click();
		const response = await rescheduled;
		expect(response.status(), await response.text()).toBe(200);
		await expect(
			page.getByText("Consulta remarcada com sucesso!"),
		).toBeVisible();

		const saved = await getAppointment(patient, appointment.id);
		expect(saved.scheduledAt.slice(0, 16)).toBe(
			localDateTime(6, 11).slice(0, 16),
		);
	});

	test("cancela a consulta com motivo e ela sai da agenda como cancelada", async ({
		as,
	}) => {
		const { patient, appointment } = await bookedPatient(4, 10);
		const page = await as(patient);
		await open(page, "/dashboard/appointments");

		await appointmentRow(page, professional.name)
			.getByRole("button", { name: "Cancelar", exact: true })
			.click();
		const dialog = page.getByRole("dialog");
		await expect(dialog.getByText("Cancelar Consulta")).toBeVisible();
		await dialog.getByLabel("Motivo do cancelamento").fill("Imprevisto E2E");

		const cancelled = page.waitForResponse(
			(r) =>
				r.request().method() === "PUT" &&
				r.url().endsWith(`/appointments/${appointment.id}/cancel`),
		);
		await dialog
			.getByRole("button", { name: "Confirmar cancelamento" })
			.click();
		const response = await cancelled;
		expect(response.status(), await response.text()).toBe(200);

		const saved = await getAppointment(patient, appointment.id);
		expect(saved.status).toBe("CANCELED");
		expect(saved.cancellationReason).toBe("Imprevisto E2E");
	});

	test("a API recusa cancelar sem motivo e não altera a consulta", async () => {
		const { patient, appointment } = await bookedPatient(5, 14);
		const token = await tokenFor(patient);
		const response = await apiRequest(
			"PUT",
			`/appointments/${appointment.id}/cancel`,
			{ cancellationReason: "" },
			token,
		);
		// @NotBlank no CancelAppointmentDTO falha com 422 (Bean Validation), não 400.
		expect(response.status).toBe(422);

		const saved = await getAppointment(patient, appointment.id);
		expect(saved.status).toBe("PENDING");
	});
});
