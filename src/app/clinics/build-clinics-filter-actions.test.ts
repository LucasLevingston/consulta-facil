import { describe, expect, it, vi } from "vitest";
import { buildClinicsFilterActions } from "./build-clinics-filter-actions";

function makeParams() {
	return {
		setSearch: vi.fn(),
		setFilterState: vi.fn(),
		setFilterCity: vi.fn(),
		setFilterSpecialty: vi.fn(),
		setFilterProfession: vi.fn(),
		setSelectedDays: vi.fn(),
		setExpanded: vi.fn(),
		setViewMode: vi.fn(),
		setRadiusKm: vi.fn(),
		requestLocation: vi.fn(),
		clearLocation: vi.fn(),
	};
}

describe("buildClinicsFilterActions", () => {
	it("clearFilters resets all text filters to empty string", () => {
		const params = makeParams();
		const actions = buildClinicsFilterActions(params);
		actions.clearFilters();
		expect(params.setSearch).toHaveBeenCalledWith("");
		expect(params.setFilterState).toHaveBeenCalledWith("");
		expect(params.setFilterCity).toHaveBeenCalledWith("");
		expect(params.setFilterSpecialty).toHaveBeenCalledWith("");
		expect(params.setFilterProfession).toHaveBeenCalledWith("");
	});

	it("clearFilters resets selectedDays to empty array", () => {
		const params = makeParams();
		const actions = buildClinicsFilterActions(params);
		actions.clearFilters();
		expect(params.setSelectedDays).toHaveBeenCalledWith([]);
	});

	it("requestLocation calls requestLocation and sets viewMode to map on done", () => {
		const params = makeParams();
		params.requestLocation.mockImplementation((onDone: () => void) => onDone());
		const actions = buildClinicsFilterActions(params);
		actions.requestLocation();
		expect(params.requestLocation).toHaveBeenCalled();
		expect(params.setViewMode).toHaveBeenCalledWith("map");
	});

	it("passes through setter functions directly", () => {
		const params = makeParams();
		const actions = buildClinicsFilterActions(params);
		expect(actions.setSearch).toBe(params.setSearch);
		expect(actions.setFilterState).toBe(params.setFilterState);
		expect(actions.clearLocation).toBe(params.clearLocation);
		expect(actions.setRadiusKm).toBe(params.setRadiusKm);
	});
});
