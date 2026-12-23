import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ScheduleDayRow } from "./ScheduleDayRow";

function makeRow(overrides = {}) {
	return {
		dayOfWeek: "MONDAY" as const,
		isActive: true,
		startTime: "08:00",
		endTime: "17:00",
		...overrides,
	};
}

describe("ScheduleDayRow", () => {
	it("renders day label", () => {
		render(<ScheduleDayRow row={makeRow()} onChange={vi.fn()} />);
		expect(screen.getByText("Segunda")).toBeInTheDocument();
	});

	it("shows Ativo badge when active", () => {
		render(
			<ScheduleDayRow row={makeRow({ isActive: true })} onChange={vi.fn()} />,
		);
		expect(screen.getByText("Ativo")).toBeInTheDocument();
	});

	it("shows Fechado badge when inactive", () => {
		render(
			<ScheduleDayRow row={makeRow({ isActive: false })} onChange={vi.fn()} />,
		);
		expect(screen.getByText("Fechado")).toBeInTheDocument();
	});

	it("time inputs are disabled when inactive", () => {
		render(
			<ScheduleDayRow row={makeRow({ isActive: false })} onChange={vi.fn()} />,
		);
		const timeInputs = document.querySelectorAll('input[type="time"]');
		for (const input of timeInputs) {
			expect(input).toBeDisabled();
		}
	});

	it("calls onChange when switch toggled", async () => {
		const onChange = vi.fn();
		render(<ScheduleDayRow row={makeRow()} onChange={onChange} />);
		await userEvent.click(screen.getByRole("switch"));
		expect(onChange).toHaveBeenCalledWith({ isActive: false });
	});
});
