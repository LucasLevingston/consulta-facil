import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/utils/constants/appointment-status-label", () => ({
	STATUS_LABEL: {
		SCHEDULED: "Agendado",
		COMPLETED: "Concluído",
		CONFIRMED: "Confirmada",
		PENDING: "Pendente",
	},
}));

vi.mock("@/utils/constants/appointment-status-class", () => ({
	STATUS_CLASS: {
		SCHEDULED: "text-blue-500",
		COMPLETED: "text-green-500",
		CONFIRMED: "text-blue-600",
		PENDING: "text-yellow-500",
	},
}));

vi.mock("@/utils/constants/profession-specialties", () => ({
	SPECIALTY_LABELS: {
		CARDIOLOGIA: "Cardiologia",
		ORTOPEDIA: "Ortopedia",
		DERMATOLOGIA: "Dermatologia",
	},
}));

vi.mock("lucide-react", () => ({
	CalendarDays: () => <div data-testid="calendar-icon" />,
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="badge" data-class={className}>
			{children}
		</div>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

import type { AppointmentResponse } from "@/features/appointments";
import { ClinicAppointmentCard } from "./ClinicAppointmentCard";

describe("ClinicAppointmentCard", () => {
	const baseAppt: AppointmentResponse = {
		id: "a1",
		patientName: "Maria Silva",
		professionalName: "Dr. João",
		specialty: "CARDIOLOGIA",
		status: "CONFIRMED",
		scheduledAt: "2026-06-15T10:00:00Z",
	} as AppointmentResponse;

	it("renderiza o nome do paciente", () => {
		render(<ClinicAppointmentCard appt={baseAppt} />);
		expect(screen.getByText("Maria Silva")).toBeInTheDocument();
	});

	it("renderiza o status com rótulo mapeado", () => {
		render(<ClinicAppointmentCard appt={baseAppt} />);
		expect(screen.getByText("Confirmada")).toBeInTheDocument();
	});

	it("renderiza o nome do profissional", () => {
		render(<ClinicAppointmentCard appt={baseAppt} />);
		expect(screen.getByText(/Dr\. João/)).toBeInTheDocument();
	});

	it("renderiza a especialidade com rótulo mapeado", () => {
		render(<ClinicAppointmentCard appt={baseAppt} />);
		expect(screen.getByText(/Cardiologia/)).toBeInTheDocument();
	});

	it("renderiza a data formatada em pt-BR", () => {
		render(<ClinicAppointmentCard appt={baseAppt} />);
		expect(screen.getByText(/15.*jun.*2026/i)).toBeInTheDocument();
	});
});
