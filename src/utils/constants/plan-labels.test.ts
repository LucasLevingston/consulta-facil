import { describe, expect, it } from "vitest";
import { PLAN_LABELS, TRIAL_PLAN_LABEL } from "./plan-labels";

describe("PLAN_LABELS", () => {
	it("uses the live slugs", () => {
		expect(Object.keys(PLAN_LABELS).sort()).toEqual([
			"clinic",
			"free",
			"pro",
			"starter",
		]);
	});
	it("free is 'Gratuito'", () => {
		expect(PLAN_LABELS.free).toBe("Gratuito");
	});
	it("starter is 'Starter'", () => {
		expect(PLAN_LABELS.starter).toBe("Starter");
	});
	it("pro is 'Pro'", () => {
		expect(PLAN_LABELS.pro).toBe("Pro");
	});
	it("clinic is 'Clínica'", () => {
		expect(PLAN_LABELS.clinic).toBe("Clínica");
	});
	it("the trial label names the Pro access it gives", () => {
		expect(TRIAL_PLAN_LABEL).toBe("Pro (teste gratuito)");
	});
});
