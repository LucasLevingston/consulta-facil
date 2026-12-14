import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/professionals/hooks", () => ({
	useApplicationStatus: vi.fn(),
}));
vi.mock("../become-professional-form", () => ({
	BecomeProfessionalForm: () => <div>BecomeProfessionalForm</div>,
}));
vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
	}) => <a href={href}>{children}</a>,
}));

import { useApplicationStatus } from "@/components/professionals/hooks";
import { ApplicationStatus } from "./ApplicationStatus";

const mockUseApplicationStatus = vi.mocked(useApplicationStatus);

beforeEach(() => {
	vi.clearAllMocks();
});

describe("ApplicationStatus", () => {
	it("renderiza o formulário de candidatura quando não há dados (404)", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: null,
		} as never);
		render(<ApplicationStatus />);
		expect(screen.getByText("BecomeProfessionalForm")).toBeInTheDocument();
	});

	it("renderiza o formulário de candidatura quando data é undefined", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: undefined,
		} as never);
		render(<ApplicationStatus />);
		expect(screen.getByText("BecomeProfessionalForm")).toBeInTheDocument();
	});

	it("mostra o estado 'Cadastro em análise' quando o status é PENDING_REVIEW", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: {
				status: "PENDING_REVIEW",
				profession: "MEDICO",
				specialty: "CARDIOLOGIA",
			},
		} as never);
		render(<ApplicationStatus />);
		expect(screen.getByText("Cadastro em análise")).toBeInTheDocument();
		expect(screen.getByText("Médico")).toBeInTheDocument();
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
		expect(screen.getByText("Voltar ao início")).toBeInTheDocument();
	});

	it("não mostra o bloco de profissão quando profession não é informada em PENDING_REVIEW", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: { status: "PENDING_REVIEW", specialty: "CARDIOLOGIA" },
		} as never);
		render(<ApplicationStatus />);
		expect(screen.queryByText("Profissão")).not.toBeInTheDocument();
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
	});

	it("mostra o estado 'Cadastro não aprovado' quando o status é REJECTED", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: {
				status: "REJECTED",
				profession: "DENTISTA",
				specialty: "ORTODONTIA",
			},
		} as never);
		render(<ApplicationStatus />);
		expect(screen.getByText("Cadastro não aprovado")).toBeInTheDocument();
		expect(screen.getByText("Voltar ao início")).toBeInTheDocument();
	});

	it("mostra o estado 'Cadastro aprovado' quando o status é ACTIVE", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: {
				status: "ACTIVE",
				profession: "MEDICO",
				specialty: "CARDIOLOGIA",
			},
		} as never);
		render(<ApplicationStatus />);
		expect(screen.getByText("Cadastro aprovado")).toBeInTheDocument();
		expect(screen.getByText("Ir ao painel")).toBeInTheDocument();
	});

	it("renderiza o formulário de candidatura para status desconhecido", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: {
				status: "UNKNOWN_STATUS",
				profession: "MEDICO",
				specialty: "CARDIOLOGIA",
			},
		} as never);
		render(<ApplicationStatus />);
		expect(screen.getByText("BecomeProfessionalForm")).toBeInTheDocument();
	});
});
