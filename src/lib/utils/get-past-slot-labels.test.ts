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
});
