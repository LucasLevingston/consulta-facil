import { describe, expect, it } from "vitest";
import type { ClinicResponse } from "@/lib/schemas/clinic/clinic-response.schema";
import { filterClinicsList } from "./filter-clinics-list";

function makeClinic(overrides: Partial<ClinicResponse> = {}): ClinicResponse {
	return {
		id: "1",
		name: "Clínica Test",
		status: "ACTIVE",
		ownerId: "o1",
		state: "SP",
		city: "São Paulo",
		members: [],
		...overrides,
	};
}

const noFilters = {
	search: "",
	filterState: "",
	filterCity: "",
	filterSpecialty: "",
	filterProfession: "",
};

describe("filterClinicsList", () => {
	it("returns all clinics when no filters applied", () => {
		const list = [makeClinic({ id: "1" }), makeClinic({ id: "2" })];
		expect(filterClinicsList(list, noFilters)).toHaveLength(2);
	});

	it("filters by search (case-insensitive)", () => {
		const list = [
			makeClinic({ name: "Clínica Vida" }),
			makeClinic({ name: "Centro Médico" }),
		];
		const result = filterClinicsList(list, { ...noFilters, search: "vida" });
		expect(result).toHaveLength(1);
		expect(result[0].name).toBe("Clínica Vida");
	});

	it("filters by state", () => {
		const list = [makeClinic({ state: "SP" }), makeClinic({ state: "RJ" })];
		const result = filterClinicsList(list, { ...noFilters, filterState: "SP" });
		expect(result).toHaveLength(1);
		expect(result[0].state).toBe("SP");
	});

	it("filters by city (partial, case-insensitive)", () => {
		const list = [
			makeClinic({ city: "São Paulo" }),
			makeClinic({ city: "Campinas" }),
		];
		const result = filterClinicsList(list, { ...noFilters, filterCity: "são" });
		expect(result).toHaveLength(1);
	});

	it("filters by specialty via members", () => {
		const list = [
			makeClinic({ members: [{ id: "m1", specialty: "CARDIOLOGY" } as never] }),
			makeClinic({
				members: [{ id: "m2", specialty: "DERMATOLOGY" } as never],
			}),
		];
		const result = filterClinicsList(list, {
			...noFilters,
			filterSpecialty: "CARDIOLOGY",
		});
		expect(result).toHaveLength(1);
	});

	it("filters by profession via members", () => {
		const list = [
			makeClinic({ members: [{ id: "m1", role: "DOCTOR" } as never] }),
			makeClinic({ members: [{ id: "m2", role: "DENTIST" } as never] }),
		];
		const result = filterClinicsList(list, {
			...noFilters,
			filterProfession: "DOCTOR",
		});
		expect(result).toHaveLength(1);
	});

	it("combines multiple filters", () => {
		const list = [
			makeClinic({ state: "SP", city: "São Paulo", name: "Alpha" }),
			makeClinic({ state: "SP", city: "Campinas", name: "Beta" }),
			makeClinic({ state: "RJ", city: "São Paulo", name: "Gamma" }),
		];
		const result = filterClinicsList(list, {
			...noFilters,
			filterState: "SP",
			filterCity: "campinas",
		});
		expect(result).toHaveLength(1);
		expect(result[0].name).toBe("Beta");
	});

	it("returns empty array when no match", () => {
		const list = [makeClinic({ name: "Clínica A" })];
		const result = filterClinicsList(list, { ...noFilters, search: "xyz" });
		expect(result).toHaveLength(0);
	});

	it("ignores trailing spaces in search", () => {
		const list = [makeClinic({ name: "Clínica A" })];
		const result = filterClinicsList(list, { ...noFilters, search: "   " });
		expect(result).toHaveLength(1);
	});
});
