import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentModal } from "./AppointmentModal";

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, className, ...props }: unknown) => (
		<button className={className} {...props} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open, _onOpenChange }: unknown) => (
		<div data-testid="dialog-wrapper" data-open={open}>
			{children}
		</div>
	),
	DialogTrigger: ({ children, _asChild }: unknown) => (
		<div data-testid="dialog-trigger">{children}</div>
	),
	DialogContent: ({ children, className }: unknown) => (
		<div data-testid="dialog-content" className={className}>
			{children}
		</div>
	),
	DialogHeader: ({ children, className }: unknown) => (
		<div data-testid="dialog-header" className={className}>
			{children}
		</div>
	),
	DialogTitle: ({ children }: unknown) => (
		<h2 data-testid="dialog-title">{children}</h2>
	),
	DialogDescription: ({ children }: unknown) => (
		<p data-testid="dialog-description">{children}</p>
	),
}));

vi.mock("@/components/forms/Appointments/AppointmentForm", () => ({
	AppointmentForm: ({ type }: unknown) => (
		<div data-testid="appointment-form">AppointmentForm - {type}</div>
	),
}));

vi.mock("@/components/forms/Appointments/CancelAppointmentForm", () => ({
	CancelAppointmentForm: () => (
		<div data-testid="cancel-appointment-form">CancelAppointmentForm</div>
	),
}));

describe("AppointmentModal", () => {
	const mockAppointment: AppointmentResponse = {
		id: "apt-123",
		patientId: "patient-1",
		professionalId: "prof-1",
		dateTime: "2026-12-25T10:00:00Z",
		status: "PENDING",
		paymentStatus: "PENDING",
		professionalName: "Dr. Silva",
		patientName: "João",
		amount: 150,
		rating: null,
		cancellationReason: null,
	};

	it("renders trigger button with correct text for schedule type", () => {
		render(
			<AppointmentModal
				type="schedule"
				title="Schedule Appointment"
				description="Schedule a new appointment"
			/>,
		);

		expect(
			screen.getByRole("button", { name: /agendar/i }),
		).toBeInTheDocument();
	});

	it("renders trigger button with correct text for cancel type", () => {
		render(
			<AppointmentModal
				appointment={mockAppointment}
				type="cancel"
				title="Cancel Appointment"
				description="Cancel your appointment"
			/>,
		);

		expect(
			screen.getByRole("button", { name: /cancelar/i }),
		).toBeInTheDocument();
	});

	it("displays title in dialog header", () => {
		render(
			<AppointmentModal
				type="schedule"
				title="Schedule New Appointment"
				description="Schedule description"
			/>,
		);

		expect(screen.getByTestId("dialog-title")).toHaveTextContent(
			"Schedule New Appointment",
		);
	});

	it("displays description in dialog header", () => {
		render(
			<AppointmentModal
				type="schedule"
				title="Schedule"
				description="Choose your preferred time"
			/>,
		);

		expect(screen.getByTestId("dialog-description")).toHaveTextContent(
			"Choose your preferred time",
		);
	});

	it("renders CancelAppointmentForm for cancel type", () => {
		render(
			<AppointmentModal
				appointment={mockAppointment}
				type="cancel"
				title="Cancel"
				description="Confirm cancellation"
			/>,
		);

		expect(screen.getByTestId("cancel-appointment-form")).toBeInTheDocument();
		expect(screen.queryByTestId("appointment-form")).not.toBeInTheDocument();
	});

	it("renders AppointmentForm for schedule type", () => {
		render(
			<AppointmentModal
				type="schedule"
				title="Schedule"
				description="Schedule description"
			/>,
		);

		expect(screen.getByTestId("appointment-form")).toBeInTheDocument();
		expect(
			screen.queryByTestId("cancel-appointment-form"),
		).not.toBeInTheDocument();
	});

	it("applies green styling for schedule button", () => {
		render(
			<AppointmentModal type="schedule" title="Schedule" description="Desc" />,
		);

		const button = screen.getByRole("button", { name: /agendar/i });
		expect(button).toHaveClass("text-green-500", "hover:text-green-400");
	});

	it("applies red styling for cancel button", () => {
		render(
			<AppointmentModal
				appointment={mockAppointment}
				type="cancel"
				title="Cancel"
				description="Desc"
			/>,
		);

		const button = screen.getByRole("button", { name: /cancelar/i });
		expect(button).toHaveClass("text-destructive", "hover:text-destructive/80");
	});

	it("passes appointment to form components", () => {
		render(
			<AppointmentModal
				appointment={mockAppointment}
				type="schedule"
				title="Schedule"
				description="Desc"
			/>,
		);

		const form = screen.getByTestId("appointment-form");
		expect(form).toHaveTextContent("AppointmentForm - schedule");
	});

	it("renders without appointment when undefined", () => {
		render(
			<AppointmentModal
				type="schedule"
				title="New Schedule"
				description="Schedule description"
			/>,
		);

		expect(screen.getByTestId("appointment-form")).toBeInTheDocument();
	});
});
