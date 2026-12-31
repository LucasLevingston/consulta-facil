import { expect, test } from "../../fixtures/auth.fixture";
import { API_URL, apiJson, apiRequest, tokenFor } from "../../helpers/api";
import { createPatient, type TestUser } from "../../helpers/factories";
import { open } from "../../helpers/ui";

// Needs the API pointed at an S3-compatible test server (see e2e.yml).
const PIXEL = Buffer.from(
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
	"base64",
);

interface PatientDocument {
	id: string;
	documentType: string;
	documentLabel: string | null;
	fileUrl: string;
	fileName: string;
}

const documentsPath = "/patients/me/documents";

async function listDocuments(person: TestUser): Promise<PatientDocument[]> {
	return apiJson<PatientDocument[]>(
		"GET",
		documentsPath,
		undefined,
		await tokenFor(person),
	);
}

async function uploadDocument(
	person: TestUser,
	fields: { documentType?: string; documentLabel?: string },
	file: { name: string; type: string; bytes: Buffer },
): Promise<Response> {
	const form = new FormData();
	const blob = new Blob([new Uint8Array(file.bytes)], { type: file.type });
	form.append("file", blob, file.name);
	if (fields.documentType !== undefined) {
		form.append("documentType", fields.documentType);
	}
	if (fields.documentLabel !== undefined) {
		form.append("documentLabel", fields.documentLabel);
	}
	return fetch(`${API_URL}${documentsPath}`, {
		method: "POST",
		headers: { Authorization: `Bearer ${await tokenFor(person)}` },
		body: form,
	});
}

test.describe("Documentos do paciente: contrato", () => {
	test("tipo obrigatório e arquivo fora do padrão são recusados com 400", async () => {
		const person = await createPatient("DocInvalido");
		const image = { name: "rg.png", type: "image/png", bytes: PIXEL };

		const withoutType = await uploadDocument(person, {}, image);
		expect(withoutType.status).toBe(400);

		const unknownType = await uploadDocument(
			person,
			{ documentType: "PASSAPORTE" },
			image,
		);
		expect(unknownType.status).toBe(400);

		const notAClinicalFile = await uploadDocument(
			person,
			{ documentType: "OTHER" },
			{
				name: "rg.png",
				type: "image/png",
				bytes: Buffer.from("isto não é uma imagem"),
			},
		);
		expect(notAClinicalFile.status).toBe(400);

		expect(await listDocuments(person)).toEqual([]);
	});

	test("documentos são exclusivos do paciente", async () => {
		const response = await apiRequest(
			"GET",
			documentsPath,
			undefined,
			await tokenFor("admin"),
		);
		expect(response.status).toBe(403);
	});

	test("envia pela API, lista com tipo e rótulo, abre o arquivo e remove", async () => {
		const person = await createPatient("DocApi");
		const response = await uploadDocument(
			person,
			{ documentType: "CNH", documentLabel: "CNH E2E" },
			{ name: "cnh.png", type: "image/png", bytes: PIXEL },
		);
		expect(response.status).toBe(200);
		const sent = (await response.json()) as PatientDocument;
		expect(sent.documentType).toBe("CNH");
		expect(sent.documentLabel).toBe("CNH E2E");

		const [listed] = await listDocuments(person);
		expect(listed.id).toBe(sent.id);
		expect(listed.fileUrl).toBeTruthy();
		expect((await fetch(listed.fileUrl)).status).toBe(200);

		const removed = await apiRequest(
			"DELETE",
			`${documentsPath}/${sent.id}`,
			undefined,
			await tokenFor(person),
		);
		expect(removed.ok).toBe(true);
		expect(await listDocuments(person)).toEqual([]);
	});
});

test.describe("Documentos do paciente: tela", () => {
	test("paciente envia uma CNH com rótulo e vê o tipo na lista", async ({
		as,
	}) => {
		const person = await createPatient("DocTela");
		const page = await as(person);
		await open(page, "/settings");
		await page
			.locator('input[type="file"][accept=".pdf,.jpg,.jpeg,.png"]')
			.setInputFiles({
				name: "cnh.png",
				mimeType: "image/png",
				buffer: PIXEL,
			});

		const dialog = page.getByRole("dialog");
		await dialog.getByRole("combobox").click();
		await page.getByRole("option", { name: "CNH", exact: true }).click();
		await dialog.getByPlaceholder(/carteirinha/i).fill("CNH E2E");
		await dialog.getByRole("button", { name: "Enviar" }).click();
		await expect(page.getByText("Documento enviado!")).toBeVisible();

		await expect(page.getByText("CNH", { exact: true })).toBeVisible();
		await expect(page.getByText("CNH E2E", { exact: true })).toBeVisible();
		const [sent] = await listDocuments(person);
		expect(sent.documentType).toBe("CNH");
		expect(sent.documentLabel).toBe("CNH E2E");
	});
});
