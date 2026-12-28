import { expect, test } from "../fixtures/auth.fixture";
import { apiJson, tokenFor } from "../helpers/api";
import {
	book,
	createPatient,
	createProfessional,
	localDateTime,
} from "../helpers/factories";
import { open } from "../helpers/ui";

const bell = { name: "Notificações" } as const;

test.describe("Notificações", () => {
	test("conta nova mostra o estado vazio", async ({ as }) => {
		const page = await as(await createPatient("SemAviso"));
		await page.getByRole("button", bell).click();
		await expect(
			page.getByText("Nenhuma notificação por enquanto."),
		).toBeVisible();
		await expect(
			page.getByRole("button", { name: /marcar todas como lidas/i }),
		).toHaveCount(0);
	});

	test("agendamento notifica o profissional e permite marcar tudo como lido", async ({
		as,
	}) => {
		const professional = await createProfessional("Avisada");
		const patient = await createPatient("Avisa");
		await book(patient, professional, localDateTime(2, 9));
		const unread = async () =>
			(
				await apiJson<{ count: number }>(
					"GET",
					"/notifications/me/unread-count",
					undefined,
					await tokenFor(professional),
				)
			).count;
		await expect.poll(unread).toBeGreaterThan(0);

		const page = await as(professional);
		const button = page.getByRole("button", bell);
		await expect(button).toHaveText(/\d/);
		await button.click();
		await expect(page.getByText(patient.name).first()).toBeVisible();
		await page
			.getByRole("button", { name: /marcar todas como lidas/i })
			.click();
		await expect.poll(unread).toBe(0);
		await expect(
			page.getByRole("button", { name: /marcar todas como lidas/i }),
		).toHaveCount(0);
	});

	test("nova consulta aparece sem recarregar a página", async ({ as }) => {
		test.slow();
		const professional = await createProfessional("AoVivo");
		const patient = await createPatient("AoVivo");
		const page = await as(professional);
		await page.getByRole("button", bell).click();
		await expect(
			page.getByText("Nenhuma notificação por enquanto."),
		).toBeVisible();
		await book(patient, professional, localDateTime(2, 9));
		await expect(page.getByText(patient.name).first()).toBeVisible({
			timeout: 45_000,
		});
	});

	test("visitante não vê o sino", async ({ page }) => {
		await page.goto("/auth/login");
		await page.waitForLoadState("networkidle");
		await expect(page.getByRole("button", bell)).toHaveCount(0);
	});
});

test.describe("Preferências de notificação", () => {
	for (const label of [/mensagens pelo whatsapp/i, /mensagens por e-mail/i]) {
		test(`${label.source} muda e persiste após recarregar`, async ({ as }) => {
			const page = await as(await createPatient("Preferencia"));
			await open(page, "/settings");
			const toggle = page.getByRole("switch", { name: label });
			const before = await toggle.getAttribute("data-state");
			const saved = page.waitForResponse((r) =>
				r.url().includes("/notification-preferences"),
			);
			await toggle.click();
			expect((await saved).status()).toBe(200);
			await page.reload();
			await page.waitForLoadState("networkidle");
			await expect(toggle).toHaveAttribute(
				"data-state",
				before === "checked" ? "unchecked" : "checked",
			);
		});
	}
});
