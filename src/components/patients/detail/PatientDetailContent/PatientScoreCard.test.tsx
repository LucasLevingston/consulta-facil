import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./PatientScoreStatItem", () => ({
	PatientScoreStatItem: ({
		label,
		value,
	}: {
		label: string;
		value: string;
	}) => (
		<div data-testid="stat-item">
			<span>{label}:</span>
			<span>{value}</span>
		</div>
	),
}));

import type { AppointmentResponse } from "@/features/appointments";
import { PatientScoreCard } from "./PatientScoreCard";

function makeAppointment(
	overrides: Partial<AppointmentResponse> = {},
): AppointmentResponse {
	return {
		id: "apt-1",
		patientId: "pat-1",
		professionalId: "prof-1",
		scheduledAt: "2026-08-01T10:00:00.000Z",
		status: "PENDING",
		...overrides,
	} as AppointmentResponse;
}

describe("PatientScoreCard", () => {
	it("returns null when appointments is empty", () => {
		const { container } = render(<PatientScoreCard appointments={[]} />);

		expect(container.firstChild).toBeNull();
	});

	it("shows 'Score do paciente' title", () => {
		const appointments = [
			makeAppointment({ status: "COMPLETED", paymentStatus: "PAID" }),
		];
		render(<PatientScoreCard appointments={appointments} />);

		expect(screen.getByText("Score do paciente")).toBeInTheDocument();
	});

	it("shows '/ 100' for score when has appointments", () => {
		const appointments = [
			makeAppointment({ status: "COMPLETED", paymentStatus: "PAID" }),
		];
		render(<PatientScoreCard appointments={appointments} />);

		expect(screen.getByText("/ 100")).toBeInTheDocument();
	});

	it("shows 'Comparecimento' label when has completed appointments", () => {
		const appointments = [
			makeAppointment({ status: "COMPLETED", paymentStatus: "PAID" }),
			makeAppointment({ status: "CANCELED", paymentStatus: "PAID" }),
		];
		render(<PatientScoreCard appointments={appointments} />);

		const statItems = screen.getAllByTestId("stat-item");
		const hasComparencimento = statItems.some((item) =>
			item.textContent.includes("Comparecimento"),
		);
		expect(hasComparencimento).toBe(true);
	});

	it("shows 'Pagamentos' label when has PAID appointments", () => {
		const appointments = [
			makeAppointment({ status: "COMPLETED", paymentStatus: "PAID" }),
			makeAppointment({ status: "CANCELED", paymentStatus: "PAID" }),
		];
		render(<PatientScoreCard appointments={appointments} />);

		const statItems = screen.getAllByTestId("stat-item");
		const hasPagamentos = statItems.some((item) =>
			item.textContent.includes("Pagamentos"),
		);
		expect(hasPagamentos).toBe(true);
	});
});
