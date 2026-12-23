import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ClinicWorkingHoursContent", () => ({
	ClinicWorkingHoursContent: () => <div>ClinicWorkingHoursContent</div>,
}));

import { ClinicWorkingHoursSection } from "./ClinicWorkingHoursSection";

describe("ClinicWorkingHoursSection", () => {
	it("renders section heading", () => {
		render(<ClinicWorkingHoursSection clinicId="1" />);
		expect(
			screen.getByText("Horários de funcionamento"),
		).toBeInTheDocument();
	});

	it("renders section description", () => {
		render(<ClinicWorkingHoursSection clinicId="1" />);
		expect(
			screen.getByText(/Configure os dias e horários/i),
		).toBeInTheDocument();
	});

	it("renders ClinicWorkingHoursContent child", () => {
		render(<ClinicWorkingHoursSection clinicId="1" />);
		expect(screen.getByText("ClinicWorkingHoursContent")).toBeInTheDocument();
	});
});
