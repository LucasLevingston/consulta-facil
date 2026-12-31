import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	localDateTime,
	type TestProfessional,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface ExamRequest {
	id: string;
	examName: string;
	instructions: string | null;
	status: string;
}

const INSTRUCTIONS = "Jejum de 8 horas E2E";

let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Solicitacao");
});

test.describe("Solicitação de exame pelo profissional", () => {
	test("profissional solicita exame na consulta e o paciente vê como pendente", async ({
		as,
	}) => {
		const person = await createPatient("SolicitaExame");
		const appointment = await book(person, professional, localDateTime(20, 9));

		const doctor = await as(professional);
		await open(doctor, `/dashboard/appointments/${appointment.id}`);
		await doctor.getByRole("button", { name: "Solicitar exame" }).click();
		await doctor.getByLabel("Nome do exame").click();
		await doctor
			.getByRole("option", { name: "Hemograma Completo", exact: true })
			.click();
		await doctor.getByLabel("Instruções (opcional)").fill(INSTRUCTIONS);

		const created = doctor.waitForResponse(
			(r) =>
				r.request().method() === "POST" &&
				r.url().endsWith(`/appointments/${appointment.id}/exams`),
		);
		await doctor
			.getByRole("button", { name: "Solicitar", exact: true })
			.click();
		expect((await created).status()).toBe(201);
		await expect(
			doctor.getByText("Solicitação de exame criada!"),
		).toBeVisible();

		const exams = await apiJson<ExamRequest[]>(
			"GET",
			`/appointments/${appointment.id}/exams`,
			undefined,
			await tokenFor(professional),
		);
		expect(exams).toHaveLength(1);
		expect(exams[0]).toMatchObject({
			examName: "HEMOGRAMA_COMPLETO",
			instructions: INSTRUCTIONS,
			status: "PENDING",
		});

		const patientPage = await as(person);
		await open(patientPage, "/dashboard/exams");
		await expect(patientPage.getByText(INSTRUCTIONS)).toBeVisible();
		await expect(
			patientPage.getByText("Pendente", { exact: true }),
		).toBeVisible();
		await expect(
			patientPage.getByRole("link", { name: /escolher laboratório/i }),
		).toBeVisible();
	});

	test("API recusa exame sem tipo e paciente não pode solicitar", async () => {
		const person = await createPatient("SemPermissao");
		const appointment = await book(person, professional, localDateTime(21, 9));
		const path = `/appointments/${appointment.id}/exams`;

		const asPatient = await apiRequest(
			"POST",
			path,
			{ examName: "HEMOGRAMA_COMPLETO" },
			await tokenFor(person),
		);
		expect(asPatient.status).toBe(403);

		const withoutType = await apiRequest(
			"POST",
			path,
			{ instructions: INSTRUCTIONS },
			await tokenFor(professional),
		);
		expect(withoutType.status).toBe(422);
		expect(await withoutType.text()).toContain("Tipo de exame é obrigatório");

		const listed = await apiJson<ExamRequest[]>(
			"GET",
			path,
			undefined,
			await tokenFor(professional),
		);
		expect(listed).toHaveLength(0);
	});
});
