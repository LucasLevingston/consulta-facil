import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, tokenFor } from "../../helpers/api";
import {
	createProfessional,
	type TestProfessional,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface ScheduleItem {
	dayOfWeek: string;
	startTime: string;
	endTime: string;
	consultationDurationMinutes: number;
	breakBetweenConsultationsMinutes: number;
	isActive: boolean;
}

let professional: TestProfessional;

test.beforeAll(async () => {
	professional = await createProfessional("Agenda");
});

/** The card of one weekday in the editor, found by its Portuguese label. */
function dayCard(page: Page, label: string): Locator {
	return page.locator('[data-slot="card"]').filter({ hasText: label }).first();
}

async function mySchedule(): Promise<ScheduleItem[]> {
	return apiJson<ScheduleItem[]>(
		"GET",
		"/professionals/me/schedule",
		undefined,
		await tokenFor(professional),
	);
}

function dayOf(items: ScheduleItem[], dayOfWeek: string): ScheduleItem {
	const found = items.find((item) => item.dayOfWeek === dayOfWeek);
	if (!found) throw new Error(`sem linha de agenda para ${dayOfWeek}`);
	return found;
}

test.describe("Agenda semanal do profissional", () => {
	test("muda o horário de segunda, fecha quarta e grava na API", async ({
		as,
	}) => {
		const page = await as(professional);
		await open(page, "/settings/schedule");

		const monday = dayCard(page, "Segunda");
		await monday.locator('input[type="time"]').nth(0).fill("09:00");
		await monday.locator('input[type="time"]').nth(1).fill("12:00");
		await dayCard(page, "Quarta").getByRole("switch").click();

		const saved = page.waitForResponse(
			(r) =>
				r.request().method() === "PUT" &&
				r.url().endsWith("/professionals/me/schedule"),
		);
		await page.getByRole("button", { name: "Salvar horários" }).click();
		expect((await saved).status()).toBe(200);
		await expect(page.getByText("Horários salvos com sucesso!")).toBeVisible();

		const items = await mySchedule();
		const mon = dayOf(items, "MONDAY");
		expect(mon.isActive).toBe(true);
		expect(mon.startTime.slice(0, 5)).toBe("09:00");
		expect(mon.endTime.slice(0, 5)).toBe("12:00");
		expect(dayOf(items, "WEDNESDAY").isActive).toBe(false);
		expect(dayOf(items, "TUESDAY").startTime.slice(0, 5)).toBe("08:00");
	});

	test("horário de término anterior ao início não é enviado à API", async ({
		as,
	}) => {
		const page = await as(professional);
		await open(page, "/settings/schedule");

		const sent: string[] = [];
		page.on("request", (request) => {
			if (request.method() === "PUT" && request.url().includes("/me/schedule"))
				sent.push(request.url());
		});

		const tuesday = dayCard(page, "Terça");
		await tuesday.locator('input[type="time"]').nth(0).fill("15:00");
		await tuesday.locator('input[type="time"]').nth(1).fill("10:00");
		await page.getByRole("button", { name: "Salvar horários" }).click();

		await expect(page.getByText(/Horário inválido/)).toBeVisible();
		expect(sent).toEqual([]);
		expect(dayOf(await mySchedule(), "TUESDAY").endTime.slice(0, 5)).toBe(
			"18:00",
		);
	});

	test("sem nenhum dia ativo a API não é chamada", async ({ as }) => {
		const page = await as(professional);
		// Espera a resposta da agenda salva: o padrão de segunda a sexta já deixa "Segunda" marcada,
		// então só o GET garante que os cliques não serão sobrescritos pelo carregamento.
		const loaded = page.waitForResponse(
			(r) =>
				r.request().method() === "GET" &&
				r.url().includes("/professionals/me/schedule"),
		);
		await open(page, "/settings/schedule");
		await loaded;

		const sent: string[] = [];
		page.on("request", (request) => {
			if (request.method() === "PUT" && request.url().includes("/me/schedule"))
				sent.push(request.url());
		});
		await expect(dayCard(page, "Segunda").getByRole("switch")).toBeChecked();

		const days = [
			"Segunda",
			"Terça",
			"Quarta",
			"Quinta",
			"Sexta",
			"Sábado",
			"Domingo",
		];
		for (const label of days) {
			await dayCard(page, label).getByRole("switch").click();
		}
		await page.getByRole("button", { name: "Salvar horários" }).click();

		await expect(
			page.getByText("Ative ao menos um dia de atendimento."),
		).toBeVisible();
		expect(sent).toEqual([]);
	});
});
