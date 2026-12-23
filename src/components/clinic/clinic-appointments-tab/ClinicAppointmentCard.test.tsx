import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClinicAppointmentCard } from "./ClinicAppointmentCard";

function makeAppt(overrides = {}) {
	return {
		patientName: "João Silva",
		professionalName: "Dra. Ana",
		specialty: "CARDIOLOGY",
		status: "PENDING",
		scheduledAt: "2024-03-15T14:00:00",
		...overrides,
	} as any;
}

describe("ClinicAppointmentCard", () => {
	it("renders patient name", () => {
		render(<ClinicAppointmentCard appt={makeAppt()} />);
		expect(screen.getByText("João Silva")).toBeInTheDocument();
	});

	it("renders professional name", () => {
		render(<ClinicAppointmentCard appt={makeAppt()} />);
		expect(screen.getByText(/Dra\. Ana/)).toBeInTheDocument();
	});

	it("renders Paciente fallback when patientName is null", () => {
		render(<ClinicAppointmentCard appt={makeAppt({ patientName: null })} />);
		expect(screen.getByText("Paciente")).toBeInTheDocument();
	});

	it("renders status badge", () => {
		const { container } = render(<ClinicAppointmentCard appt={makeAppt()} />);
		expect(container.textContent).toMatch(/Pendente|Aguardando/i);
	});
});
