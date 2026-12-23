import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SlotDatePicker } from "./SlotDatePicker";

describe("SlotDatePicker", () => {
	it("renders Escolha a data label", () => {
		render(<SlotDatePicker selectedDate={undefined} onSelect={vi.fn()} />);
		expect(screen.getByText("Escolha a data")).toBeInTheDocument();
	});

	it("renders calendar grid", () => {
		render(<SlotDatePicker selectedDate={undefined} onSelect={vi.fn()} />);
		expect(screen.getByRole("grid")).toBeInTheDocument();
	});
});
