import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ClinicsFiltersDayPicker } from "./ClinicsFiltersDayPicker";

describe("ClinicsFiltersDayPicker", () => {
	it("renders all 7 day buttons", () => {
		render(<ClinicsFiltersDayPicker selectedDays={[]} onToggle={vi.fn()} />);
		expect(screen.getByRole("button", { name: "Seg" })).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Dom" })).toBeInTheDocument();
		expect(screen.getAllByRole("button")).toHaveLength(7);
	});

	it("renders section label", () => {
		render(<ClinicsFiltersDayPicker selectedDays={[]} onToggle={vi.fn()} />);
		expect(screen.getByText("Horário de funcionamento")).toBeInTheDocument();
	});

	it("applies active styles to selected days", () => {
		render(
			<ClinicsFiltersDayPicker selectedDays={["MONDAY"]} onToggle={vi.fn()} />,
		);
		expect(screen.getByRole("button", { name: "Seg" })).toHaveClass(
			"bg-primary",
		);
	});

	it("calls onToggle with day key when button is clicked", async () => {
		const onToggle = vi.fn();
		render(<ClinicsFiltersDayPicker selectedDays={[]} onToggle={onToggle} />);
		await userEvent.click(screen.getByRole("button", { name: "Qua" }));
		expect(onToggle).toHaveBeenCalledWith("WEDNESDAY");
	});
});
