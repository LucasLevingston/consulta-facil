import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	ALL_DAY,
	book,
	canBookLaterToday,
	createClinic,
	createPatient,
	createProfessional,
	createReceptionist,
	laterToday,
} from "../../helpers/factories";

const SAME_DAY_SKIP = "Depois das 23:25 não há horário para hoje";

interface QueueItem {
	id: string;
	status: string;
}

test.describe("Fila da recepção: entrada e chamada (contrato da API)", () => {
	test("recepção põe na fila, a fila do profissional mostra o paciente e só o profissional chama", async () => {
		test.skip(!canBookLaterToday(), SAME_DAY_SKIP);
		const owner = await createProfessional("Dona", ALL_DAY);
		const clinic = await createClinic(owner);
		const receptionist = await createReceptionist(owner, clinic.id);
		const patient = await createPatient("FilaApi");
		const appointment = await book(patient, owner, laterToday(30));
		const desk = await tokenFor(receptionist);
		const doctor = await tokenFor(owner);

		const awaitingIds = async () =>
			(
				await apiJson<QueueItem[]>(
					"GET",
					"/appointments/awaiting-checkin",
					undefined,
					desk,
				)
			).map((item) => item.id);
		await expect.poll(awaitingIds).toContain(appointment.id);

		const queued = await apiJson<{ status: string }>(
			"POST",
			`/appointments/${appointment.id}/checkin`,
			undefined,
			desk,
		);
		expect(queued.status).toBe("CHECKED_IN");
		await expect.poll(awaitingIds).not.toContain(appointment.id);

		const queue = await apiJson<QueueItem[]>(
			"GET",
			"/appointments/queue",
			undefined,
			doctor,
		);
		expect(queue).toContainEqual(
			expect.objectContaining({ id: appointment.id, status: "CHECKED_IN" }),
		);

		const refused = await apiRequest(
			"PUT",
			`/appointments/${appointment.id}/call`,
			undefined,
			desk,
		);
		expect(refused.status).toBe(403);

		const called = await apiJson<{ status: string; calledAt: string | null }>(
			"PUT",
			`/appointments/${appointment.id}/call`,
			undefined,
			doctor,
		);
		expect(called.status).toBe("IN_PROGRESS");
		expect(called.calledAt).not.toBeNull();
	});

	test("recepcionista de outra clínica não põe o paciente na fila", async () => {
		test.skip(!canBookLaterToday(), SAME_DAY_SKIP);
		const owner = await createProfessional("Dona", ALL_DAY);
		const patient = await createPatient("FilaOutra");
		const appointment = await book(patient, owner, laterToday(30));

		const other = await createProfessional("Outra", ALL_DAY);
		const otherClinic = await createClinic(other);
		const outsider = await createReceptionist(other, otherClinic.id);

		const response = await apiRequest(
			"POST",
			`/appointments/${appointment.id}/checkin`,
			undefined,
			await tokenFor(outsider),
		);
		expect(response.status).toBe(400);
	});
});
