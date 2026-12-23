import { describe, expect, it } from "vitest";
import { computeClinicsFilterDerived } from "./compute-clinics-filter-derived";

const baseFilters = {
	filterCity: "",
	filterSpecialty: "",
	filterProfession: "",
	hasSelectedDays: false,
	search: "",
	filterState: "",
	isNearbyMode: false,
};

describe("computeClinicsFilterDerived", () => {
	it("returns zero active counts when no filters", () => {
		const r = computeClinicsFilterDerived(baseFilters);
		expect(r.totalActive).toBe(0);
		expect(r.advancedCount).toBe(0);
	});

	it("counts search and state as basic filters", () => {
		const r = computeClinicsFilterDerived({
			...baseFilters,
			search: "abc",
			filterState: "SP",
		});
		expect(r.totalActive).toBe(2);
		expect(r.advancedCount).toBe(0);
	});

	it("counts city, specialty, profession, selectedDays as advanced", () => {
		const r = computeClinicsFilterDerived({
			...baseFilters,
			filterCity: "SP",
			filterSpecialty: "CARDIO",
			filterProfession: "DOCTOR",
			hasSelectedDays: true,
		});
		expect(r.advancedCount).toBe(4);
		expect(r.totalActive).toBe(4);
	});

	it("combines basic and advanced counts", () => {
		const r = computeClinicsFilterDerived({
			...baseFilters,
			search: "abc",
			filterCity: "SP",
		});
		expect(r.totalActive).toBe(2);
		expect(r.advancedCount).toBe(1);
	});

	it("passes isNearbyMode through", () => {
		const r = computeClinicsFilterDerived({
			...baseFilters,
			isNearbyMode: true,
		});
		expect(r.isNearbyMode).toBe(true);
	});
});
