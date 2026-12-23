import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PatientAppointmentHistory } from "./PatientAppointmentHistory";

function makeAppt(overrides = {}) {
	return {
		id: "1",
		reason: "Consulta de rotina",
		scheduledAt: "2024-03-15T14:00:00",
		professionalName: "Dr. Silva",
		specialty: null,
		status: "COMPLETED",
		...overrides,
	} as any;
}

describe("PatientAppointmentHistory", () => {
	it("renders Histórico de consultas heading", () => {
		render(<PatientAppointmentHistory appointments={[]} />);
		expect(screen.getByText("Histórico de consultas")).toBeInTheDocument();
	});

	it("renders empty state when no appointments", () => {
		render(<PatientAppointmentHistory appointments={[]} />);
		expect(
			screen.getByText("Nenhuma consulta registrada."),
		).toBeInTheDocument();
	});

	it("renders appointment reason", () => {
		render(<PatientAppointmentHistory appointments={[makeAppt()]} />);
		expect(screen.getByText("Consulta de rotina")).toBeInTheDocument();
	});

	it("renders Sem motivo informado when reason is null", () => {
		render(
			<PatientAppointmentHistory appointments={[makeAppt({ reason: null })]} />,
		);
		expect(screen.getByText("Sem motivo informado")).toBeInTheDocument();
	});

	it("renders professional name", () => {
		render(<PatientAppointmentHistory appointments={[makeAppt()]} />);
		expect(screen.getByText(/Dr\. Silva/)).toBeInTheDocument();
	});
});
