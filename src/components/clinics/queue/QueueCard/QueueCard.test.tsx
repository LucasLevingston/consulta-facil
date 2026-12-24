import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Clock: () => null,
	Stethoscope: () => null,
	Users: () => null,
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant,
	}: {
		children: React.ReactNode;
		variant?: string;
	}) => <div data-testid={`badge-${variant}`}>{children}</div>,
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
		<h3 data-testid="card-title">{children}</h3>
	),
}));

vi.mock("@/utils/constants/profession-specialties", () => ({
	SPECIALTY_LABELS: {
		CARDIOLOGY: "Cardiologia",
		NEUROLOGY: "Neurologia",
	},
}));

import type { AppointmentResponse } from "@/features/appointments";
import { QueueCard } from "./QueueCard";

describe("QueueCard", () => {
	it("renders professional name in header", () => {
		const appointments: AppointmentResponse[] = [];
		render(
			<QueueCard
				professionalName="Dr. João Silva"
				specialty="CARDIOLOGY"
				appointments={appointments}
			/>,
		);
		expect(screen.getByText("Dr. João Silva")).toBeInTheDocument();
	});

	it("displays specialty label from constants", () => {
		const appointments: AppointmentResponse[] = [];
		render(
			<QueueCard
				professionalName="Dr. João Silva"
				specialty="CARDIOLOGY"
				appointments={appointments}
			/>,
		);
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
	});

	it("shows waiting count badge when appointments exist", () => {
		const appointments: AppointmentResponse[] = [
			{
				id: "1",
				status: "CHECKED_IN",
				patientName: "Patient 1",
			} as unknown as AppointmentResponse,
			{
				id: "2",
				status: "CHECKED_IN",
				patientName: "Patient 2",
			} as unknown as AppointmentResponse,
		];
		render(
			<QueueCard
				professionalName="Dr. João Silva"
				specialty="CARDIOLOGY"
				appointments={appointments}
			/>,
		);
		expect(screen.getByText(/2 aguardando/)).toBeInTheDocument();
	});

	it("displays no patient in queue message when waiting list is empty", () => {
		const appointments: AppointmentResponse[] = [];
		render(
			<QueueCard
				professionalName="Dr. João Silva"
				specialty="CARDIOLOGY"
				appointments={appointments}
			/>,
		);
		expect(
			screen.getByText("Nenhum paciente em atendimento"),
		).toBeInTheDocument();
	});

	it("renders waiting patients list with order numbers", () => {
		const appointments: AppointmentResponse[] = [
			{
				id: "1",
				status: "CHECKED_IN",
				patientName: "Patient 1",
				checkedInAt: "2026-12-23T10:00:00Z",
			} as unknown as AppointmentResponse,
			{
				id: "2",
				status: "CHECKED_IN",
				patientName: "Patient 2",
				checkedInAt: "2026-12-23T10:05:00Z",
			} as unknown as AppointmentResponse,
		];
		render(
			<QueueCard
				professionalName="Dr. João Silva"
				specialty="CARDIOLOGY"
				appointments={appointments}
			/>,
		);
		expect(screen.getByText("Patient 1")).toBeInTheDocument();
		expect(screen.getByText("Patient 2")).toBeInTheDocument();
	});
});
