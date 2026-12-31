import type { Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, tokenFor } from "../../helpers/api";
import {
	createClinic,
	createPatient,
	createProfessional,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

type WorkingHours = {
	dayOfWeek: string;
	openTime: string;
	closeTime: string;
	isOpen: boolean;
};

type Receptionist = { id: string; name?: string | null };

function dayCard(page: Page, label: string) {
	return page
		.locator('[data-slot="card"]')
		.filter({ has: page.getByText(label, { exact: true }) });
}

test.describe("Dono da clínica: horários e recepcionistas", () => {
	test("dono altera o horário de segunda e fecha sábado; a API e a recarga da tela mostram o novo funcionamento", async ({
		as,
	}) => {
		const owner = await createProfessional("Dona Horarios");
		const clinic = await createClinic(owner);
		// Clínica nova sem horários salvos deixa o sábado fechado; abre pela API
		// para que o teste feche o sábado pela tela.
		await apiJson(
			"PUT",
			`/clinics/${clinic.id}/working-hours`,
			(
				[
					"MONDAY",
					"TUESDAY",
					"WEDNESDAY",
					"THURSDAY",
					"FRIDAY",
					"SATURDAY",
					"SUNDAY",
				] as const
			).map((dayOfWeek) => ({
				dayOfWeek,
				openTime: "08:00",
				closeTime: "18:00",
				isOpen: true,
			})),
			await tokenFor(owner),
		);
		const page = await as(owner);
		await open(page, "/settings/my-clinic");

		const monday = dayCard(page, "Segunda");
		const saturday = dayCard(page, "Sábado");
		await expect(monday.locator('input[type="time"]').first()).toBeVisible();
		// Espera o formulário carregar os horários salvos antes de interagir.
		await expect(saturday.getByRole("switch")).toBeChecked();

		await monday.locator('input[type="time"]').nth(0).fill("09:30");
		await monday.locator('input[type="time"]').nth(1).fill("17:45");
		await saturday.getByRole("switch").click();
		await expect(saturday.locator('input[type="time"]').first()).toBeDisabled();

		const saved = page.waitForResponse(
			(r) =>
				r.url().includes("/working-hours") && r.request().method() === "PUT",
		);
		await page.getByRole("button", { name: "Salvar horários" }).click();
		expect((await saved).status()).toBe(200);

		await expect
			.poll(async () => {
				const hours = await apiJson<WorkingHours[]>(
					"GET",
					`/clinics/${clinic.id}/working-hours`,
					undefined,
					await tokenFor(owner),
				);
				const mon = hours.find((h) => h.dayOfWeek === "MONDAY");
				const sat = hours.find((h) => h.dayOfWeek === "SATURDAY");
				return {
					monday: `${mon?.openTime}-${mon?.closeTime}`,
					saturdayOpen: sat?.isOpen,
				};
			})
			.toEqual({ monday: "09:30-17:45", saturdayOpen: false });

		await open(page, "/settings/my-clinic");
		await expect(
			dayCard(page, "Segunda").locator('input[type="time"]').nth(0),
		).toHaveValue("09:30");
		await expect(
			dayCard(page, "Sábado").locator('input[type="time"]').first(),
		).toBeDisabled();
	});

	test("dono convida recepcionista, o convidado aceita e o dono remove o acesso", async ({
		as,
	}) => {
		const owner = await createProfessional("Dona Equipe");
		const clinic = await createClinic(owner);
		const invitee = await createPatient("Recepcao Removivel");

		const boss = await as(owner);
		await open(boss, "/settings/my-clinic");
		await boss.getByRole("button", { name: "Adicionar" }).click();
		await boss.getByLabel("E-mail do usuário").fill(invitee.email);
		await boss.getByRole("button", { name: "Adicionar", exact: true }).click();
		await expect(boss.getByText(/convite enviado/i)).toBeVisible();

		const guest = await as(invitee);
		await guest.getByRole("button", { name: "Notificações" }).click();
		await guest.getByRole("button", { name: "Aceitar" }).click();
		await expect(guest.getByText(/você agora é recepcionista/i)).toBeVisible();

		await open(boss, "/settings/my-clinic");
		const remove = boss.getByRole("button", {
			name: `Remover recepcionista ${invitee.name}`,
		});
		await expect(remove).toBeVisible();
		await remove.click();
		await expect(boss.getByText("Recepcionista removido.")).toBeVisible();
		await expect(
			boss.getByText("Nenhum recepcionista cadastrado."),
		).toBeVisible();

		await expect
			.poll(async () => {
				const list = await apiJson<Receptionist[]>(
					"GET",
					`/clinics/${clinic.id}/receptionists`,
					undefined,
					await tokenFor(owner),
				);
				return list.map((r) => r.name);
			})
			.not.toContain(invitee.name);
	});
});
