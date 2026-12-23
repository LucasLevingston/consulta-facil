import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LabFiltersAdvancedPanel } from "./LabFiltersAdvancedPanel";

function makeHook(filterCity = "") {
	return {
		filterState: { filterCity },
		actions: { setFilterCity: vi.fn() },
	} as any;
}

describe("LabFiltersAdvancedPanel", () => {
	it("renders Cidade label", () => {
		render(<LabFiltersAdvancedPanel hook={makeHook()} />);
		expect(screen.getByText("Cidade")).toBeInTheDocument();
	});

	it("renders city input with placeholder", () => {
		render(<LabFiltersAdvancedPanel hook={makeHook()} />);
		expect(screen.getByPlaceholderText(/João Pessoa/i)).toBeInTheDocument();
	});

	it("displays current filterCity value", () => {
		render(<LabFiltersAdvancedPanel hook={makeHook("Recife")} />);
		expect(screen.getByDisplayValue("Recife")).toBeInTheDocument();
	});

	it("calls setFilterCity on input change", async () => {
		const hook = makeHook();
		render(<LabFiltersAdvancedPanel hook={hook} />);
		await userEvent.type(screen.getByPlaceholderText(/João Pessoa/i), "SP");
		expect(hook.actions.setFilterCity).toHaveBeenCalled();
	});
});
