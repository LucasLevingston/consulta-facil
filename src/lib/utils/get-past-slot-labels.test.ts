import { describe, expect, it } from "vitest";
import { getPastSlotLabels } from "./get-past-slot-labels";

const slots = [
	{ label: "09:00", hours: 9, minutes: 0 },
	{ label: "15:00", hours: 15, minutes: 0 },
];
const now = new Date(2026, 11, 28, 12, 0);

describe("getPastSlotLabels", () => {
	it("marca os horários de hoje que já passaram", () => {
		expect(getPastSlotLabels(slots, new Date(2026, 11, 28), now)).toEqual([
			"09:00",
		]);
	});

	it("não marca nada em outro dia ou sem data", () => {
		expect(getPastSlotLabels(slots, new Date(2026, 11, 29), now)).toEqual([]);
		expect(getPastSlotLabels(slots, undefined, now)).toEqual([]);
	});

	it("usa o dia e a hora de America/Fortaleza, não do navegador", () => {
		// 13:00 UTC = 10:00 em Fortaleza (UTC-3): o slot das 09:00 já passou.
		expect(
			getPastSlotLabels(
				slots,
				new Date(2026, 11, 28),
				new Date("2026-12-28T13:00:00Z"),
			),
		).toEqual(["09:00"]);
	});

	it("considera o dia de Fortaleza quando o UTC já virou", () => {
		// 02:30 UTC de 29/12 = 23:30 de 28/12 em Fortaleza: todos os slots de 28/12 já passaram.
		expect(
			getPastSlotLabels(
				slots,
				new Date(2026, 11, 28),
				new Date("2026-12-29T02:30:00Z"),
			),
		).toEqual(["09:00", "15:00"]);
	});
});
