import { expect, test } from "../../fixtures/auth.fixture";
import { apiRequest, tokenFor } from "../../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	localDate,
	localDateTime,
	type TestProfessional,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

const MEDICATION = "Amoxicilina 500mg E2E (dados fictícios)";

let professional: TestProfessional;
let otherProfessional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Receitas");
	otherProfessional = await createProfessional("ReceitasOutra");
});

test.describe("Receitas: regras de emissão", () => {
	test("profissional da consulta emite receita por API e o paciente a vê na consulta", async ({
		as,
	}) => {
		const person = await createPatient("ReceitaApi");
		const appointment = await book(person, professional, localDateTime(26, 9));

		const issued = await apiRequest(
			"POST",
			"/prescriptions",
			{
				appointmentId: appointment.id,
				medications: MEDICATION,
				instructions: "Tomar a cada 8 horas E2E",
				validUntil: localDate(60),
			},
			await tokenFor(professional),
		);
		expect(issued.status, await issued.clone().text()).toBe(200);
		const prescription = (await issued.json()) as { pdfUrl: string };
		expect(prescription.pdfUrl).toBeTruthy();

		const page = await as(person);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await expect(page.getByText(MEDICATION)).toBeVisible();
	});

	test("outro profissional, paciente ou receita sem medicamento são recusados", async () => {
		const person = await createPatient("ReceitaRecusa");
		const appointment = await book(person, professional, localDateTime(27, 9));
		const path = "/prescriptions";
		const body = {
			appointmentId: appointment.id,
			medications: MEDICATION,
			validUntil: localDate(60),
		};

		const byOther = await apiRequest(
			"POST",
			path,
			body,
			await tokenFor(otherProfessional),
		);
		expect(byOther.status).toBe(400);
		expect(await byOther.text()).toContain("PRESCRIPTION_FORBIDDEN");

		const byPatient = await apiRequest(
			"POST",
			path,
			body,
			await tokenFor(person),
		);
		expect(byPatient.status).toBe(403);

		const semMedicamento = await apiRequest(
			"POST",
			path,
			{ appointmentId: appointment.id, validUntil: localDate(60) },
			await tokenFor(professional),
		);
		expect(semMedicamento.status).toBe(422);
	});
});
