import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppointmentHeader } from "./AppointmentHeader";

// Mock Next.js Link component
vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => <a href={href}>{children}</a>,
}));

const mockAppointment = {
	id: "1",
	status: "COMPLETED",
	scheduledAt: "2024-12-25T14:00:00Z",
	professionalId: "prof1",
	patientId: "patient1",
	type: "VIDEO",
	notes: "Test appointment",
} as any;

describe("AppointmentHeader", () => {
	it("renders back link to appointments dashboard", () => {
		render(<AppointmentHeader appointment={mockAppointment} />);

		const backLink = screen.getByRole("link", { name: /Voltar/ });
		expect(backLink).toHaveAttribute("href", "/dashboard/appointments");
	});

	it("displays the main heading", () => {
		render(<AppointmentHeader appointment={mockAppointment} />);

		expect(
			screen.getByRole("heading", { name: /Detalhes da consulta/ }),
		).toBeInTheDocument();
	});

	it("displays the formatted appointment date", () => {
		render(<AppointmentHeader appointment={mockAppointment} />);

		expect(screen.getByText(/dezembro/i)).toBeInTheDocument();
		expect(screen.getByText(/2024/i)).toBeInTheDocument();
	});

	it("displays completed status badge", () => {
		render(<AppointmentHeader appointment={mockAppointment} />);

		expect(screen.getByText(/Concluída/)).toBeInTheDocument();
	});

	it("displays pending status badge when appointment is pending", () => {
		const pendingAppointment = {
			...mockAppointment,
			status: "PENDING",
		};

		render(<AppointmentHeader appointment={pendingAppointment} />);

		expect(screen.getByText(/Pendente/)).toBeInTheDocument();
	});

	it("displays cancelled status badge when appointment is cancelled", () => {
		const cancelledAppointment = {
			...mockAppointment,
			status: "CANCELED",
		};

		render(<AppointmentHeader appointment={cancelledAppointment} />);

		expect(screen.getByText(/Cancelada/)).toBeInTheDocument();
	});

	it("renders without crashing with different dates", () => {
		const differentDateAppointment = {
			...mockAppointment,
			scheduledAt: "2025-01-15T10:30:00Z",
		};

		render(<AppointmentHeader appointment={differentDateAppointment} />);

		expect(
			screen.getByRole("heading", { name: /Detalhes da consulta/ }),
		).toBeInTheDocument();
	});
});
