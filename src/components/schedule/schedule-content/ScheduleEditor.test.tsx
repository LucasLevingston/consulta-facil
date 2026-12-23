import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ScheduleEditor } from "./ScheduleEditor";

vi.mock("./use-schedule-editor", () => ({
	useScheduleEditor: () => ({
		rows: [],
		isPending: false,
		updateRow: vi.fn(),
		handleSave: vi.fn(),
		applyGlobalSettings: vi.fn(),
	}),
}));
vi.mock("./ScheduleGlobalSettings", () => ({
	ScheduleGlobalSettings: () => <div data-testid="global-settings" />,
}));
vi.mock("./ScheduleDaysList", () => ({
	ScheduleDaysList: () => <div data-testid="days-list" />,
}));

describe("ScheduleEditor", () => {
	it("renders ScheduleGlobalSettings", () => {
		render(<ScheduleEditor savedSchedule={[]} />);
		expect(screen.getByTestId("global-settings")).toBeInTheDocument();
	});

	it("renders ScheduleDaysList", () => {
		render(<ScheduleEditor savedSchedule={[]} />);
		expect(screen.getByTestId("days-list")).toBeInTheDocument();
	});

	it("renders Salvar horários button", () => {
		render(<ScheduleEditor savedSchedule={[]} />);
		expect(
			screen.getByRole("button", { name: "Salvar horários" }),
		).toBeInTheDocument();
	});

	it("renders save button", () => {
		render(<ScheduleEditor savedSchedule={[]} />);
		expect(screen.getByRole("button")).toBeInTheDocument();
	});
});
