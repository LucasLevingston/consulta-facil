import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ClinicWorkingHoursContent", () => ({
	ClinicWorkingHoursContent: () => <div data-testid="working-hours-content" />,
}));

vi.mock("@/components/custom/error-boundary/error-boundary", () => ({
	ErrorBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

import { ClinicWorkingHoursSection } from "./ClinicWorkingHoursSection";

describe("ClinicWorkingHoursSection", () => {
	it("renders 'Horários de funcionamento' heading", () => {
		render(<ClinicWorkingHoursSection clinicId="clinic-1" />);
		expect(
			screen.getByRole("heading", {
				name: "Horários de funcionamento",
			}),
		).toBeInTheDocument();
	});

	it("renders ClinicWorkingHoursContent", () => {
		render(<ClinicWorkingHoursSection clinicId="clinic-1" />);
		expect(screen.getByTestId("working-hours-content")).toBeInTheDocument();
	});

	it("renders description text 'Configure os dias e horários em que a clínica está aberta.'", () => {
		render(<ClinicWorkingHoursSection clinicId="clinic-1" />);
		expect(
			screen.getByText(
				"Configure os dias e horários em que a clínica está aberta.",
			),
		).toBeInTheDocument();
	});
});
