import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	useParams: vi.fn(),
}));
vi.mock("./use-appointment", () => ({
	useAppointment: vi.fn(),
}));
vi.mock("@/components/appointments/detail/AppointmentDetail", () => ({
	AppointmentDetail: ({ appointment }: { appointment: unknown }) => (
		<div data-testid="appointment-detail">
			{appointment ? JSON.stringify(appointment) : "No appointment"}
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

import { useParams } from "next/navigation";
import { beforeEach } from "vitest";
import { AppointmentDetailView } from "./appointment-detail-view";
import { useAppointment } from "./use-appointment";

const mockUseParams = vi.mocked(useParams);
const mockUseAppointment = vi.mocked(useAppointment);

beforeEach(() => {
	vi.clearAllMocks();
});

describe("AppointmentDetailView", () => {
	it("renders with appointment data", () => {
		mockUseParams.mockReturnValue({
			id: "appointment-123",
		} as never);
		mockUseAppointment.mockReturnValue({
			data: {
				id: "appointment-123",
				status: "CONFIRMED",
				time: "2026-12-24T10:00:00",
			},
			isLoading: false,
			error: null,
		} as never);

		render(<AppointmentDetailView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
		expect(screen.getByTestId("appointment-detail")).toBeInTheDocument();
	});

	it("extracts id from params correctly", () => {
		mockUseParams.mockReturnValue({
			id: "test-id-456",
		} as never);
		mockUseAppointment.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);

		render(<AppointmentDetailView />);

		expect(mockUseAppointment).toHaveBeenCalledWith("test-id-456");
	});

	it("renders without appointment data when undefined", () => {
		mockUseParams.mockReturnValue({
			id: "appointment-456",
		} as never);
		mockUseAppointment.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);

		render(<AppointmentDetailView />);

		expect(screen.getByTestId("appointment-detail")).toHaveTextContent(
			"No appointment",
		);
	});

	it("passes correct appointment id to useAppointment hook", () => {
		mockUseParams.mockReturnValue({
			id: "my-appointment-id",
		} as never);
		mockUseAppointment.mockReturnValue({
			data: null,
			isLoading: false,
			error: null,
		} as never);

		render(<AppointmentDetailView />);

		expect(mockUseAppointment).toHaveBeenCalledWith("my-appointment-id");
		expect(mockUseAppointment).toHaveBeenCalledTimes(1);
	});

	it("renders suspense boundary wrapper", () => {
		mockUseParams.mockReturnValue({
			id: "appt-789",
		} as never);
		mockUseAppointment.mockReturnValue({
			data: { id: "appt-789" },
			isLoading: false,
			error: null,
		} as never);

		render(<AppointmentDetailView />);

		const suspenseBoundary = screen.getByTestId("suspense-boundary");
		expect(suspenseBoundary).toBeInTheDocument();
		expect(suspenseBoundary).toContainElement(
			screen.getByTestId("appointment-detail"),
		);
	});
});
