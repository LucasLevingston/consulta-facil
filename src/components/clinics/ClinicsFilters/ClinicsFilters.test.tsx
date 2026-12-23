import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ClinicsFiltersTopRow", () => ({
	ClinicsFiltersTopRow: () => <div>ClinicsFiltersTopRow</div>,
}));
vi.mock("./ClinicsFiltersAdvancedPanel", () => ({
	ClinicsFiltersAdvancedPanel: () => <div>ClinicsFiltersAdvancedPanel</div>,
}));
vi.mock("./ClinicsFiltersActiveChips", () => ({
	ClinicsFiltersActiveChips: () => <div>ClinicsFiltersActiveChips</div>,
}));

import { ClinicsFilters } from "./ClinicsFilters";

function makeHook(
	overrides: { expanded?: boolean; totalActive?: number } = {},
) {
	return {
		filterState: { expanded: overrides.expanded ?? false },
		derived: { totalActive: overrides.totalActive ?? 0 },
	} as any;
}

describe("ClinicsFilters", () => {
	it("renders top row", () => {
		render(<ClinicsFilters hook={makeHook()} />);
		expect(screen.getByText("ClinicsFiltersTopRow")).toBeInTheDocument();
	});

	it("hides advanced panel when not expanded", () => {
		render(<ClinicsFilters hook={makeHook({ expanded: false })} />);
		expect(
			screen.queryByText("ClinicsFiltersAdvancedPanel"),
		).not.toBeInTheDocument();
	});

	it("shows advanced panel when expanded", () => {
		render(<ClinicsFilters hook={makeHook({ expanded: true })} />);
		expect(screen.getByText("ClinicsFiltersAdvancedPanel")).toBeInTheDocument();
	});

	it("hides active chips when totalActive is 0", () => {
		render(<ClinicsFilters hook={makeHook()} />);
		expect(
			screen.queryByText("ClinicsFiltersActiveChips"),
		).not.toBeInTheDocument();
	});

	it("shows active chips when totalActive > 0", () => {
		render(<ClinicsFilters hook={makeHook({ totalActive: 3 })} />);
		expect(screen.getByText("ClinicsFiltersActiveChips")).toBeInTheDocument();
	});
});
