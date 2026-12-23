import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LabFiltersSearchRow } from "./LabFiltersSearchRow";

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: any) => <div>{children}</div>,
	SelectTrigger: ({ children }: any) => <div>{children}</div>,
	SelectValue: ({ placeholder }: any) => <span>{placeholder}</span>,
	SelectContent: ({ children }: any) => <div>{children}</div>,
	SelectItem: ({ children }: any) => <div>{children}</div>,
}));

function makeHook(overrides: any = {}) {
	return {
		filterState: {
			search: "",
			filterState: "",
			expanded: false,
			...overrides.filterState,
		},
		options: { availableStates: [] },
		derived: {
			advancedCount: 0,
			totalActive: 0,
			...overrides.derived,
		},
		actions: {
			setSearch: vi.fn(),
			setFilterState: vi.fn(),
			setExpanded: vi.fn(),
			clearFilters: vi.fn(),
		},
	} as any;
}

describe("LabFiltersSearchRow", () => {
	it("renders search input", () => {
		render(<LabFiltersSearchRow hook={makeHook()} />);
		expect(
			screen.getByPlaceholderText("Buscar por laboratório ou exame..."),
		).toBeInTheDocument();
	});

	it("renders Mais filtros button", () => {
		render(<LabFiltersSearchRow hook={makeHook()} />);
		expect(screen.getByText("Mais filtros")).toBeInTheDocument();
	});

	it("hides Limpar button when totalActive is 0", () => {
		render(<LabFiltersSearchRow hook={makeHook()} />);
		expect(screen.queryByText(/Limpar/)).not.toBeInTheDocument();
	});

	it("shows Limpar button when totalActive > 0", () => {
		render(
			<LabFiltersSearchRow
				hook={makeHook({ derived: { totalActive: 2, advancedCount: 0 } })}
			/>,
		);
		expect(screen.getByText(/Limpar/)).toBeInTheDocument();
	});

	it("calls setSearch when input changes", async () => {
		const hook = makeHook();
		render(<LabFiltersSearchRow hook={hook} />);
		await userEvent.type(
			screen.getByPlaceholderText("Buscar por laboratório ou exame..."),
			"exame",
		);
		expect(hook.actions.setSearch).toHaveBeenCalled();
	});
});
