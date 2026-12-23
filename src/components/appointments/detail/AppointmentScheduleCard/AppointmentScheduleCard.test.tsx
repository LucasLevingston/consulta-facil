import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const { useAppointmentScheduleCardMock } = vi.hoisted(() => ({
	useAppointmentScheduleCardMock: vi.fn(() => ({
		generatingLink: false,
		creatingRoom: false,
		qrOpen: false,
		rescheduleOpen: false,
		setQrOpen: vi.fn(),
		setRescheduleOpen: vi.fn(),
		onGenerateMeetLink: vi.fn(),
		handleStartVideoRoom: vi.fn(),
	})),
}));

vi.mock("./useAppointmentScheduleCard", () => ({
	useAppointmentScheduleCard: useAppointmentScheduleCardMock,
}));

vi.mock("./AppointmentScheduleCardVideoActions", () => ({
	AppointmentScheduleCardVideoActions: vi.fn(() => (
		<div data-testid="video-actions" />
	)),
}));

vi.mock("./AppointmentScheduleCardBookingActions", () => ({
	AppointmentScheduleCardBookingActions: vi.fn(() => (
		<div data-testid="booking-actions" />
	)),
}));

vi.mock("./AppointmentScheduleCardInfo", () => ({
	AppointmentScheduleCardInfo: vi.fn(() => <div data-testid="card-info" />),
}));

vi.mock("./QrCodeDialog", () => ({
	QrCodeDialog: vi.fn(() => <div data-testid="qr-dialog" />),
}));

vi.mock("@/components/forms/Appointments/RescheduleAppointmentForm", () => ({
	RescheduleAppointmentForm: vi.fn(() => <div data-testid="reschedule-form" />),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-wrapper">{children}</div>
	),
	DialogContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DialogTitle: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DialogDescription: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

import { AppointmentScheduleCard } from "./AppointmentScheduleCard";

const appointment = {
	id: "appt-1",
	modality: "PRESENTIAL",
	status: "SCHEDULED",
	scheduledAt: "2026-01-15T10:00:00Z",
};

describe("AppointmentScheduleCard", () => {
	it("renders Agendamento title", () => {
		render(
			<AppointmentScheduleCard
				appointment={appointment}
				isPatient={true}
				isProfessional={false}
				userId="u1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);
		expect(screen.getByText("Agendamento")).toBeInTheDocument();
	});

	it("renders AppointmentScheduleCardInfo component", () => {
		render(
			<AppointmentScheduleCard
				appointment={appointment}
				isPatient={true}
				isProfessional={false}
				userId="u1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("card-info")).toBeInTheDocument();
	});

	it("renders Remarcar consulta dialog title in DOM", () => {
		render(
			<AppointmentScheduleCard
				appointment={appointment}
				isPatient={true}
				isProfessional={false}
				userId="u1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);
		expect(screen.getByText("Remarcar consulta")).toBeInTheDocument();
	});

	it("renders QR Code para check-in dialog title in DOM", () => {
		render(
			<AppointmentScheduleCard
				appointment={appointment}
				isPatient={true}
				isProfessional={false}
				userId="u1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);
		expect(screen.getByText("QR Code para check-in")).toBeInTheDocument();
	});

	it("passes appointment data to hook", () => {
		render(
			<AppointmentScheduleCard
				appointment={appointment}
				isPatient={false}
				isProfessional={true}
				userId="u1"
				canReschedule={false}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);
		expect(useAppointmentScheduleCardMock).toHaveBeenCalled();
	});
});
