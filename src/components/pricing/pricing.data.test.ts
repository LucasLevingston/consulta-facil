import { describe, expect, it } from "vitest";
import { clinicPlan, plans, professionalPlans } from "./pricing.data";

describe("pricing.data", () => {
	it("has 5 total plans", () => {
		expect(plans).toHaveLength(5);
	});

	it("has 4 professional plans", () => {
		expect(professionalPlans).toHaveLength(4);
	});

	it("has 1 clinic plan", () => {
		expect(clinicPlan).toBeDefined();
	});

	it("PRO plan is marked popular", () => {
		const pro = plans.find((p) => p.tier === "PRO");
		expect(pro?.isPopular).toBe(true);
	});

	it("annual prices are 20% off monthly", () => {
		for (const p of professionalPlans.filter((pl) => pl.monthlyPrice > 0)) {
			expect(p.annualPrice).toBeCloseTo(p.monthlyPrice * 0.8, 1);
		}
	});

	it("clinic plan has isClinic flag", () => {
		expect(clinicPlan?.isClinic).toBe(true);
	});

	it("FREE plan has zero price", () => {
		const free = plans.find((p) => p.tier === "FREE");
		expect(free?.monthlyPrice).toBe(0);
		expect(free?.annualPrice).toBe(0);
	});
});
