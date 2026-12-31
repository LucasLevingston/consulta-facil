import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import { stompConnected } from "../../helpers/chat.helper";
import { createPatient, createProfessional } from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface Notice {
	id: string;
	type: string;
	title: string;
	message: string;
	status: string;
}

interface Conversation {
	id: string;
}

const bell = { name: "Notificações" } as const;

test.describe("Notificações de mensagem (fluxo)", () => {
	test("mensagem nova avisa só o destinatário, aparece no sino e marcar como lida muda o status", async ({
		as,
	}) => {
		const professional = await createProfessional("Avisada Chat");
		const patient = await createPatient("Remetente");
		const patientToken = await tokenFor(patient);
		const doctorToken = await tokenFor(professional);
		const conversation = await apiJson<Conversation>(
			"POST",
			`/conversations/${professional.userId}`,
			undefined,
			patientToken,
		);

		const newMessageNotices = (token: string) =>
			apiJson<Notice[]>("GET", "/notifications/me", undefined, token).then(
				(all) => all.filter((n) => n.type === "NEW_MESSAGE"),
			);

		const sender = await as(patient);
		const connected = stompConnected(sender);
		await open(sender, `/dashboard/messages?c=${conversation.id}`);
		await connected;
		await sender
			.getByPlaceholder("Escreva uma mensagem...")
			.fill("Aviso de notificação");
		await sender.getByRole("button", { name: "Enviar" }).click();

		await expect
			.poll(async () => (await newMessageNotices(doctorToken)).length)
			.toBe(1);
		const [notice] = await newMessageNotices(doctorToken);
		expect(notice.title).toBe("Nova mensagem");
		expect(notice.message).toContain(patient.name);
		expect(notice.status).toBe("PENDING");
		expect(await newMessageNotices(patientToken)).toHaveLength(0);

		const doctor = await as(professional);
		await doctor.getByRole("button", bell).click();
		await expect(doctor.getByText("Nova mensagem").first()).toBeVisible();

		const marked = await apiJson<Notice>(
			"PUT",
			`/notifications/${notice.id}/read`,
			undefined,
			doctorToken,
		);
		expect(marked.status).toBe("READ");
		await expect
			.poll(async () => (await newMessageNotices(doctorToken))[0]?.status)
			.toBe("READ");
	});

	test("sem token a lista de notificações é recusada", async () => {
		const response = await apiRequest("GET", "/notifications/me");
		expect([401, 403]).toContain(response.status);
	});
});
