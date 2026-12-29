import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentDetail } from "./AppointmentDetail";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));

vi.mock("@/features/auth", () => ({
	useUserStore: vi.fn(),
}));

vi.mock("@/components/custom/video-room", () => ({
	VideoRoom: ({ room, _isProfessional, onEnd }: unknown) => (
		<div data-testid="video-room">
			VideoRoom - {JSON.stringify(room)}
			<button type="button" onClick={onEnd}>
				End Video
			</button>
		</div>
	),
}));

vi.mock("@/components/forms/Appointments/ExamsSection", () => ({
	ExamsSection: ({ appointmentId, _isPatient, _isProfessional }: unknown) => (
		<div data-testid="exams-section">ExamsSection - {appointmentId}</div>
	),
}));

vi.mock("../AnamnesisSection", () => ({
	AnamnesisSection: ({ appointmentId, _canEdit, _showAiHelper }: unknown) => (
		<div data-testid="anamnesis-section">
			AnamnesisSection - {appointmentId}
		</div>
	),
}));

vi.mock("../AppointmentPaymentSection", () => ({
	AppointmentPaymentSection: () => (
		<div data-testid="payment-section">PaymentSection</div>
	),
}));

vi.mock("../AppointmentRatingSection", () => ({
	AppointmentRatingSection: ({ _appointment, _canRate }: unknown) => (
		<div data-testid="rating-section">RatingSection</div>
	),
}));

vi.mock("../AppointmentScheduleCard", () => ({
	AppointmentScheduleCard: ({
		appointment,
		_isPatient,
		_isProfessional,
		_userId,
		_canReschedule,
		_videoRoom,
		onVideoStart,
	}: unknown) => (
		<div data-testid="schedule-card">
			ScheduleCard - {appointment?.id}
			<button type="button" onClick={() => onVideoStart?.(appointment?.id)}>
				Start Video
			</button>
		</div>
	),
}));

vi.mock("../PrescriptionSection", () => ({
	PrescriptionSection: ({ appointmentId }: unknown) => (
		<div data-testid="prescription-section">
			PrescriptionSection - {appointmentId}
		</div>
	),
}));

vi.mock("../ProntuarioSection", () => ({
	ProntuarioSection: ({ appointmentId, _canEdit }: unknown) => (
		<div data-testid="prontuario-section">
			ProntuarioSection - {appointmentId}
		</div>
	),
}));

vi.mock("./AppointmentHeader", () => ({
	AppointmentHeader: ({ appointment }: unknown) => (
		<div data-testid="appointment-header">Header - {appointment?.id}</div>
	),
}));

vi.mock("./AppointmentProfessionalCard", () => ({
	AppointmentProfessionalCard: ({ appointment }: unknown) => (
		<div data-testid="professional-card">ProfCard - {appointment?.id}</div>
	),
}));

vi.mock("./AppointmentCancellationCard", () => ({
	AppointmentCancellationCard: ({ reason }: unknown) => (
		<div data-testid="cancellation-card">CancellationCard - {reason}</div>
	),
}));

vi.mock("./use-room-token", () => ({
	useRoomToken: (_videoAppointmentId: unknown) => ({
		data: null,
	}),
}));

import { usePermission } from "@/components/auth/hooks";
import { useUserStore } from "@/features/auth";

const mockUsePermission = usePermission as ReturnType<typeof vi.fn>;
const mockUseUserStore = useUserStore as ReturnType<typeof vi.fn>;

describe("AppointmentDetail", () => {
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

	beforeEach(() => {
		vi.clearAllMocks();
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => true),
		});
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-123",
				role: "PATIENT",
			},
		});
	});

	it("renders appointment header", () => {
		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("appointment-header")).toBeInTheDocument();
		expect(
			screen.getByText(`Header - ${mockAppointment.id}`),
		).toBeInTheDocument();
	});

	it("renders professional card", () => {
		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("professional-card")).toBeInTheDocument();
	});

	it("renders schedule card", () => {
		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("schedule-card")).toBeInTheDocument();
	});

	it("renders exams section", () => {
		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("exams-section")).toBeInTheDocument();
	});

	it("renders anamnesis section", () => {
		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("anamnesis-section")).toBeInTheDocument();
	});

	it("renders prontuario section", () => {
		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("prontuario-section")).toBeInTheDocument();
	});

	it("renders payment section for patient role", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-123",
				role: "PATIENT",
			},
		});

		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("payment-section")).toBeInTheDocument();
	});

	it("does not render payment section for professional role", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-123",
				role: "PROFESSIONAL",
			},
		});

		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.queryByTestId("payment-section")).not.toBeInTheDocument();
	});

	it("renders rating section", () => {
		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("rating-section")).toBeInTheDocument();
	});

	it("renders cancellation card when appointment is canceled", () => {
		const cancelledAppointment = {
			...mockAppointment,
			status: "CANCELED" as const,
			cancellationReason: "Patient requested cancellation",
		};

		render(<AppointmentDetail appointment={cancelledAppointment} />);

		expect(screen.getByTestId("cancellation-card")).toBeInTheDocument();
		expect(
			screen.getByText("CancellationCard - Patient requested cancellation"),
		).toBeInTheDocument();
	});

	it("does not render cancellation card for non-canceled appointments", () => {
		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.queryByTestId("cancellation-card")).not.toBeInTheDocument();
	});

	it("passes permission checks to child components", () => {
		const canMock = vi.fn(() => true);
		mockUsePermission.mockReturnValue({
			can: canMock,
		});

		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(canMock).toHaveBeenCalledWith("exam:review:patient");
		expect(canMock).toHaveBeenCalledWith("exam:manage");
		expect(canMock).toHaveBeenCalledWith("appointment:anamnesis:save");
	});

	it("handles undefined user gracefully", () => {
		mockUseUserStore.mockReturnValue({
			user: null,
		});

		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("schedule-card")).toBeInTheDocument();
	});

	it("sets isPatient true for PATIENT role", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-123",
				role: "PATIENT",
			},
		});

		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.getByTestId("payment-section")).toBeInTheDocument();
	});

	it("sets isProfessional true for PROFESSIONAL role", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-123",
				role: "PROFESSIONAL",
			},
		});

		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.queryByTestId("payment-section")).not.toBeInTheDocument();
	});

	it("sets isProfessional true for ADMIN role", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-123",
				role: "ADMIN",
			},
		});

		render(<AppointmentDetail appointment={mockAppointment} />);

		expect(screen.queryByTestId("payment-section")).not.toBeInTheDocument();
	});

	it("renders container with correct styling classes", () => {
		const { container } = render(
			<AppointmentDetail appointment={mockAppointment} />,
		);

		const mainDiv = container.firstChild as HTMLElement;
		expect(mainDiv).toHaveClass("mx-auto", "max-w-2xl", "space-y-6");
	});
});
