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

let professional: TestProfessional;
let patient: TestUser;
let stranger: TestUser;

test.beforeAll(async () => {
	professional = await createProfessional("Clinica");
	patient = await createPatient("Zuleide");
	stranger = await createPatient("Alheio");
	await book(patient, professional, localDateTime(2, 9));
});

test.describe("Pacientes", () => {
	test("profissional vê somente os próprios pacientes, busca, ordena e abre o perfil", async ({
		as,
	}) => {
		const page = await as(professional);
		await open(page, "/dashboard/patients");
		const grid = page.getByTestId("patients-table");
		await expect(grid.getByText(patient.name)).toBeVisible();
		await expect(grid.getByText(stranger.name)).toHaveCount(0);

		await page.getByPlaceholder("Buscar por nome...").fill("ZZZ_sem_resultado");
		await expect(page.getByText("Nenhum paciente encontrado.")).toBeVisible();
		await page.getByPlaceholder("Buscar por nome...").fill("Zuleide");
		await expect(grid.getByText(patient.name)).toBeVisible();

		await page.getByRole("combobox").click();
		await page.getByRole("option", { name: /nome \(a/i }).click();
		await expect(page).toHaveURL(/sort=name/);

		await page
			.getByRole("link", { name: /ver perfil/i })
			.first()
			.click();
		await expect(page).toHaveURL(
			new RegExp(`/dashboard/patients/${patient.userId}`),
		);
		await expect(page.getByText(patient.name).first()).toBeVisible();
	});

	test("admin vê a lista geral e pagina", async ({ adminPage: page }) => {
		await open(page, "/dashboard/patients");
		await expect(page.getByTestId("patients-table")).toBeVisible();
		await page.getByRole("button", { name: "Próxima página" }).click();
		await expect(page).toHaveURL(/page=1/);
		await expect(page.getByTestId("patients-table")).toBeVisible();
	});

	test("paciente não acessa a lista de pacientes", async ({
		authenticatedPage: page,
	}) => {
		await open(page, "/dashboard/patients");
		await expect(page.getByTestId("patients-table")).toHaveCount(0);
	});

	test("visitante é levado ao login", async ({ page }) => {
		await page.goto("/dashboard/patients");
		await expect(page).toHaveURL(/\/auth\/login/);
	});
});
