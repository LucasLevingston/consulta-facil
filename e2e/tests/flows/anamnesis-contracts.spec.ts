import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	localDateTime,
	type TestProfessional,
} from "../../helpers/factories";

let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Anamnese");
});

test.describe("Anamnese: contrato da API", () => {
	test("profissional salva a anamnese e o paciente lê os mesmos campos", async () => {
		const person = await createPatient("AnamneseLeitura");
		const appointment = await book(person, professional, localDateTime(21, 9));

		const saved = await apiJson<{ chiefComplaint: string; allergies: string }>(
			"PUT",
			`/appointments/${appointment.id}/anamnesis`,
			{ chiefComplaint: "Tosse persistente E2E", allergies: "Dipirona E2E" },
			await tokenFor(professional),
		);
		expect(saved.chiefComplaint).toBe("Tosse persistente E2E");

		const read = await apiJson<{
			appointmentId: string;
			chiefComplaint: string;
			allergies: string;
		}>(
			"GET",
			`/appointments/${appointment.id}/anamnesis`,
			undefined,
			await tokenFor(person),
		);
		expect(read.appointmentId).toBe(appointment.id);
		expect(read.chiefComplaint).toBe("Tosse persistente E2E");
		expect(read.allergies).toBe("Dipirona E2E");
	});

	test("queixa principal em branco é recusada com 422 e nada é gravado", async () => {
		const person = await createPatient("AnamneseBranco");
		const appointment = await book(person, professional, localDateTime(22, 9));
		const token = await tokenFor(professional);

		const blank = await apiRequest(
			"PUT",
			`/appointments/${appointment.id}/anamnesis`,
			{ chiefComplaint: "   " },
			token,
		);
		expect(blank.status).toBe(422);

		const missing = await apiRequest(
			"PUT",
			`/appointments/${appointment.id}/anamnesis`,
			{ allergies: "Nenhuma E2E" },
			token,
		);
		expect(missing.status).toBe(422);

		const read = await apiRequest(
			"GET",
			`/appointments/${appointment.id}/anamnesis`,
			undefined,
			await tokenFor(person),
		);
		// Nothing was stored by the refused saves: the API answers 204 with no body.
		expect(read.status).toBe(204);
	});

	test("endpoints de IA recusam lista de mensagens vazia com 422", async () => {
		const token = await tokenFor(await createPatient("IAVazia"));
		for (const path of ["/ai/anamnesis/chat", "/ai/anamnesis/extract"]) {
			const response = await apiRequest("POST", path, { messages: [] }, token);
			expect(response.status, path).toBe(422);
		}
	});

	test("mensagem sem papel ou sem conteúdo é recusada com 422", async () => {
		const token = await tokenFor(await createPatient("IAMensagem"));
		const invalid = [[{ role: "", content: "Oi" }], [{ role: "user" }]];
		for (const messages of invalid) {
			const response = await apiRequest(
				"POST",
				"/ai/anamnesis/extract",
				{ messages },
				token,
			);
			expect(response.status).toBe(422);
		}
	});
});
