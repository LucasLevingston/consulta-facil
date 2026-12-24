import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockGetMyProcedureRequests = vi.hoisted(() => vi.fn());
const mockGetApplicationStatus = vi.hoisted(() => vi.fn());

vi.mock("@/components/procedure-requests/hooks", () => ({
	useGetMyProcedureRequests: mockGetMyProcedureRequests,
}));

vi.mock("@/components/professionals/hooks", () => ({
	useApplicationStatus: mockGetApplicationStatus,
}));

vi.mock("./ProfessionalView", () => ({
	ProfessionalView: ({
		requests,
		professionalId,
	}: {
		requests: unknown;
		professionalId: string;
	}) => (
		<div data-testid="professional-view" data-id={professionalId}>
			{JSON.stringify(requests)}
		</div>
	),
}));

import { ProfessionalRequestsView } from "./ProfessionalRequestsView";

describe("ProfessionalRequestsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renderiza ProfessionalView component", () => {
		mockGetMyProcedureRequests.mockReturnValue({
			data: [],
		});
		mockGetApplicationStatus.mockReturnValue({
			data: { id: "prof-1" },
		});

		render(<ProfessionalRequestsView />);
		expect(screen.getByTestId("professional-view")).toBeInTheDocument();
	});

	it("passa dados de requests para ProfessionalView", () => {
		const mockRequests = [{ id: "req-1", title: "Request 1" }];
		mockGetMyProcedureRequests.mockReturnValue({
			data: mockRequests,
		});
		mockGetApplicationStatus.mockReturnValue({
			data: { id: "prof-1" },
		});

		render(<ProfessionalRequestsView />);
		expect(screen.getByTestId("professional-view")).toHaveTextContent("req-1");
	});

	it("passa professional id para ProfessionalView", () => {
		mockGetMyProcedureRequests.mockReturnValue({
			data: [],
		});
		mockGetApplicationStatus.mockReturnValue({
			data: { id: "prof-123" },
		});

		render(<ProfessionalRequestsView />);
		expect(screen.getByTestId("professional-view")).toHaveAttribute(
			"data-id",
			"prof-123",
		);
	});

	it("chama useGetMyProcedureRequests hook", () => {
		mockGetMyProcedureRequests.mockReturnValue({
			data: [],
		});
		mockGetApplicationStatus.mockReturnValue({
			data: { id: "prof-1" },
		});

		render(<ProfessionalRequestsView />);
		expect(mockGetMyProcedureRequests).toHaveBeenCalled();
	});

	it("chama useApplicationStatus hook", () => {
		mockGetMyProcedureRequests.mockReturnValue({
			data: [],
		});
		mockGetApplicationStatus.mockReturnValue({
			data: { id: "prof-1" },
		});

		render(<ProfessionalRequestsView />);
		expect(mockGetApplicationStatus).toHaveBeenCalled();
	});

	it("passa empty string quando profile id é undefined", () => {
		mockGetMyProcedureRequests.mockReturnValue({
			data: [],
		});
		mockGetApplicationStatus.mockReturnValue({
			data: undefined,
		});

		render(<ProfessionalRequestsView />);
		expect(screen.getByTestId("professional-view")).toHaveAttribute(
			"data-id",
			"",
		);
	});

	it("renderiza com múltiplas requests", () => {
		const mockRequests = [
			{ id: "req-1", title: "Request 1" },
			{ id: "req-2", title: "Request 2" },
			{ id: "req-3", title: "Request 3" },
		];
		mockGetMyProcedureRequests.mockReturnValue({
			data: mockRequests,
		});
		mockGetApplicationStatus.mockReturnValue({
			data: { id: "prof-1" },
		});

		render(<ProfessionalRequestsView />);
		const view = screen.getByTestId("professional-view");
		expect(view).toHaveTextContent("req-1");
		expect(view).toHaveTextContent("req-2");
		expect(view).toHaveTextContent("req-3");
	});

	it("renderiza com null profile data", () => {
		mockGetMyProcedureRequests.mockReturnValue({
			data: null,
		});
		mockGetApplicationStatus.mockReturnValue({
			data: null,
		});

		render(<ProfessionalRequestsView />);
		expect(screen.getByTestId("professional-view")).toBeInTheDocument();
	});

	it("passa correct props structure ao ProfessionalView", () => {
		const mockRequests = [{ id: "req-1" }];
		mockGetMyProcedureRequests.mockReturnValue({
			data: mockRequests,
		});
		mockGetApplicationStatus.mockReturnValue({
			data: { id: "prof-1" },
		});

		render(<ProfessionalRequestsView />);
		const view = screen.getByTestId("professional-view");
		expect(view).toHaveAttribute("data-id", "prof-1");
		expect(view).toHaveTextContent("req-1");
	});
});
