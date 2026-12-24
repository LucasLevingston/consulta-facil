import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Briefcase: () => null,
	CalendarDays: () => null,
	Mail: () => null,
	Phone: () => null,
	Shield: () => null,
	User: () => null,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h3>{children}</h3>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: () => <hr data-testid="separator" />,
}));

vi.mock("./PatientDetailInfoRow", () => ({
	PatientDetailInfoRow: ({
		label,
		value,
	}: {
		label: string;
		value: string | null;
	}) => (
		<div data-testid="info-row">
			{label}: {value}
		</div>
	),
}));

import type { PatientProfile } from "@/features/patients";
import { PatientInfoCard } from "./PatientInfoCard";

describe("PatientInfoCard", () => {
	const basePatient: PatientProfile = {
		id: "patient-1",
		name: "Maria Santos",
		email: "maria@example.com",
		phone: "(11) 91234-5678",
		cpf: "12345678900",
		birthDate: "1990-05-15",
		gender: "FEMALE",
		occupation: "Enfermeira",
		userId: "user-1",
		isActive: true,
		createdAt: "2024-01-01T00:00:00Z",
		updatedAt: "2024-01-01T00:00:00Z",
	};

	it("renders personal information card header", () => {
		render(<PatientInfoCard patient={basePatient} />);
		expect(screen.getByText("Informações pessoais")).toBeInTheDocument();
	});

	it("renders email information", () => {
		render(<PatientInfoCard patient={basePatient} />);
		expect(screen.getByText(/E-mail.*maria@example.com/)).toBeInTheDocument();
	});

	it("renders phone information", () => {
		render(<PatientInfoCard patient={basePatient} />);
		expect(screen.getByText(/Telefone.*\(11\) 91234-5678/)).toBeInTheDocument();
	});

	it("renders CPF information", () => {
		render(<PatientInfoCard patient={basePatient} />);
		expect(screen.getByText(/CPF.*12345678900/)).toBeInTheDocument();
	});

	it("renders birth date information", () => {
		render(<PatientInfoCard patient={basePatient} />);
		expect(screen.getByText(/Data de nascimento/)).toBeInTheDocument();
	});

	it("renders gender label (Feminino) for FEMALE", () => {
		render(<PatientInfoCard patient={basePatient} />);
		expect(screen.getByText(/Gênero.*Feminino/)).toBeInTheDocument();
	});
});
