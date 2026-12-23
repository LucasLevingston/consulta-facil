import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ClinicsFiltersActiveChips } from "./ClinicsFiltersActiveChips";

vi.mock("../FilterChip", () => ({
	FilterChip: ({ label, onRemove }: any) => (
		<div>
			<span>{label}</span>
			<button type="button" onClick={onRemove}>
				remove
			</button>
		</div>
	),
}));

function makeHook(overrides = {}) {
	return {
		filterState: {
			search: "",
			filterState: "",
			filterCity: "",
			filterSpecialty: "",
			filterProfession: "",
			selectedDays: [] as string[],
			...overrides,
		},
		actions: {
			setSearch: vi.fn(),
			setFilterState: vi.fn(),
			setFilterCity: vi.fn(),
			setFilterSpecialty: vi.fn(),
			setFilterProfession: vi.fn(),
			setSelectedDays: vi.fn(),
		},
	} as any;
}

describe("ClinicsFiltersActiveChips", () => {
	it("renders nothing when no filters active", () => {
		const { container } = render(
			<ClinicsFiltersActiveChips hook={makeHook()} />,
		);
		expect(container.querySelectorAll("button")).toHaveLength(0);
	});

	it("renders search chip when search is set", () => {
		render(
			<ClinicsFiltersActiveChips hook={makeHook({ search: "clínica" })} />,
		);
		expect(screen.getByText(/clínica/)).toBeInTheDocument();
	});

	it("renders filterCity chip", () => {
		render(
			<ClinicsFiltersActiveChips
				hook={makeHook({ filterCity: "São Paulo" })}
			/>,
		);
		expect(screen.getByText("São Paulo")).toBeInTheDocument();
	});

	it("calls setSearch when search chip removed", async () => {
		const hook = makeHook({ search: "busca" });
		render(<ClinicsFiltersActiveChips hook={hook} />);
		await userEvent.click(screen.getByRole("button"));
		expect(hook.actions.setSearch).toHaveBeenCalledWith("");
	});

	it("renders selected day chips", () => {
		render(
			<ClinicsFiltersActiveChips
				hook={makeHook({ selectedDays: ["MONDAY"] })}
			/>,
		);
		expect(screen.getByText("Seg")).toBeInTheDocument();
	});
});
