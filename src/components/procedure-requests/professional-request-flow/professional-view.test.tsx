import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/procedure-requests/hooks", () => ({
	useGetMyProcedureRequests: vi.fn(),
}));
vi.mock("@/components/professionals/hooks", () => ({
	useApplicationStatus: vi.fn(),
}));
vi.mock("./ProfessionalRequestCard", () => ({
	ProfessionalRequestCard: ({ request }: { request: { id: string } }) => (
		<div>card-profissional-{request.id}</div>
	),
}));
vi.mock("./CreateProcedureRequestForm", () => ({
	CreateProcedureRequestForm: () => <div>form-criar-solicitacao</div>,
}));

import { useGetMyProcedureRequests } from "@/components/procedure-requests/hooks";
import { useApplicationStatus } from "@/components/professionals/hooks";
import { ProfessionalRequestsView } from "./ProfessionalRequestsView";
import { ProfessionalView } from "./ProfessionalView";

const requests = [
	{ id: "r-1", serviceName: "Ultrassom" },
	{ id: "r-2", serviceName: "Raio-X" },
];

describe("ProfessionalView", () => {
	it("mostra estado vazio quando não há solicitações", () => {
		render(<ProfessionalView requests={[]} professionalId="prof-1" />);
		expect(
			screen.getByText("Nenhuma solicitação criada ainda."),
		).toBeInTheDocument();
	});

	it("renderiza um card por solicitação quando há dados", () => {
		render(
			<ProfessionalView requests={requests as never} professionalId="prof-1" />,
		);
		expect(screen.getByText("card-profissional-r-1")).toBeInTheDocument();
		expect(screen.getByText("card-profissional-r-2")).toBeInTheDocument();
	});

	it("renderiza botão de nova solicitação", () => {
		render(<ProfessionalView requests={[]} professionalId="prof-1" />);
		expect(screen.getByText("Nova solicitação")).toBeInTheDocument();
	});
});

describe("ProfessionalRequestsView", () => {
	beforeEach(() => {
		vi.mocked(useGetMyProcedureRequests).mockReturnValue({
			data: requests,
		} as never);
	});

	it("renderiza ProfessionalView repassando o professionalId do perfil", () => {
		vi.mocked(useApplicationStatus).mockReturnValue({
			data: { id: "prof-1" },
		} as never);
		render(<ProfessionalRequestsView />);
		expect(screen.getByText("card-profissional-r-1")).toBeInTheDocument();
	});

	it("usa string vazia como professionalId quando perfil não tem dados", () => {
		vi.mocked(useGetMyProcedureRequests).mockReturnValue({
			data: [],
		} as never);
		vi.mocked(useApplicationStatus).mockReturnValue({
			data: undefined,
		} as never);
		render(<ProfessionalRequestsView />);
		expect(
			screen.getByText("Nenhuma solicitação criada ainda."),
		).toBeInTheDocument();
	});
});
