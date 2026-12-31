import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import { stompConnected } from "../../helpers/chat.helper";
import {
	createPatient,
	createProfessional,
	uniqueSuffix,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface Conversation {
	id: string;
	unreadCount: number;
}

interface ChatMessage {
	content: string;
}

test.describe("Mensagens paciente e profissional (fluxo)", () => {
	test("uma conversa por par, mensagem chega ao histórico e a leitura zera a contagem", async ({
		as,
	}) => {
		const professional = await createProfessional("Chat");
		const patient = await createPatient("ChatFluxo");
		const patientToken = await tokenFor(patient);
		const doctorToken = await tokenFor(professional);

		// The conversation is keyed by the professional's user id, not the profile id.
		const first = await apiJson<Conversation>(
			"POST",
			`/conversations/${professional.userId}`,
			undefined,
			patientToken,
		);
		const again = await apiJson<Conversation>(
			"POST",
			`/conversations/${professional.userId}`,
			undefined,
			patientToken,
		);
		expect(again.id).toBe(first.id);

		const page = await as(patient);
		const connected = stompConnected(page);
		await open(page, `/dashboard/messages?c=${first.id}`);
		await connected;
		const text = `Mensagem de fluxo ${uniqueSuffix()}`;
		await page.getByPlaceholder("Escreva uma mensagem...").fill(text);
		await page.getByRole("button", { name: "Enviar" }).click();

		await expect
			.poll(async () =>
				(
					await apiJson<{ content: ChatMessage[] }>(
						"GET",
						`/conversations/${first.id}/messages`,
						undefined,
						doctorToken,
					)
				).content.some((message) => message.content === text),
			)
			.toBe(true);

		const unread = async () =>
			(
				await apiJson<Conversation[]>(
					"GET",
					"/conversations",
					undefined,
					doctorToken,
				)
			).find((c) => c.id === first.id)?.unreadCount;
		await expect.poll(unread).toBeGreaterThan(0);

		const marked = await apiRequest(
			"POST",
			`/conversations/${first.id}/read`,
			undefined,
			doctorToken,
		);
		expect(marked.status).toBe(204);
		await expect.poll(unread).toBe(0);
	});

	test("outro usuário não lê o histórico da conversa", async () => {
		const professional = await createProfessional("Privada");
		const patient = await createPatient("Dona da conversa");
		const outsider = await createPatient("Estranho");
		const conversation = await apiJson<Conversation>(
			"POST",
			`/conversations/${professional.userId}`,
			undefined,
			await tokenFor(patient),
		);

		const response = await apiRequest(
			"GET",
			`/conversations/${conversation.id}/messages`,
			undefined,
			await tokenFor(outsider),
		);
		expect([403, 404]).toContain(response.status);
	});
});
