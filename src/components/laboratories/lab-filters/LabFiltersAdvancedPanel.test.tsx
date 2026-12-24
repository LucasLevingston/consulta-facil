import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	MapPin: () => null,
	Search: () => null,
}));

import type { UseLabFiltersReturn } from "@/app/laboratories/use-lab-filters";
import { LabFiltersAdvancedPanel } from "./LabFiltersAdvancedPanel";

const makeHook = (): UseLabFiltersReturn => ({
	filterState: { filterCity: "" },
	actions: { setFilterCity: vi.fn() },
});

describe("LabFiltersAdvancedPanel", () => {
	it("renders 'Cidade' label", () => {
		const hook = makeHook();
		render(<LabFiltersAdvancedPanel hook={hook} />);
		expect(screen.getByText("Cidade")).toBeInTheDocument();
	});

	it("renders input with placeholder 'Ex: João Pessoa, Campina Grande...'", () => {
		const hook = makeHook();
		render(<LabFiltersAdvancedPanel hook={hook} />);
		expect(
			screen.getByPlaceholderText("Ex: João Pessoa, Campina Grande..."),
		).toBeInTheDocument();
	});

	it("calls setFilterCity on input change", () => {
		const hook = makeHook();
		render(<LabFiltersAdvancedPanel hook={hook} />);
		const input = screen.getByPlaceholderText(
			"Ex: João Pessoa, Campina Grande...",
		) as HTMLInputElement;
		fireEvent.change(input, { target: { value: "João Pessoa" } });
		expect(hook.actions.setFilterCity).toHaveBeenCalledWith("João Pessoa");
	});

	it("renders current filterCity value in input", () => {
		const hook = makeHook();
		hook.filterState.filterCity = "Campina Grande";
		render(<LabFiltersAdvancedPanel hook={hook} />);
		const input = screen.getByPlaceholderText(
			"Ex: João Pessoa, Campina Grande...",
		) as HTMLInputElement;
		expect(input.value).toBe("Campina Grande");
	});
});
