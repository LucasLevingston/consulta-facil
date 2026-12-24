import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AppointmentDashboard from "./AppointmentDashboard";

// Mock the actual component
vi.mock("./AppointmentDashboard/AppointmentDashboard", () => ({
	default: () => (
		<div data-testid="appointment-dashboard">
			<h1>Appointment Dashboard</h1>
			<div>Dashboard Content</div>
		</div>
	),
}));

describe("AppointmentDashboard (barrel export)", () => {
	it("renders the dashboard component", () => {
		render(<AppointmentDashboard />);

		expect(screen.getByTestId("appointment-dashboard")).toBeInTheDocument();
	});

	it("renders dashboard title", () => {
		render(<AppointmentDashboard />);

		expect(screen.getByText("Appointment Dashboard")).toBeInTheDocument();
	});

	it("renders dashboard content", () => {
		render(<AppointmentDashboard />);

		expect(screen.getByText("Dashboard Content")).toBeInTheDocument();
	});

	it("renders without errors", () => {
		const { container } = render(<AppointmentDashboard />);

		expect(container.firstChild).toBeInTheDocument();
	});

	it("renders as a div element", () => {
		const { container } = render(<AppointmentDashboard />);

		const dashboard = container.querySelector(
			"[data-testid='appointment-dashboard']",
		);
		expect(dashboard?.tagName).toBe("DIV");
	});
});
