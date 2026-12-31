import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	type Appointment,
	book,
	createPatient,
	createProfessional,
	getAppointment,
	localDateTime,
	type TestProfessional,
	type TestUser,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Avaliacao");
});

/** Books for a fresh patient and walks the visit to COMPLETED through the API. */
async function completedAppointment(
	daysAhead: number,
	hour: number,
): Promise<{ patient: TestUser; appointment: Appointment }> {
	const patient = await createPatient("Avalia");
	const booked = await book(
		patient,
		professional,
		localDateTime(daysAhead, hour),
	);
	const proToken = await tokenFor(professional);
	await apiJson(
		"PUT",
		`/appointments/${booked.id}/confirm`,
		undefined,
		proToken,
	);
	await apiJson(
		"PUT",
		`/appointments/${booked.id}/complete`,
		undefined,
		proToken,
	);
	return { patient, appointment: await getAppointment(patient, booked.id) };
}

test.describe("Paciente avalia consulta concluída", () => {
	test("dá 4 estrelas com comentário e a API grava a avaliação", async ({
		as,
	}) => {
		const { patient, appointment } = await completedAppointment(2, 15);
		const page = await as(patient);
		await open(page, `/dashboard/appointments/${appointment.id}`);

		await page.getByRole("button", { name: "Avaliar consulta" }).click();
		const dialog = page.getByRole("dialog");
		const submit = dialog.getByRole("button", { name: "Enviar avaliação" });
		await expect(submit).toBeDisabled();

		await dialog.getByRole("button", { name: "4 estrelas" }).click();
		await dialog.locator("#rating-comment").fill("Atendimento claro");
		await expect(submit).toBeEnabled();

		const rated = page.waitForResponse(
			(r) =>
				r.request().method() === "POST" &&
				r.url().endsWith(`/appointments/${appointment.id}/rate`),
		);
		await submit.click();
		const response = await rated;
		expect(response.status(), await response.text()).toBe(200);
		await expect(
			page.getByText("Avaliação enviada com sucesso!"),
		).toBeVisible();

		const saved = await getAppointment(patient, appointment.id);
		expect(saved.rating).toBe(4);
		expect(saved.ratingComment).toBe("Atendimento claro");
	});

	test("a API aceita a avaliação uma vez e recusa a segunda", async () => {
		const { patient, appointment } = await completedAppointment(3, 16);
		const token = await tokenFor(patient);
		const path = `/appointments/${appointment.id}/rate`;

		const first = await apiRequest("POST", path, { stars: 5 }, token);
		expect(first.status).toBe(200);

		const second = await apiRequest("POST", path, { stars: 1 }, token);
		expect(second.status).toBeGreaterThanOrEqual(400);
		expect(second.status).toBeLessThan(500);

		const saved = await getAppointment(patient, appointment.id);
		expect(saved.rating).toBe(5);
	});

	test("consulta ainda não concluída não aceita avaliação", async () => {
		const patient = await createPatient("Pendente");
		const booked = await book(patient, professional, localDateTime(4, 9));
		const response = await apiRequest(
			"POST",
			`/appointments/${booked.id}/rate`,
			{ stars: 3 },
			await tokenFor(patient),
		);
		expect(response.status).toBeGreaterThanOrEqual(400);
		expect(response.status).toBeLessThan(500);
		expect(
			(await getAppointment(patient, booked.id)).rating ?? null,
		).toBeNull();
	});

	test("nota fora de 1 a 5 é recusada pela API", async () => {
		const { patient, appointment } = await completedAppointment(5, 10);
		const response = await apiRequest(
			"POST",
			`/appointments/${appointment.id}/rate`,
			{ stars: 6 },
			await tokenFor(patient),
		);
		// Bean Validation (@Max) falha com 422 no GlobalExceptionHandler da API.
		expect(response.status).toBe(422);
	});
});
