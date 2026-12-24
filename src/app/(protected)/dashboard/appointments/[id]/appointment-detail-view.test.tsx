import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation");
vi.mock("./use-appointment");
vi.mock("@/components/appointments/detail/AppointmentDetail", () => ({
	AppointmentDetail: ({ appointment }: { appointment: unknown }) => (
		<div data-testid="appointment-detail">
			{appointment ? "Appointment loaded" : "No appointment"}
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

import { render, screen } from "@testing-library/react";
import { useParams } from "next/navigation";
import { AppointmentDetailView } from "./appointment-detail-view";
import { useAppointment } from "./use-appointment";

describe("AppointmentDetailView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders suspense boundary", () => {
		vi.mocked(useParams).mockReturnValue({ id: "123" });
		vi.mocked(useAppointment).mockReturnValue({ data: null });

		render(<AppointmentDetailView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("extracts id from params and passes to useAppointment", () => {
		vi.mocked(useParams).mockReturnValue({ id: "appt-456" });
		vi.mocked(useAppointment).mockReturnValue({ data: null });

		render(<AppointmentDetailView />);

		expect(useAppointment).toHaveBeenCalledWith("appt-456");
	});

	it("renders AppointmentDetail component with fetched data", () => {
		const mockAppointmentData = {
			id: "appt-123",
			title: "Test Appointment",
		};

		vi.mocked(useParams).mockReturnValue({ id: "appt-123" });
		vi.mocked(useAppointment).mockReturnValue({ data: mockAppointmentData });

		render(<AppointmentDetailView />);

		expect(screen.getByTestId("appointment-detail")).toBeInTheDocument();
		expect(screen.getByText("Appointment loaded")).toBeInTheDocument();
	});

	it("handles empty appointment data gracefully", () => {
		vi.mocked(useParams).mockReturnValue({ id: "appt-789" });
		vi.mocked(useAppointment).mockReturnValue({ data: undefined });

		render(<AppointmentDetailView />);

		expect(screen.getByTestId("appointment-detail")).toBeInTheDocument();
		expect(screen.getByText("No appointment")).toBeInTheDocument();
	});

	it("renders with different appointment ids", () => {
		vi.mocked(useParams).mockReturnValue({ id: "another-id" });
		vi.mocked(useAppointment).mockReturnValue({ data: null });

		render(<AppointmentDetailView />);

		expect(useAppointment).toHaveBeenCalledWith("another-id");
	});
});
