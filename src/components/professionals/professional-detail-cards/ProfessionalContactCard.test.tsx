import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	FileCheck: () => null,
	Mail: () => null,
	Phone: () => null,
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

vi.mock("./ProfessionalInfoRow", () => ({
	ProfessionalInfoRow: ({ label, value }: { label: string; value: string }) => (
		<div data-testid="info-row">
			{label}: {value}
		</div>
	),
}));

import type { ProfessionalResponse } from "@/features/professionals";
import { ProfessionalContactCard } from "./ProfessionalContactCard";

describe("ProfessionalContactCard", () => {
	const baseProfessional: ProfessionalResponse = {
		id: "prof-1",
		name: "Dr. João Silva",
		email: "joao@example.com",
		phone: "(11) 98765-4321",
		licenseNumber: "123456/SP",
		bio: "Médico especialista em cardiologia",
		userId: "user-1",
		specializations: [],
		certificates: [],
		rating: 4.5,
		reviewsCount: 10,
		imageUrl: null,
		availableSchedule: null,
		isActive: true,
		createdAt: "2024-01-01T00:00:00Z",
		updatedAt: "2024-01-01T00:00:00Z",
	};

	it("renders contact information card header", () => {
		render(<ProfessionalContactCard professional={baseProfessional} />);
		expect(screen.getByText("Informações de contato")).toBeInTheDocument();
	});

	it("renders email when present", () => {
		render(<ProfessionalContactCard professional={baseProfessional} />);
		expect(screen.getByText(/E-mail.*joao@example.com/)).toBeInTheDocument();
	});

	it("renders phone when present", () => {
		render(<ProfessionalContactCard professional={baseProfessional} />);
		expect(screen.getByText(/Telefone.*\(11\) 98765-4321/)).toBeInTheDocument();
	});

	it("renders license number when present", () => {
		render(<ProfessionalContactCard professional={baseProfessional} />);
		expect(
			screen.getByText(/Registro profissional.*123456\/SP/),
		).toBeInTheDocument();
	});

	it("renders bio section when bio is present", () => {
		render(<ProfessionalContactCard professional={baseProfessional} />);
		expect(screen.getByText("Sobre")).toBeInTheDocument();
		expect(
			screen.getByText("Médico especialista em cardiologia"),
		).toBeInTheDocument();
	});

	it("does not render bio section when bio is not present", () => {
		const professionalNoBio: ProfessionalResponse = {
			...baseProfessional,
			bio: null,
		};
		render(<ProfessionalContactCard professional={professionalNoBio} />);
		expect(screen.queryByText("Sobre")).not.toBeInTheDocument();
	});
});
