import { render, screen } from "@testing-library/react";
import { useParams } from "next/navigation";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { usePatientAppointments } from "@/components/appointments/hooks";
import { useUserStore } from "@/features/auth";
import { CheckInView } from "./checkin-view";

vi.mock("next/navigation");
vi.mock("@/components/appointments/hooks");
vi.mock("@/features/auth");
vi.mock("@/components/clinics/checkin/AppointmentCheckInCard", () => ({
	AppointmentCheckInCard: ({
		appointment,
	}: {
		appointment: { id: string };
	}) => <div data-testid="appointment-checkin-card">{appointment.id}</div>,
}));

const mockUseParams = vi.mocked(useParams);
const mockUsePatientAppointments = vi.mocked(usePatientAppointments);
const mockUseUserStore = vi.mocked(useUserStore);

describe("CheckInView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("should render login prompt when user is not authenticated", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseUserStore.mockReturnValue({
			user: null,
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			isError: false,
		} as unknown as ReturnType<typeof usePatientAppointments>);

		render(<CheckInView />);

		expect(
			screen.getByText(/Faça login para acessar suas consultas/i),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /Entrar/i })).toBeInTheDocument();
	});

	it("should render loading spinner when fetching appointments", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: true,
			isError: false,
		} as unknown as ReturnType<typeof usePatientAppointments>);

		render(<CheckInView />);

		const loadingDiv = document.querySelector(".flex.h-32");
		expect(loadingDiv).toBeInTheDocument();
		const spinner = loadingDiv?.querySelector(".animate-spin");
		expect(spinner).toBeInTheDocument();
	});

	it("should render error state when fetching appointments fails", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			isError: true,
		} as unknown as ReturnType<typeof usePatientAppointments>);

		render(<CheckInView />);

		expect(screen.getByText(/Erro ao carregar consultas/i)).toBeInTheDocument();
	});

	it("should render empty state when no appointments are available", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			isError: false,
		} as unknown as ReturnType<typeof usePatientAppointments>);

		render(<CheckInView />);

		expect(
			screen.getByText(/Nenhuma consulta encontrada/i),
		).toBeInTheDocument();
	});

	it("should render today's appointments when available", () => {
		const today = new Date();
		today.setHours(0, 0, 0, 0);

		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "appt-1",
						status: "CONFIRMED",
						scheduledAt: today.toISOString(),
					},
					{
						id: "appt-2",
						status: "CONFIRMED",
						scheduledAt: today.toISOString(),
					},
				],
			},
			isLoading: false,
			isError: false,
		} as unknown as ReturnType<typeof usePatientAppointments>);

		render(<CheckInView />);

		expect(
			screen.getByText(/Selecione sua consulta para fazer check-in/i),
		).toBeInTheDocument();
		expect(screen.getAllByTestId("appointment-checkin-card")).toHaveLength(2);
	});

	it("should filter only confirmed and pending appointments", () => {
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		const tomorrow = new Date(today);
		tomorrow.setDate(tomorrow.getDate() + 1);

		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "appt-1",
						status: "CONFIRMED",
						scheduledAt: today.toISOString(),
					},
					{
						id: "appt-2",
						status: "CANCELLED",
						scheduledAt: today.toISOString(),
					},
					{
						id: "appt-3",
						status: "CONFIRMED",
						scheduledAt: tomorrow.toISOString(),
					},
				],
			},
			isLoading: false,
			isError: false,
		} as unknown as ReturnType<typeof usePatientAppointments>);

		render(<CheckInView />);

		expect(screen.getAllByTestId("appointment-checkin-card")).toHaveLength(1);
		expect(screen.getByTestId("appointment-checkin-card")).toHaveTextContent(
			"appt-1",
		);
	});

	it("should display current date in Portuguese", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			isError: false,
		} as unknown as ReturnType<typeof usePatientAppointments>);

		render(<CheckInView />);

		const title = screen.getByText(/Check-in na fila/i);
		expect(title).toBeInTheDocument();
		const dateElement = screen.getByText(/\d+\sde\s\w+/);
		expect(dateElement).toBeInTheDocument();
	});
});
