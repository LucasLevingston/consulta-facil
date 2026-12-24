import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Loader2: ({ className }: { className: string }) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img src="loader" alt="" className={className} data-testid="loader-icon" />
	),
	CalendarDays: ({ className }: { className: string }) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img
			src="calendar"
			alt=""
			className={className}
			data-testid="calendar-icon"
		/>
	),
}));

vi.mock("@/components/custom/error-state/error-state", () => ({
	ErrorState: ({ message }: { message: string }) => (
		<div data-testid="error-state">{message}</div>
	),
}));

vi.mock("./ClinicAppointmentCard", () => ({
	ClinicAppointmentCard: ({ appt }: { appt: { id: string; name: string } }) => (
		<div data-testid={`appointment-card-${appt.id}`}>{appt.name}</div>
	),
}));

vi.mock("./ClinicAppointmentsFilterBar", () => ({
	ClinicAppointmentsFilterBar: () => <div data-testid="filter-bar">Filter</div>,
}));

vi.mock("./use-clinic-appointments", () => ({
	useClinicAppointments: vi.fn(),
}));

import { ClinicAppointmentsTab } from "./ClinicAppointmentsTab";
import { useClinicAppointments } from "./use-clinic-appointments";

const mockUseClinicAppointments = vi.mocked(useClinicAppointments);

describe("ClinicAppointmentsTab", () => {
	const mockClinic = {
		id: "clinic-1",
		name: "Clinic Test",
		members: [
			{
				professionalProfileId: "prof-1",
				professionalName: "Dr. Silva",
				role: "PROFESSIONAL" as const,
			},
		],
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("displays loading state when isLoading is true", () => {
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: true,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={false}
				myProfessionalProfileId="prof-1"
			/>,
		);

		expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
	});

	it("displays error state when isError is true", () => {
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: false,
			isError: true,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={false}
				myProfessionalProfileId="prof-1"
			/>,
		);

		expect(screen.getByTestId("error-state")).toBeInTheDocument();
		expect(screen.getByText(/Erro ao carregar/)).toBeInTheDocument();
	});

	it("renders filter bar when data is loaded", () => {
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: false,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={false}
				myProfessionalProfileId="prof-1"
			/>,
		);

		expect(screen.getByTestId("filter-bar")).toBeInTheDocument();
	});

	it("displays empty state when no appointments", () => {
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: false,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={false}
				myProfessionalProfileId="prof-1"
			/>,
		);

		expect(screen.getByText(/Nenhuma consulta encontrada/)).toBeInTheDocument();
		expect(screen.getByTestId("calendar-icon")).toBeInTheDocument();
	});

	it("displays empty state message", () => {
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: false,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={false}
				myProfessionalProfileId="prof-1"
			/>,
		);

		expect(screen.getByText(/Ajuste os filtros/)).toBeInTheDocument();
	});

	it("displays appointments when available", () => {
		const mockAppointment = {
			id: "appt-1",
			name: "Dr. Silva - 10:00",
			professionalId: "prof-1",
			status: "CONFIRMED",
			scheduledAt: "2024-12-25T10:00:00Z",
		};

		mockUseClinicAppointments.mockReturnValue({
			appointments: [mockAppointment],
			isLoading: false,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={false}
				myProfessionalProfileId="prof-1"
			/>,
		);

		expect(screen.getByTestId("appointment-card-appt-1")).toBeInTheDocument();
	});

	it("passes all clinic members to hook when manager", () => {
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: false,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={true}
				myProfessionalProfileId="prof-1"
			/>,
		);

		expect(mockUseClinicAppointments).toHaveBeenCalledWith(["prof-1"]);
	});

	it("passes only professional id to hook when not manager", () => {
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: false,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={false}
				myProfessionalProfileId="prof-123"
			/>,
		);

		expect(mockUseClinicAppointments).toHaveBeenCalledWith(["prof-123"]);
	});

	it("passes empty array when not manager and no professional id", () => {
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: false,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={mockClinic}
				isManager={false}
				myProfessionalProfileId={undefined}
			/>,
		);

		expect(mockUseClinicAppointments).toHaveBeenCalledWith([]);
	});

	it("renders without breaking when clinic members is null", () => {
		const clinicNoMembers = { ...mockClinic, members: null };
		mockUseClinicAppointments.mockReturnValue({
			appointments: [],
			isLoading: false,
			isError: false,
		} as never);

		render(
			<ClinicAppointmentsTab
				clinic={clinicNoMembers}
				isManager={false}
				myProfessionalProfileId="prof-1"
			/>,
		);

		expect(screen.getByText(/Nenhuma consulta encontrada/)).toBeInTheDocument();
	});
});
