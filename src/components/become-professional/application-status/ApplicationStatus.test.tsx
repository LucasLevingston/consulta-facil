import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const { useApplicationStatusMock } = vi.hoisted(() => ({
	useApplicationStatusMock: vi.fn(() => ({ data: null })),
}));

vi.mock("@/components/professionals/hooks", () => ({
	useApplicationStatus: useApplicationStatusMock,
}));

vi.mock("../become-professional-form", () => ({
	BecomeProfessionalForm: vi.fn(() => <div data-testid="become-form" />),
}));

vi.mock("@/utils/constants/profession-specialties", () => ({
	SPECIALTY_LABELS: {
		CARDIOLOGIA: "Cardiologia",
		DERMATOLOGIA: "Dermatologia",
	},
}));

vi.mock("@/utils/constants/professional-types", () => ({
	PROFESSIONAL_TYPE_LABELS: {
		DOCTOR: "Médico",
		NURSE: "Enfermeiro",
	},
}));

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => (
		<a href={href} data-testid={`link-${href}`}>
			{children}
		</a>
	),
}));

import { ApplicationStatus } from "./ApplicationStatus";

describe("ApplicationStatus", () => {
	it("shows BecomeProfessionalForm when data is null", () => {
		useApplicationStatusMock.mockReturnValue({ data: null });
		render(<ApplicationStatus />);
		expect(screen.getByTestId("become-form")).toBeInTheDocument();
	});

	it("shows Cadastro aprovado for ACTIVE status", () => {
		useApplicationStatusMock.mockReturnValue({
			data: {
				id: "app-1",
				status: "ACTIVE",
				specialty: "CARDIOLOGIA",
				createdAt: "2026-01-01",
			},
		});
		render(<ApplicationStatus />);
		expect(screen.getByText("Cadastro aprovado")).toBeInTheDocument();
	});

	it("renders Ir ao painel link for ACTIVE status", () => {
		useApplicationStatusMock.mockReturnValue({
			data: {
				id: "app-1",
				status: "ACTIVE",
				specialty: "CARDIOLOGIA",
				createdAt: "2026-01-01",
			},
		});
		render(<ApplicationStatus />);
		expect(screen.getByText("Ir ao painel")).toBeInTheDocument();
	});

	it("shows Cadastro em análise for PENDING_REVIEW status", () => {
		useApplicationStatusMock.mockReturnValue({
			data: {
				id: "app-1",
				status: "PENDING_REVIEW",
				specialty: "CARDIOLOGIA",
				createdAt: "2026-01-01",
			},
		});
		render(<ApplicationStatus />);
		expect(screen.getByText("Cadastro em análise")).toBeInTheDocument();
	});

	it("displays specialty label for PENDING_REVIEW status", () => {
		useApplicationStatusMock.mockReturnValue({
			data: {
				id: "app-1",
				status: "PENDING_REVIEW",
				specialty: "CARDIOLOGIA",
				profession: "DOCTOR",
				createdAt: "2026-01-01",
			},
		});
		render(<ApplicationStatus />);
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
	});

	it("shows Cadastro não aprovado for REJECTED status", () => {
		useApplicationStatusMock.mockReturnValue({
			data: {
				id: "app-1",
				status: "REJECTED",
				specialty: "DERMATOLOGIA",
				createdAt: "2026-01-01",
			},
		});
		render(<ApplicationStatus />);
		expect(screen.getByText("Cadastro não aprovado")).toBeInTheDocument();
	});
});
