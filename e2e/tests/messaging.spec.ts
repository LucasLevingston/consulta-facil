import type { Page } from "@playwright/test";
import { expect, test } from "../fixtures/auth.fixture";
import { createPatient, createProfessional } from "../helpers/factories";
import { noHorizontalOverflow, open } from "../helpers/ui";

/** Resolves once the STOMP session is up; sending before that drops the message. */
function stompConnected(page: Page): Promise<unknown> {
	return page
		.waitForEvent("websocket")
		.then((ws) =>
			ws.waitForEvent("framereceived", (frame) =>
				String(frame.payload).includes("CONNECTED"),
			),
		);
}

test.describe("Mensagens", () => {
	test("sem conversas mostra o estado vazio e cabe na tela", async ({ as }) => {
		const page = await as(await createPatient("SemChat"));
		await open(page, "/dashboard/messages");
		await expect(page.getByText("Nenhuma conversa ainda.")).toBeVisible();
		await noHorizontalOverflow(page);
	});

	test("paciente inicia a conversa e as mensagens chegam em tempo real", async ({
		as,
	}) => {
		const professional = await createProfessional("Chat");
		const patient = await createPatient("Chat");

		const page = await as(patient);
		await open(page, `/professionals/${professional.profileId}`);
		const patientSocket = stompConnected(page);
		await page.getByRole("button", { name: /mensagem/i }).click();
		await expect(page).toHaveURL(/\/dashboard\/messages\?c=/);
		await patientSocket;

		const doctor = await as(professional);
		await open(doctor, "/dashboard/messages");
		const doctorSocket = stompConnected(doctor);
		await doctor
			.getByRole("button", { name: new RegExp(patient.name) })
			.click();
		await doctorSocket;

		await page
			.getByPlaceholder("Escreva uma mensagem...")
			.fill("Olá, doutora E2E");
		await page.getByRole("button", { name: "Enviar" }).click();
		await expect(doctor.getByText("Olá, doutora E2E").last()).toBeVisible();

		await doctor
			.getByPlaceholder("Escreva uma mensagem...")
			.fill("Bom dia, paciente E2E");
		await doctor.getByPlaceholder("Escreva uma mensagem...").press("Enter");
		await expect(page.getByText("Bom dia, paciente E2E").last()).toBeVisible();

		await page.reload();
		await page.waitForLoadState("networkidle");
		await expect(page.getByText("Olá, doutora E2E").last()).toBeVisible();
	});
});
