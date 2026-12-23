import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LabFiltersActiveBadges } from "./LabFiltersActiveBadges";

function makeHook(overrides = {}) {
	return {
		filterState: {
			search: "",
			filterState: "",
			filterCity: "",
			...overrides,
		},
		actions: {
			setSearch: vi.fn(),
			setFilterState: vi.fn(),
			setFilterCity: vi.fn(),
		},
	} as any;
}

describe("LabFiltersActiveBadges", () => {
	it("renders nothing when no filters active", () => {
		const { container } = render(<LabFiltersActiveBadges hook={makeHook()} />);
		expect(container.querySelectorAll("button")).toHaveLength(0);
	});

	it("renders search badge when search is set", () => {
		render(<LabFiltersActiveBadges hook={makeHook({ search: "exame" })} />);
		expect(screen.getByText(/exame/)).toBeInTheDocument();
	});

	it("renders filterCity badge", () => {
		render(
			<LabFiltersActiveBadges hook={makeHook({ filterCity: "Campinas" })} />,
		);
		expect(screen.getByText("Campinas")).toBeInTheDocument();
	});

	it("calls setSearch when search badge removed", async () => {
		const hook = makeHook({ search: "busca" });
		render(<LabFiltersActiveBadges hook={hook} />);
		await userEvent.click(
			screen.getByRole("button", { name: "Remover busca" }),
		);
		expect(hook.actions.setSearch).toHaveBeenCalledWith("");
	});

	it("calls setFilterCity when city badge removed", async () => {
		const hook = makeHook({ filterCity: "SP" });
		render(<LabFiltersActiveBadges hook={hook} />);
		await userEvent.click(
			screen.getByRole("button", { name: "Remover filtro de cidade" }),
		);
		expect(hook.actions.setFilterCity).toHaveBeenCalledWith("");
	});
});
