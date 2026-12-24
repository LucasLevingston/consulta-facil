import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	ArrowLeft: () => <div data-testid="arrow-left-icon" />,
}));

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => (
		<a href={href} data-testid="back-link">
			{children}
		</a>
	),
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		children,
		asChild,
	}: {
		children: React.ReactNode;
		asChild?: boolean;
	}) => (
		<button type="button" data-testid="custom-button" data-as-child={asChild}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant,
	}: {
		children: React.ReactNode;
		variant?: string;
	}) => (
		<div data-testid="badge" data-variant={variant}>
			{children}
		</div>
	),
}));

vi.mock("@/utils/constants/appointment-status-config", () => ({
	STATUS_CONFIG: {
		PENDING: { label: "Pendente", variant: "secondary" },
		CONFIRMED: { label: "Confirmada", variant: "default" },
		CHECKED_IN: { label: "Check-in feito", variant: "default" },
		IN_PROGRESS: { label: "Em atendimento", variant: "default" },
		COMPLETED: { label: "Concluída", variant: "outline" },
		CANCELED: { label: "Cancelada", variant: "destructive" },
	},
}));

import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentHeader } from "./AppointmentHeader";

describe("AppointmentHeader", () => {
	const mockAppointment: Partial<AppointmentResponse> = {
		id: "apt-1",
		scheduledAt: "2026-12-25T14:30:00Z",
		status: "CONFIRMED",
	};

	it("renders back button with arrow icon", () => {
		render(
			<AppointmentHeader
				appointment={mockAppointment as AppointmentResponse}
			/>,
		);

		expect(screen.getByTestId("arrow-left-icon")).toBeInTheDocument();
		expect(screen.getByTestId("back-link")).toHaveAttribute(
			"href",
			"/dashboard/appointments",
		);
	});

	it("renders appointment details title", () => {
		render(
			<AppointmentHeader
				appointment={mockAppointment as AppointmentResponse}
			/>,
		);

		expect(screen.getByText("Detalhes da consulta")).toBeInTheDocument();
	});

	it("renders formatted scheduled date", () => {
		render(
			<AppointmentHeader
				appointment={mockAppointment as AppointmentResponse}
			/>,
		);

		const dateText = screen.getByText(/dezembro de 2026/);
		expect(dateText).toBeInTheDocument();
	});

	it("displays badge with correct status label", () => {
		render(
			<AppointmentHeader
				appointment={mockAppointment as AppointmentResponse}
			/>,
		);

		const badge = screen.getByTestId("badge");
		expect(badge).toHaveAttribute("data-variant", "default");
		expect(badge).toHaveTextContent("Confirmada");
	});

	it("renders pending status badge correctly", () => {
		const pendingAppointment: Partial<AppointmentResponse> = {
			...mockAppointment,
			status: "PENDING",
		};

		render(
			<AppointmentHeader
				appointment={pendingAppointment as AppointmentResponse}
			/>,
		);

		const badge = screen.getByTestId("badge");
		expect(badge).toHaveAttribute("data-variant", "secondary");
		expect(badge).toHaveTextContent("Pendente");
	});
});
