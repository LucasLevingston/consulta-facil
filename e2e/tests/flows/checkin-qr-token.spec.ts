import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	ALL_DAY,
	book,
	canBookLaterToday,
	createPatient,
	createProfessional,
	getAppointment,
	laterToday,
	type TestProfessional,
	type TestUser,
} from "../../helpers/factories";

const SAME_DAY_SKIP = "Depois das 23:25 não há horário para hoje";

/** Confirmed appointment for today: the QR token and the check-in only work on the day itself. */
async function confirmedToday(owner: TestProfessional, patient: TestUser) {
	const appointment = await book(patient, owner, laterToday(20));
	await apiJson(
		"PUT",
		`/appointments/${appointment.id}/confirm`,
		undefined,
		await tokenFor(owner),
	);
	return appointment;
}

test.describe("Check-in por QR (contrato da API)", () => {
	test("paciente gera o token do próprio agendamento e o check-in o põe na fila", async () => {
		test.skip(!canBookLaterToday(), SAME_DAY_SKIP);
		const owner = await createProfessional("Dona", ALL_DAY);
		const patient = await createPatient("QrApi");
		const appointment = await confirmedToday(owner, patient);

		const issued = await apiJson<{ appointmentId: string; token: string }>(
			"GET",
			`/appointments/${appointment.id}/checkin-token`,
			undefined,
			await tokenFor(patient),
		);
		expect(issued.appointmentId).toBe(appointment.id);
		expect(issued.token).toBeTruthy();

		const checkedIn = await apiJson<{
			status: string;
			checkedInAt: string | null;
		}>(
			"POST",
			`/appointments/checkin?token=${encodeURIComponent(issued.token)}`,
			undefined,
			await tokenFor(patient),
		);
		expect(checkedIn.status).toBe("CHECKED_IN");
		expect(checkedIn.checkedInAt).not.toBeNull();
		expect((await getAppointment(owner, appointment.id)).status).toBe(
			"CHECKED_IN",
		);
	});

	test("token inválido é recusado com 400 e a mensagem da API", async () => {
		// Token validation runs before the same-day rule, so this needs no clock check.
		const patient = await createPatient("QrInvalido");
		const response = await apiRequest(
			"POST",
			"/appointments/checkin?token=token-invalido",
			undefined,
			await tokenFor(patient),
		);
		expect(response.status).toBe(400);
		expect(await response.text()).toContain("Invalid or expired QR code token");
	});

	test("token de outro paciente não gera nem faz check-in", async () => {
		test.skip(!canBookLaterToday(), SAME_DAY_SKIP);
		const owner = await createProfessional("Dona", ALL_DAY);
		const patient = await createPatient("QrDono");
		const intruder = await createPatient("QrIntruso");
		const appointment = await confirmedToday(owner, patient);
		const { token } = await apiJson<{ token: string }>(
			"GET",
			`/appointments/${appointment.id}/checkin-token`,
			undefined,
			await tokenFor(patient),
		);

		const generated = await apiRequest(
			"GET",
			`/appointments/${appointment.id}/checkin-token`,
			undefined,
			await tokenFor(intruder),
		);
		expect(generated.status).toBe(400);

		const checkedIn = await apiRequest(
			"POST",
			`/appointments/checkin?token=${encodeURIComponent(token)}`,
			undefined,
			await tokenFor(intruder),
		);
		expect(checkedIn.status).toBe(403);
		expect((await getAppointment(owner, appointment.id)).status).not.toBe(
			"CHECKED_IN",
		);
	});

	test("só o paciente gera o token: profissional recebe 403", async () => {
		test.skip(!canBookLaterToday(), SAME_DAY_SKIP);
		const owner = await createProfessional("Dona", ALL_DAY);
		const patient = await createPatient("QrPapel");
		const appointment = await confirmedToday(owner, patient);

		const response = await apiRequest(
			"GET",
			`/appointments/${appointment.id}/checkin-token`,
			undefined,
			await tokenFor(owner),
		);
		expect(response.status).toBe(403);
	});
});
