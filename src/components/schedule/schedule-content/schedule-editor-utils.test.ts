import { describe, expect, it } from "vitest";
import { DEFAULT_BREAK } from "@/utils/constants/default-break";
import { DEFAULT_DURATION } from "@/utils/constants/default-duration";
import { buildDefaultRow } from "./ScheduleEditor.utils";
import { validateScheduleRows } from "./validate-schedule-rows";

describe("buildDefaultRow", () => {
	it("retorna os valores salvos quando existe um horário salvo para o dia", () => {
		const saved = {
			dayOfWeek: "MONDAY" as const,
			startTime: "09:00",
			endTime: "17:00",
			consultationDurationMinutes: 45,
			breakBetweenConsultationsMinutes: 10,
			isActive: true,
		};
		const row = buildDefaultRow("MONDAY", saved);
		expect(row).toEqual(saved);
	});

	it("retorna valores padrão de dia útil quando não há horário salvo", () => {
		const row = buildDefaultRow("TUESDAY");
		expect(row).toEqual({
			dayOfWeek: "TUESDAY",
			startTime: "08:00",
			endTime: "18:00",
			consultationDurationMinutes: DEFAULT_DURATION,
			breakBetweenConsultationsMinutes: DEFAULT_BREAK,
			isActive: true,
		});
	});

	it("marca sábado como inativo por padrão quando não há horário salvo", () => {
		const row = buildDefaultRow("SATURDAY");
		expect(row.isActive).toBe(false);
	});

	it("marca domingo como inativo por padrão quando não há horário salvo", () => {
		const row = buildDefaultRow("SUNDAY");
		expect(row.isActive).toBe(false);
	});

	it("usa isActive do horário salvo mesmo em fim de semana", () => {
		const saved = {
			dayOfWeek: "SUNDAY" as const,
			startTime: "10:00",
			endTime: "12:00",
			consultationDurationMinutes: 30,
			breakBetweenConsultationsMinutes: 5,
			isActive: true,
		};
		const row = buildDefaultRow("SUNDAY", saved);
		expect(row.isActive).toBe(true);
	});
});

describe("validateScheduleRows", () => {
	const baseRow = {
		startTime: "08:00",
		endTime: "18:00",
		consultationDurationMinutes: 30,
		breakBetweenConsultationsMinutes: 0,
	};

	it("retorna null quando pelo menos um dia está ativo e os horários são válidos", () => {
		const rows = [
			{ dayOfWeek: "MONDAY" as const, ...baseRow, isActive: true },
			{ dayOfWeek: "TUESDAY" as const, ...baseRow, isActive: false },
		];
		expect(validateScheduleRows(rows)).toBeNull();
	});

	it("retorna no-active-day quando nenhum dia está ativo", () => {
		const rows = [
			{ dayOfWeek: "MONDAY" as const, ...baseRow, isActive: false },
			{ dayOfWeek: "TUESDAY" as const, ...baseRow, isActive: false },
		];
		expect(validateScheduleRows(rows)).toEqual({ type: "no-active-day" });
	});

	it("retorna invalid-time-range quando endTime é igual a startTime em dia ativo", () => {
		const rows = [
			{
				dayOfWeek: "WEDNESDAY" as const,
				...baseRow,
				startTime: "09:00",
				endTime: "09:00",
				isActive: true,
			},
		];
		const result = validateScheduleRows(rows);
		expect(result).toEqual({ type: "invalid-time-range", day: "WEDNESDAY" });
	});

	it("retorna invalid-time-range quando endTime é antes de startTime em dia ativo", () => {
		const rows = [
			{
				dayOfWeek: "FRIDAY" as const,
				...baseRow,
				startTime: "17:00",
				endTime: "08:00",
				isActive: true,
			},
		];
		const result = validateScheduleRows(rows);
		expect(result).toEqual({ type: "invalid-time-range", day: "FRIDAY" });
	});

	it("ignora horários inválidos em dias inativos", () => {
		const rows = [
			{
				dayOfWeek: "SATURDAY" as const,
				...baseRow,
				startTime: "17:00",
				endTime: "08:00",
				isActive: false,
			},
			{ dayOfWeek: "MONDAY" as const, ...baseRow, isActive: true },
		];
		expect(validateScheduleRows(rows)).toBeNull();
	});
});
