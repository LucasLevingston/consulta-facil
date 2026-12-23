import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PatientsGrid } from "./PatientsGrid";

function makePatient(overrides = {}) {
	return {
		id: "1",
		name: "João Silva",
		totalAppointments: 3,
		lastAppointment: "2024-03-15T00:00:00",
		...overrides,
	} as any;
}

describe("PatientsGrid", () => {
	it("renders empty state when no patients", () => {
		render(<PatientsGrid patients={[]} />);
		expect(screen.getByText("Nenhum paciente encontrado.")).toBeInTheDocument();
	});

	it("renders patient name", () => {
		render(<PatientsGrid patients={[makePatient()]} />);
		expect(screen.getByText("João Silva")).toBeInTheDocument();
	});

	it("renders consultation count with plural", () => {
		render(<PatientsGrid patients={[makePatient({ totalAppointments: 3 })]} />);
		expect(screen.getByText(/3.*consultas/)).toBeInTheDocument();
	});

	it("renders singular consulta for 1 appointment", () => {
		render(<PatientsGrid patients={[makePatient({ totalAppointments: 1 })]} />);
		expect(screen.getByText(/1.*consulta/)).toBeInTheDocument();
	});

	it("renders Ver perfil link", () => {
		render(<PatientsGrid patients={[makePatient({ id: "abc" })]} />);
		expect(screen.getByRole("link", { name: /Ver perfil/i })).toHaveAttribute(
			"href",
			"/dashboard/patients/abc",
		);
	});
});
