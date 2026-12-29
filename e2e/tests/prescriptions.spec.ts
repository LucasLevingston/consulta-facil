import { expect, test } from "../fixtures/auth.fixture";
import {
	book,
	createPatient,
	createProfessional,
	localDateTime,
	type TestProfessional,
	type TestUser,
} from "../helpers/factories";
import { open } from "../helpers/ui";

const MEDICATION = "Dipirona 500mg (dados fictícios E2E)";

let professional: TestProfessional;
let patient: TestUser;

test.beforeAll(async () => {
	professional = await createProfessional();
	patient = await createPatient();
});

test.describe("Receita na consulta", () => {
	test("profissional emite receita pela consulta e o patientPagee a vê", async ({
		as,
	}) => {
		const appointment = await book(patient, professional, localDateTime(2, 11));

		const doctor = await as(professional);
		await open(doctor, `/dashboard/appointments/${appointment.id}`);
		await doctor.getByRole("button", { name: "Emitir receita" }).click();
		await doctor.getByLabel("Medicamentos").fill(MEDICATION);

		const posted = doctor.waitForResponse(
			(r) =>
				r.request().method() === "POST" && r.url().endsWith("/prescriptions"),
		);
		await doctor
			.getByRole("button", { name: "Emitir receita", exact: true })
			.click();
		const response = await posted;
		expect(response.status(), await response.text()).toBe(200);
		await expect(doctor.getByText(MEDICATION)).toBeVisible();

		const patientPage = await as(patient);
		await open(patientPage, `/dashboard/appointments/${appointment.id}`);
		await expect(patientPage.getByText(MEDICATION)).toBeVisible();
	});

	test("patientPagee não vê o botão de emitir receita", async ({ as }) => {
		const appointment = await book(patient, professional, localDateTime(3, 14));
		const page = await as(patient);
		await open(page, `/dashboard/appointments/${appointment.id}`);
		await expect(page.getByText("Receitas", { exact: true })).toBeVisible();
		await expect(
			page.getByRole("button", { name: "Emitir receita" }),
		).toHaveCount(0);
	});
});
