import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LabCardHours } from "./LabCardHours";

function makeHours() {
	return [
		{
			dayOfWeek: "MONDAY",
			isOpen: true,
			openTime: "08:00:00",
			closeTime: "17:00:00",
		},
		{ dayOfWeek: "SUNDAY", isOpen: false, openTime: "", closeTime: "" },
	] as any;
}

describe("LabCardHours", () => {
	it("renders open days count", () => {
		render(
			<LabCardHours
				sortedHours={makeHours()}
				openDays={5}
				showHours={false}
				onToggle={vi.fn()}
			/>,
		);
		expect(screen.getByText(/Aberto 5x por semana/)).toBeInTheDocument();
	});

	it("renders Ver horários when openDays is 0", () => {
		render(
			<LabCardHours
				sortedHours={makeHours()}
				openDays={0}
				showHours={false}
				onToggle={vi.fn()}
			/>,
		);
		expect(screen.getByText("Ver horários")).toBeInTheDocument();
	});

	it("hides hour rows when showHours is false", () => {
		render(
			<LabCardHours
				sortedHours={makeHours()}
				openDays={1}
				showHours={false}
				onToggle={vi.fn()}
			/>,
		);
		expect(screen.queryByText("Seg")).not.toBeInTheDocument();
	});

	it("shows hour rows when showHours is true", () => {
		render(
			<LabCardHours
				sortedHours={makeHours()}
				openDays={1}
				showHours={true}
				onToggle={vi.fn()}
			/>,
		);
		expect(screen.getByText("Seg")).toBeInTheDocument();
		expect(screen.getByText("08:00 – 17:00")).toBeInTheDocument();
	});

	it("calls onToggle when button clicked", async () => {
		const onToggle = vi.fn();
		render(
			<LabCardHours
				sortedHours={makeHours()}
				openDays={1}
				showHours={false}
				onToggle={onToggle}
			/>,
		);
		await userEvent.click(screen.getByRole("button"));
		expect(onToggle).toHaveBeenCalledOnce();
	});
});
