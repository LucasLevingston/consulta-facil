import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./LabFiltersSearchRow", () => ({
	LabFiltersSearchRow: () => <div>LabFiltersSearchRow</div>,
}));
vi.mock("./LabFiltersLocationControl", () => ({
	LabFiltersLocationControl: () => <div>LabFiltersLocationControl</div>,
}));
vi.mock("./LabFiltersAdvancedPanel", () => ({
	LabFiltersAdvancedPanel: () => <div>LabFiltersAdvancedPanel</div>,
}));
vi.mock("./LabFiltersActiveBadges", () => ({
	LabFiltersActiveBadges: () => <div>LabFiltersActiveBadges</div>,
}));

import { LabFilters } from "./LabFilters";

function makeHook(overrides = {}) {
	return {
		filterState: { expanded: false, ...overrides },
		derived: { totalActive: 0 },
	} as any;
}

describe("LabFilters", () => {
	it("renders search row and location control", () => {
		render(<LabFilters hook={makeHook()} />);
		expect(screen.getByText("LabFiltersSearchRow")).toBeInTheDocument();
		expect(screen.getByText("LabFiltersLocationControl")).toBeInTheDocument();
	});

	it("hides advanced panel when not expanded", () => {
		render(<LabFilters hook={makeHook({ expanded: false })} />);
		expect(
			screen.queryByText("LabFiltersAdvancedPanel"),
		).not.toBeInTheDocument();
	});

	it("shows advanced panel when expanded", () => {
		render(<LabFilters hook={makeHook({ expanded: true })} />);
		expect(screen.getByText("LabFiltersAdvancedPanel")).toBeInTheDocument();
	});

	it("hides active badges when totalActive is 0", () => {
		render(<LabFilters hook={makeHook()} />);
		expect(
			screen.queryByText("LabFiltersActiveBadges"),
		).not.toBeInTheDocument();
	});

	it("shows active badges when totalActive > 0", () => {
		const hook = {
			filterState: { expanded: false },
			derived: { totalActive: 2 },
		} as any;
		render(<LabFilters hook={hook} />);
		expect(screen.getByText("LabFiltersActiveBadges")).toBeInTheDocument();
	});
});
