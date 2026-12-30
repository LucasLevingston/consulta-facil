import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const flags = vi.hoisted(() => ({ ai: true, video: true }));
vi.mock("@/config/features", () => ({
	getFeatureFlags: () => ({ ...flags, whatsapp: false, monitoring: false }),
}));

vi.mock("lucide-react", () => ({
	CalendarDays: () => <div data-testid="calendar-icon" />,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-title">{children}</div>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({
		open,
		children,
	}: {
		open: boolean;
		children: React.ReactNode;
	}) => (
		<div data-testid="dialog" data-open={open}>
			{open && children}
		</div>
	),
	DialogContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogDescription: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-description">{children}</div>
	),
	DialogHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-header">{children}</div>
	),
	DialogTitle: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-title">{children}</div>
	),
}));

vi.mock("@/components/forms/Appointments/RescheduleAppointmentForm", () => ({
	RescheduleAppointmentForm: () => <div data-testid="reschedule-form" />,
}));

vi.mock("./AppointmentScheduleCardInfo", () => ({
	AppointmentScheduleCardInfo: () => <div data-testid="schedule-info" />,
}));

vi.mock("./AppointmentScheduleCardVideoActions", () => ({
	AppointmentScheduleCardVideoActions: () => (
		<div data-testid="video-actions" />
	),
}));

vi.mock("./AppointmentScheduleCardBookingActions", () => ({
	AppointmentScheduleCardBookingActions: () => (
		<div data-testid="booking-actions" />
	),
}));

vi.mock("./QrCodeDialog", () => ({
	QrCodeDialog: () => <div data-testid="qr-dialog" />,
}));

vi.mock("./useAppointmentScheduleCard", () => ({
	useAppointmentScheduleCard: () => ({
		generatingLink: false,
		creatingRoom: false,
		qrOpen: false,
		rescheduleOpen: false,
		setQrOpen: vi.fn(),
		setRescheduleOpen: vi.fn(),
		onGenerateMeetLink: vi.fn(),
		handleStartVideoRoom: vi.fn(),
	}),
}));

import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentScheduleCard } from "./AppointmentScheduleCard";

describe("AppointmentScheduleCard", () => {
	const mockAppointment: Partial<AppointmentResponse> = {
		id: "apt-1",
		modality: "ONLINE",
		scheduledAt: "2026-12-25T14:30:00Z",
		status: "CONFIRMED",
	};

	it("renders card with calendar icon", () => {
		render(
			<AppointmentScheduleCard
				appointment={mockAppointment as AppointmentResponse}
				isPatient={true}
				isProfessional={false}
				userId="user-1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);

		expect(screen.getByTestId("calendar-icon")).toBeInTheDocument();
		expect(screen.getByText("Agendamento")).toBeInTheDocument();
	});

	it("renders schedule info section", () => {
		render(
			<AppointmentScheduleCard
				appointment={mockAppointment as AppointmentResponse}
				isPatient={true}
				isProfessional={false}
				userId="user-1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);

		expect(screen.getByTestId("schedule-info")).toBeInTheDocument();
	});

	it("renders video actions component", () => {
		render(
			<AppointmentScheduleCard
				appointment={mockAppointment as AppointmentResponse}
				isPatient={true}
				isProfessional={false}
				userId="user-1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);

		expect(screen.getByTestId("video-actions")).toBeInTheDocument();
	});

	it("renders booking actions component", () => {
		render(
			<AppointmentScheduleCard
				appointment={mockAppointment as AppointmentResponse}
				isPatient={true}
				isProfessional={false}
				userId="user-1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);

		expect(screen.getByTestId("booking-actions")).toBeInTheDocument();
	});

	it("renders for in-person appointments (PRESENCIAL modality)", () => {
		const inPersonAppointment: Partial<AppointmentResponse> = {
			...mockAppointment,
			modality: "PRESENCIAL",
		};

		render(
			<AppointmentScheduleCard
				appointment={inPersonAppointment as AppointmentResponse}
				isPatient={true}
				isProfessional={false}
				userId="user-1"
				canReschedule={true}
				videoRoom={null}
				onVideoStart={vi.fn()}
			/>,
		);

		expect(screen.getByTestId("schedule-info")).toBeInTheDocument();
		expect(screen.getByTestId("booking-actions")).toBeInTheDocument();
	});
});
