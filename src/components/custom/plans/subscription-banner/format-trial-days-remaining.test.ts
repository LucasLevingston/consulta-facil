import { describe, expect, it } from "vitest";
import { formatTrialDaysRemaining } from "./format-trial-days-remaining";

describe("formatTrialDaysRemaining", () => {
	it("says the trial ends today when no full day is left", () => {
		expect(formatTrialDaysRemaining(0)).toBe(
			"Seu período de teste termina hoje",
		);
	});
	it("uses the singular for one day", () => {
		expect(formatTrialDaysRemaining(1)).toBe(
			"Período de teste: 1 dia restante",
		);
	});
	it("uses the plural for more days", () => {
		expect(formatTrialDaysRemaining(12)).toBe(
			"Período de teste: 12 dias restantes",
		);
	});
});
