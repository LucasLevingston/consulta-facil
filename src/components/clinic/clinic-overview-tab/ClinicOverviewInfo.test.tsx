import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	MapPin: () => <div data-testid="mappin-icon" />,
	Phone: () => <div data-testid="phone-icon" />,
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant,
	}: {
		children: React.ReactNode;
		variant?: string;
	}) => <span data-variant={variant}>{children}</span>,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h3>{children}</h3>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

import type { ClinicResponse } from "@/features/clinics";
import { ClinicOverviewInfo } from "./ClinicOverviewInfo";

describe("ClinicOverviewInfo", () => {
	it("renders card with clinic title", () => {
		const clinic: ClinicResponse = {
			id: "clinic-1",
			name: "Test Clinic",
			description: "A test clinic",
			address: "123 Main St",
			city: "São Paulo",
			state: "SP",
			zipCode: "01310-100",
			phone: "(11) 3000-0000",
			website: null,
			createdAt: "2026-01-01T00:00:00Z",
			updatedAt: "2026-01-01T00:00:00Z",
		};

		render(<ClinicOverviewInfo clinic={clinic} specialties={[]} />);
		expect(screen.getByText("Informações da clínica")).toBeInTheDocument();
	});

	it("renders clinic description when provided", () => {
		const clinic: ClinicResponse = {
			id: "clinic-1",
			name: "Test Clinic",
			description: "Professional clinic with modern facilities",
			address: "123 Main St",
			city: "São Paulo",
			state: "SP",
			zipCode: "01310-100",
			phone: "(11) 3000-0000",
			website: null,
			createdAt: "2026-01-01T00:00:00Z",
			updatedAt: "2026-01-01T00:00:00Z",
		};

		render(<ClinicOverviewInfo clinic={clinic} specialties={[]} />);
		expect(
			screen.getByText("Professional clinic with modern facilities"),
		).toBeInTheDocument();
	});

	it("renders address with city, state and zipcode", () => {
		const clinic: ClinicResponse = {
			id: "clinic-1",
			name: "Test Clinic",
			description: null,
			address: "456 Oak Ave",
			city: "Rio de Janeiro",
			state: "RJ",
			zipCode: "20040-020",
			phone: "(21) 2000-0000",
			website: null,
			createdAt: "2026-01-01T00:00:00Z",
			updatedAt: "2026-01-01T00:00:00Z",
		};

		render(<ClinicOverviewInfo clinic={clinic} specialties={[]} />);
		expect(screen.getByText("Endereço")).toBeInTheDocument();
		expect(screen.getByText("456 Oak Ave")).toBeInTheDocument();
		expect(
			screen.getByText(/Rio de Janeiro, RJ — 20040-020/),
		).toBeInTheDocument();
	});

	it("renders phone information when available", () => {
		const clinic: ClinicResponse = {
			id: "clinic-1",
			name: "Test Clinic",
			description: null,
			address: null,
			city: null,
			state: null,
			zipCode: null,
			phone: "(85) 9999-8888",
			website: null,
			createdAt: "2026-01-01T00:00:00Z",
			updatedAt: "2026-01-01T00:00:00Z",
		};

		render(<ClinicOverviewInfo clinic={clinic} specialties={[]} />);
		expect(screen.getByText("Telefone")).toBeInTheDocument();
		expect(screen.getByText("(85) 9999-8888")).toBeInTheDocument();
	});

	it("renders specialty badges when specialties provided", () => {
		const clinic: ClinicResponse = {
			id: "clinic-1",
			name: "Test Clinic",
			description: null,
			address: null,
			city: null,
			state: null,
			zipCode: null,
			phone: null,
			website: null,
			createdAt: "2026-01-01T00:00:00Z",
			updatedAt: "2026-01-01T00:00:00Z",
		};
		const specialties = ["Cardiologia", "Ortopedia", "Neurologia"];

		render(<ClinicOverviewInfo clinic={clinic} specialties={specialties} />);
		expect(screen.getByText("Especialidades disponíveis")).toBeInTheDocument();
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
		expect(screen.getByText("Ortopedia")).toBeInTheDocument();
		expect(screen.getByText("Neurologia")).toBeInTheDocument();
	});
});
