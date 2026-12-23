import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select-wrapper">{children}</div>
	),
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectItem: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => <div data-value={value}>{children}</div>,
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<button type="button">{children}</button>
	),
	SelectValue: ({ placeholder }: { placeholder?: string }) => (
		<span>{placeholder}</span>
	),
}));

vi.mock("./ClinicsLocationViewControls", () => ({
	ClinicsLocationViewControls: () => <div data-testid="location-controls" />,
}));

import type { UseClinicsFiltersReturn } from "@/app/clinics/use-clinics-filters";
import { ClinicsFiltersTopRow } from "./ClinicsFiltersTopRow";

function makeHook(
	overrides: Partial<UseClinicsFiltersReturn> = {},
): UseClinicsFiltersReturn {
	return {
		filterState: { search: "", filterState: "", expanded: false },
		options: { availableStates: ["SP", "RJ"] },
		derived: { advancedCount: 0, totalActive: 0 },
		actions: {
			setSearch: vi.fn(),
			setFilterState: vi.fn(),
			setExpanded: vi.fn(),
			clearFilters: vi.fn(),
		},
		...overrides,
	};
}

describe("ClinicsFiltersTopRow", () => {
	it("renders search input with placeholder 'Buscar clínica...'", () => {
		const hook = makeHook();
		render(<ClinicsFiltersTopRow hook={hook} />);

		const input = screen.getByPlaceholderText("Buscar clínica...");
		expect(input).toBeInTheDocument();
	});

	it("renders 'Mais filtros' button", () => {
		const hook = makeHook();
		render(<ClinicsFiltersTopRow hook={hook} />);

		expect(screen.getByText("Mais filtros")).toBeInTheDocument();
	});

	it("shows advancedCount badge when advancedCount > 0", () => {
		const hook = makeHook({
			derived: { advancedCount: 3, totalActive: 0 },
		});
		render(<ClinicsFiltersTopRow hook={hook} />);

		expect(screen.getByText("3")).toBeInTheDocument();
	});

	it("shows 'Limpar' button when totalActive > 0", () => {
		const hook = makeHook({
			derived: { advancedCount: 0, totalActive: 2 },
		});
		render(<ClinicsFiltersTopRow hook={hook} />);

		expect(screen.getByText(/Limpar \(2\)/)).toBeInTheDocument();
	});

	it("renders ClinicsLocationViewControls", () => {
		const hook = makeHook();
		render(<ClinicsFiltersTopRow hook={hook} />);

		expect(screen.getByTestId("location-controls")).toBeInTheDocument();
	});
});
