import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ClinicsFiltersSelectsRow", () => ({
	ClinicsFiltersSelectsRow: () => <div>ClinicsFiltersSelectsRow</div>,
}));

import { ClinicsFiltersAdvancedPanel } from "./ClinicsFiltersAdvancedPanel";

function makeHook(overrides = {}) {
	return {
		filterState: {
			filterCity: "",
			selectedDays: [],
			filterSpecialty: "",
			filterProfession: "",
			...overrides,
		},
		options: { availableSpecialties: [], availableProfessions: [] },
		actions: {
			setFilterCity: vi.fn(),
			setSelectedDays: vi.fn(),
			setFilterSpecialty: vi.fn(),
			setFilterProfession: vi.fn(),
		},
	} as any;
}

describe("ClinicsFiltersAdvancedPanel", () => {
	it("renders Cidade label", () => {
		render(<ClinicsFiltersAdvancedPanel hook={makeHook()} />);
		expect(screen.getByText("Cidade")).toBeInTheDocument();
	});

	it("renders city input", () => {
		render(<ClinicsFiltersAdvancedPanel hook={makeHook()} />);
		expect(screen.getByRole("textbox")).toBeInTheDocument();
	});

	it("renders ClinicsFiltersSelectsRow", () => {
		render(<ClinicsFiltersAdvancedPanel hook={makeHook()} />);
		expect(screen.getByText("ClinicsFiltersSelectsRow")).toBeInTheDocument();
	});

	it("calls setFilterCity on input change", async () => {
		const hook = makeHook();
		render(<ClinicsFiltersAdvancedPanel hook={hook} />);
		await userEvent.type(screen.getByRole("textbox"), "RJ");
		expect(hook.actions.setFilterCity).toHaveBeenCalled();
	});
});
