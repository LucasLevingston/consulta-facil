import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProcedureModalitySelect } from "./ProcedureModalitySelect";

describe("ProcedureModalitySelect", () => {
	it("renders a combobox", () => {
		render(<ProcedureModalitySelect onChange={vi.fn()} />);
		expect(screen.getByRole("combobox")).toBeInTheDocument();
	});

	it("shows placeholder text when no value provided", () => {
		render(<ProcedureModalitySelect onChange={vi.fn()} />);
		expect(screen.getByText("Selecione (opcional)")).toBeInTheDocument();
	});
});
