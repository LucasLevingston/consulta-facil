import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ProfessionalResponse } from "@/features/professionals";

vi.mock("sonner", () => ({
	toast: { success: vi.fn(), error: vi.fn() },
}));
vi.mock("@/components/professionals/hooks", () => ({
	usePendingApplicationsList: vi.fn(),
}));
vi.mock(
	"@/components/admin/pending-application-card/use-approve-application",
	() => ({
		useApproveApplication: vi.fn(() => ({
			mutateAsync: vi.fn(),
			isPending: false,
		})),
	}),
);
vi.mock(
	"@/components/admin/pending-application-card/use-reject-application",
	() => ({
		useRejectApplication: vi.fn(() => ({
			mutateAsync: vi.fn(),
			isPending: false,
		})),
	}),
);

import { usePendingApplicationsList } from "@/components/professionals/hooks";
import { PendingApplicationsContent } from "./PendingApplicationsContent";

const mockUsePendingApplicationsList = vi.mocked(usePendingApplicationsList);

function makeProfessional(
	overrides: Partial<ProfessionalResponse> = {},
): ProfessionalResponse {
	return {
		id: "prof-1",
		name: "Dra. Ana",
		email: "ana@example.com",
		specialty: "DERMATOLOGIA",
		imageUrl: null,
		...overrides,
	} as ProfessionalResponse;
}

describe("PendingApplicationsContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("mostra mensagem de lista vazia quando não há solicitações pendentes", () => {
		mockUsePendingApplicationsList.mockReturnValue({
			data: [],
		} as never);

		render(<PendingApplicationsContent />);

		expect(
			screen.getByText("Nenhuma solicitação pendente"),
		).toBeInTheDocument();
	});

	it("renderiza um card por solicitação pendente", () => {
		mockUsePendingApplicationsList.mockReturnValue({
			data: [
				makeProfessional({ id: "p1", name: "Dra. Ana" }),
				makeProfessional({ id: "p2", name: "Dr. Bruno" }),
			],
		} as never);

		render(<PendingApplicationsContent />);

		expect(screen.getByText("Dra. Ana")).toBeInTheDocument();
		expect(screen.getByText("Dr. Bruno")).toBeInTheDocument();
	});

	it("busca todas as solicitações pendentes, sem limite de 50", () => {
		mockUsePendingApplicationsList.mockReturnValue({
			data: [],
		} as never);

		render(<PendingApplicationsContent />);

		expect(mockUsePendingApplicationsList).toHaveBeenCalledWith();
	});
});
