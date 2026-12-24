import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation");
vi.mock("@/features/auth");
vi.mock("@/components/appointments/hooks");
vi.mock("date-fns");
vi.mock("date-fns/locale", () => ({
	ptBR: {},
}));
vi.mock("lucide-react", () => ({
	CalendarCheck: () => <div data-testid="calendar-icon" />,
	Clock: () => <div data-testid="clock-icon" />,
	Loader2: () => <div data-testid="loader-icon" />,
}));
vi.mock("@/components/clinics/checkin/AppointmentCheckInCard", () => ({
	AppointmentCheckInCard: ({
		appointment,
	}: {
		appointment: { id: string };
	}) => (
		<div data-testid={`checkin-card-${appointment.id}`}>
			Card for {appointment.id}
		</div>
	),
}));
vi.mock("@/components/ui/button", () => ({
	Button: ({ children, ...props }: { children: React.ReactNode }) => (
		<button type="button" {...props}>
			{children}
		</button>
	),
}));
vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
}));

import { render, screen } from "@testing-library/react";
import { format, isToday } from "date-fns";
import { useParams } from "next/navigation";
import { usePatientAppointments } from "@/components/appointments/hooks";
import { useUserStore } from "@/features/auth";
import { CheckInView } from "./checkin-view";

describe("CheckInView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(format).mockReturnValue("Monday, 24 de December");
		vi.mocked(isToday).mockReturnValue(false);
	});

	it("renders without crashing", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useUserStore).mockReturnValue({ user: null });
		vi.mocked(usePatientAppointments).mockReturnValue({
			data: { content: [] },
			isLoading: false,
			isError: false,
		});

		render(<CheckInView />);

		expect(screen.getByText("Check-in na fila")).toBeInTheDocument();
	});

	it("displays login message when user is not authenticated", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-456" });
		vi.mocked(useUserStore).mockReturnValue({ user: null });
		vi.mocked(usePatientAppointments).mockReturnValue({
			data: { content: [] },
			isLoading: false,
			isError: false,
		});

		render(<CheckInView />);

		expect(
			screen.getByText("Faça login para acessar suas consultas de hoje."),
		).toBeInTheDocument();
		expect(screen.getByText("Entrar")).toBeInTheDocument();
	});

	it("displays loading state", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-789" });
		vi.mocked(useUserStore).mockReturnValue({ user: { id: "user-1" } });
		vi.mocked(usePatientAppointments).mockReturnValue({
			data: { content: [] },
			isLoading: true,
			isError: false,
		});

		render(<CheckInView />);

		expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
	});

	it("displays error message on load failure", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useUserStore).mockReturnValue({ user: { id: "user-1" } });
		vi.mocked(usePatientAppointments).mockReturnValue({
			data: { content: [] },
			isLoading: false,
			isError: true,
		});

		render(<CheckInView />);

		expect(
			screen.getByText("Erro ao carregar consultas. Tente novamente."),
		).toBeInTheDocument();
	});

	it("displays no appointments message when list is empty", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useUserStore).mockReturnValue({ user: { id: "user-1" } });
		vi.mocked(usePatientAppointments).mockReturnValue({
			data: { content: [] },
			isLoading: false,
			isError: false,
		});

		render(<CheckInView />);

		expect(screen.getByText("Nenhuma consulta encontrada")).toBeInTheDocument();
	});

	it("displays today appointments when available", () => {
		vi.mocked(isToday).mockImplementation(() => true);

		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useUserStore).mockReturnValue({ user: { id: "user-1" } });
		vi.mocked(usePatientAppointments).mockReturnValue({
			data: {
				content: [
					{
						id: "appt-1",
						status: "CONFIRMED",
						scheduledAt: new Date().toISOString(),
					},
					{
						id: "appt-2",
						status: "PENDING",
						scheduledAt: new Date().toISOString(),
					},
				],
			},
			isLoading: false,
			isError: false,
		});

		render(<CheckInView />);

		expect(screen.getByTestId("checkin-card-appt-1")).toBeInTheDocument();
		expect(screen.getByTestId("checkin-card-appt-2")).toBeInTheDocument();
	});

	it("renders calendar check icon", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useUserStore).mockReturnValue({ user: null });
		vi.mocked(usePatientAppointments).mockReturnValue({
			data: { content: [] },
			isLoading: false,
			isError: false,
		});

		render(<CheckInView />);

		expect(screen.getByTestId("calendar-icon")).toBeInTheDocument();
	});
});
