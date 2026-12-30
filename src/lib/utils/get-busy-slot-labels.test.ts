import { describe, expect, it } from "vitest";
import { getBusySlotLabels } from "./get-busy-slot-labels";

const slots = [
	{ label: "08:00", hours: 8, minutes: 0 },
	{ label: "08:30", hours: 8, minutes: 30 },
	{ label: "09:00", hours: 9, minutes: 0 },
	{ label: "09:30", hours: 9, minutes: 30 },
];

describe("getBusySlotLabels", () => {
	it("retorna vazio quando não há ocupações", () => {
		expect(getBusySlotLabels(slots, [], 30).size).toBe(0);
	});

	it("marca só o slot exato quando a ocupação tem a mesma duração", () => {
		const busy = [{ scheduledAt: "2026-12-29T09:00:00", durationMinutes: 30 }];
		expect([...getBusySlotLabels(slots, busy, 30)]).toEqual(["09:00"]);
	});

	it("marca os slots sobrepostos quando a ocupação começa no meio de um slot", () => {
		const busy = [{ scheduledAt: "2026-12-29T08:45:00", durationMinutes: 30 }];
		expect([...getBusySlotLabels(slots, busy, 30)].sort()).toEqual([
			"08:30",
			"09:00",
		]);
	});

	it("considera a duração do slot, não só o horário de início", () => {
		const busy = [{ scheduledAt: "2026-12-29T08:00:00", durationMinutes: 60 }];
		// 08:00 + 60min termina às 09:00: o slot das 09:00 não se sobrepõe.
		expect([...getBusySlotLabels(slots, busy, 60)].sort()).toEqual([
			"08:00",
			"08:30",
		]);
	});

	it("considera o intervalo do novo agendamento após a consulta", () => {
		// Com 30min de intervalo, o agendamento das 08:30 ocupa até 09:30 e invade a consulta das 09:00.
		const busy = [{ scheduledAt: "2026-12-29T09:00:00", durationMinutes: 30 }];
		expect([...getBusySlotLabels(slots, busy, 30, 30)].sort()).toEqual([
			"08:30",
			"09:00",
		]);
		expect([...getBusySlotLabels(slots, busy, 30, 0)]).toEqual(["09:00"]);
	});
});
