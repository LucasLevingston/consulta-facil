import { expect, test } from "../../fixtures/auth.fixture";
import { API_URL, apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	localDateTime,
	type TestProfessional,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

// Needs the API pointed at an S3-compatible test server (see e2e.yml).
const PIXEL = Buffer.from(
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
	"base64",
);
const PDF = "%PDF-1.4\n%E2E resultado\n";

let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Arquivos");
});

test.describe("Arquivos no armazenamento", () => {
	test("paciente envia o resultado do exame e o profissional revisa", async ({
		as,
	}) => {
		const person = await createPatient("Resultado");
		const appointment = await book(person, professional, localDateTime(17, 9));
		const exam = await apiJson<{ id: string }>(
			"POST",
			`/appointments/${appointment.id}/exams`,
			{ examName: "HEMOGRAMA_COMPLETO" },
			await tokenFor(professional),
		);

		const page = await as(person);
		await open(page, "/dashboard/exams");
		await page.locator('input[type="file"]').setInputFiles({
			name: "resultado.pdf",
			mimeType: "application/pdf",
			buffer: Buffer.from(PDF),
		});
		const link = page.getByRole("link", { name: "resultado.pdf" });
		await expect(link).toBeVisible();
		const url = (await link.getAttribute("href")) ?? "";
		expect(url, "arquivo clínico sai por URL assinada").toContain(
			"X-Amz-Signature",
		);
		expect(await (await fetch(url)).text()).toBe(PDF);

		await apiJson(
			"PUT",
			`/exams/${exam.id}/review`,
			{ professionalNotes: "Resultado normal E2E" },
			await tokenFor(professional),
		);
		await open(page, "/dashboard/exams");
		await expect(page.getByText("Resultado normal E2E")).toBeVisible();
	});

	test("outro paciente não envia arquivo no exame alheio", async () => {
		const owner = await createPatient("Dono");
		const intruder = await createPatient("Intruso");
		const appointment = await book(owner, professional, localDateTime(18, 9));
		const exam = await apiJson<{ id: string }>(
			"POST",
			`/appointments/${appointment.id}/exams`,
			{ examName: "HEMOGRAMA_COMPLETO" },
			await tokenFor(professional),
		);
		// The intruder needs a patient profile, or the refusal would prove nothing.
		await apiJson("GET", "/patients/me", undefined, await tokenFor(intruder));
		const form = new FormData();
		form.append("file", new Blob([PDF], { type: "application/pdf" }), "x.pdf");
		const response = await fetch(`${API_URL}/exams/${exam.id}/upload`, {
			method: "PUT",
			headers: { Authorization: `Bearer ${await tokenFor(intruder)}` },
			body: form,
		});
		expect([400, 403, 404]).toContain(response.status);
	});

	test("paciente envia um documento, abre e remove", async ({ as }) => {
		const page = await as(await createPatient("Documento"));
		await open(page, "/settings");
		await page
			.locator('input[type="file"][accept=".pdf,.jpg,.jpeg,.png"]')
			.setInputFiles({
				name: "carteirinha.png",
				mimeType: "image/png",
				buffer: PIXEL,
			});
		const dialog = page.getByRole("dialog");
		await dialog.getByPlaceholder(/carteirinha/i).fill("Carteirinha E2E");
		await dialog.getByRole("button", { name: "Enviar" }).click();
		await expect(page.getByText("Documento enviado!")).toBeVisible();

		const card = page
			.locator("div.rounded-lg.border")
			.filter({ hasText: "Carteirinha E2E" })
			.last();
		const url = (await card.getByRole("link").getAttribute("href")) ?? "";
		expect((await fetch(url)).status).toBe(200);

		await card.getByRole("button").last().click();
		await expect(page.getByText("Carteirinha E2E")).toHaveCount(0);
	});

	test("paciente troca a foto de perfil e a imagem carrega", async ({ as }) => {
		const person = await createPatient("Foto");
		const page = await as(person);
		await open(page, "/settings");
		await page
			.locator('input[type="file"][accept="image/*"]')
			.first()
			.setInputFiles({
				name: "foto.png",
				mimeType: "image/png",
				buffer: PIXEL,
			});
		await expect(page.getByText("Foto atualizada com sucesso!")).toBeVisible();

		const { imageUrl } = await apiJson<{ imageUrl: string }>(
			"GET",
			"/users/me",
			undefined,
			await tokenFor(person),
		);
		expect((await fetch(imageUrl)).status).toBe(200);
	});

	test("arquivo de tipo inválido não vira foto de perfil", async () => {
		const person = await createPatient("FotoInvalida");
		const form = new FormData();
		form.append("file", new Blob([PDF], { type: "application/pdf" }), "x.pdf");
		const response = await fetch(`${API_URL}/users/me/avatar`, {
			method: "POST",
			headers: { Authorization: `Bearer ${await tokenFor(person)}` },
			body: form,
		});
		expect(response.status).toBe(400);
	});

	test("receita emitida pode ser baixada pelo paciente", async () => {
		const person = await createPatient("ReceitaPdf");
		const appointment = await book(person, professional, localDateTime(19, 9));
		const issued = await apiJson<{ id: string }>(
			"POST",
			"/prescriptions",
			{
				appointmentId: appointment.id,
				medications: "Dipirona 500mg de 8/8h por 3 dias",
				instructions: "Tomar após as refeições",
			},
			await tokenFor(professional),
		);
		const stranger = await apiRequest(
			"GET",
			`/prescriptions/${issued.id}/download`,
			undefined,
			await tokenFor(await createPatient("Curioso")),
		);
		expect([400, 403, 404]).toContain(stranger.status);

		const response = await fetch(
			`${API_URL}/prescriptions/${issued.id}/download`,
			{ headers: { Authorization: `Bearer ${await tokenFor(person)}` } },
		);
		expect(response.status).toBe(200);
		expect((await response.text()).startsWith("%PDF")).toBe(true);
	});
});
