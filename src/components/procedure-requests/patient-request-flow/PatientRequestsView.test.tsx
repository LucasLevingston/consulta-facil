import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/procedure-requests/hooks", () => ({
	useGetMyProcedureRequests: vi.fn(),
}));

vi.mock("./PatientView", () => ({
	PatientView: ({ requests }: Record<string, unknown>) => (
		<div data-testid="patient-view">
			{Array.isArray(requests) && requests.length > 0 ? (
				<div data-testid="requests-list">
					{(requests as Array<{ id: string }>).map((req) => (
						<div key={req.id} data-testid={`request-${req.id}`}>
							Request {req.id}
						</div>
					))}
				</div>
			) : (
				<div data-testid="no-requests">No requests</div>
			)}
		</div>
	),
}));

import { useGetMyProcedureRequests } from "@/components/procedure-requests/hooks";
import { PatientRequestsView } from "./PatientRequestsView";

const mockUseGetMyProcedureRequests = vi.mocked(useGetMyProcedureRequests);

describe("PatientRequestsView", () => {
	it("renders PatientView component", () => {
		mockUseGetMyProcedureRequests.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);

		render(<PatientRequestsView />);

		expect(screen.getByTestId("patient-view")).toBeInTheDocument();
	});

	it("passes requests data from hook to PatientView", () => {
		const mockRequests = [{ id: "1" }, { id: "2" }];

		mockUseGetMyProcedureRequests.mockReturnValue({
			data: mockRequests,
			isLoading: false,
			error: null,
		} as never);

		render(<PatientRequestsView />);

		expect(screen.getByTestId("requests-list")).toBeInTheDocument();
		expect(screen.getByTestId("request-1")).toBeInTheDocument();
		expect(screen.getByTestId("request-2")).toBeInTheDocument();
	});

	it("renders with empty requests array", () => {
		mockUseGetMyProcedureRequests.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);

		render(<PatientRequestsView />);

		expect(screen.getByTestId("no-requests")).toBeInTheDocument();
	});

	it("renders with undefined data", () => {
		mockUseGetMyProcedureRequests.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);

		render(<PatientRequestsView />);

		expect(screen.getByTestId("patient-view")).toBeInTheDocument();
	});

	it("passes all requests to PatientView", () => {
		const mockRequests = [{ id: "req-1" }, { id: "req-2" }, { id: "req-3" }];

		mockUseGetMyProcedureRequests.mockReturnValue({
			data: mockRequests,
			isLoading: false,
			error: null,
		} as never);

		render(<PatientRequestsView />);

		expect(screen.getByTestId("request-req-1")).toBeInTheDocument();
		expect(screen.getByTestId("request-req-2")).toBeInTheDocument();
		expect(screen.getByTestId("request-req-3")).toBeInTheDocument();
	});

	it("calls useGetMyProcedureRequests hook", () => {
		mockUseGetMyProcedureRequests.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);

		render(<PatientRequestsView />);

		expect(mockUseGetMyProcedureRequests).toHaveBeenCalled();
	});

	it("renders single request correctly", () => {
		const mockRequests = [{ id: "single-req" }];

		mockUseGetMyProcedureRequests.mockReturnValue({
			data: mockRequests,
			isLoading: false,
			error: null,
		} as never);

		render(<PatientRequestsView />);

		expect(screen.getByTestId("request-single-req")).toBeInTheDocument();
		expect(screen.getByText("Request single-req")).toBeInTheDocument();
	});
});
