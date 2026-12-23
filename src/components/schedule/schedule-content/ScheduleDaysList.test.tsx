import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ScheduleDaysList } from "./ScheduleDaysList";

const rows = [
	{
		dayOfWeek: "MONDAY" as const,
		isActive: true,
		startTime: "08:00",
		endTime: "17:00",
	},
	{
		dayOfWeek: "TUESDAY" as const,
		isActive: false,
		startTime: "08:00",
		endTime: "17:00",
	},
	{
		dayOfWeek: "SATURDAY" as const,
		isActive: false,
		startTime: "08:00",
		endTime: "12:00",
	},
];

describe("ScheduleDaysList", () => {
	it("renders Dias da semana heading", () => {
		render(<ScheduleDaysList rows={rows} onUpdate={vi.fn()} />);
		expect(screen.getByText(/Dias da semana/i)).toBeInTheDocument();
	});

	it("renders a row for each day", () => {
		render(<ScheduleDaysList rows={rows} onUpdate={vi.fn()} />);
		expect(screen.getByText("Segunda")).toBeInTheDocument();
		expect(screen.getByText("Terça")).toBeInTheDocument();
		expect(screen.getByText("Sábado")).toBeInTheDocument();
	});

	it("renders empty list when rows is empty", () => {
		render(<ScheduleDaysList rows={[]} onUpdate={vi.fn()} />);
		expect(screen.getByText(/Dias da semana/i)).toBeInTheDocument();
		expect(screen.queryByText("Segunda")).not.toBeInTheDocument();
	});
});
