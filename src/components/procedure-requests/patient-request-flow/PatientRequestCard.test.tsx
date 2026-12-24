import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/procedure-requests/hooks", () => ({
	useCancelProcedureRequest: () => ({
		mutateAsync: vi.fn().mockResolvedValue(undefined),
		isPending: false,
	}),
}));

vi.mock("@/components/procedure-requests/status-badge", () => ({
	StatusBadge: ({ status }: { status: string }) => (
		<div data-testid="status-badge">{status}</div>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
	CardDescription: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-description">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-title">{children}</div>
	),
}));

vi.mock("./PatientRequestActions", () => ({
	PatientRequestActions: ({
		requestId: _requestId,
		serviceName: _serviceName,
		canSchedule: _canSchedule,
		canCancel: _canCancel,
		canceling: _canceling,
		onCancel: _onCancel,
	}: {
		requestId: string;
		serviceName: string;
		canSchedule: boolean;
		canCancel: boolean;
		canceling: boolean;
		onCancel: () => void;
	}) => (
		<div data-testid="patient-request-actions">Patient Request Actions</div>
	),
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value.toFixed(2)}`,
}));

import { PatientRequestCard } from "./PatientRequestCard";

const mockRequest = {
	id: "req-1",
	serviceName: "Consulta Geral",
	professionalName: "Dr. João",
	professionalId: "prof-1",
	status: "PENDING" as const,
	servicePrice: 150.0,
	serviceDurationMinutes: 30,
	notes: "Primeira consulta",
};

describe("PatientRequestCard", () => {
	it("renders card with request information", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
		expect(screen.getByTestId("card-header")).toBeInTheDocument();
		expect(screen.getByTestId("card-content")).toBeInTheDocument();
	});

	it("displays service name as title", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByText("Consulta Geral")).toBeInTheDocument();
	});

	it("displays professional name in description", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByText("Profissional: Dr. João")).toBeInTheDocument();
	});

	it("displays status badge", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByTestId("status-badge")).toBeInTheDocument();
		expect(screen.getByText("PENDING")).toBeInTheDocument();
	});

	it("displays formatted service price", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByText("R$ 150.00")).toBeInTheDocument();
	});

	it("displays service duration", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByText("30 min")).toBeInTheDocument();
	});

	it("displays request notes when provided", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByText("Primeira consulta")).toBeInTheDocument();
	});

	it("hides notes when not provided", () => {
		const requestWithoutNotes = { ...mockRequest, notes: undefined };
		const { container } = render(
			<PatientRequestCard request={requestWithoutNotes} />,
		);
		expect(container.textContent).not.toContain("Primeira consulta");
	});

	it("renders PatientRequestActions component", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByTestId("patient-request-actions")).toBeInTheDocument();
	});

	it("displays professional ID when professional name is not available", () => {
		const requestWithoutName = {
			...mockRequest,
			professionalName: null,
		};
		render(<PatientRequestCard request={requestWithoutName} />);
		expect(screen.getByText("Profissional: prof-1")).toBeInTheDocument();
	});

	it("renders card with all required sections", () => {
		render(<PatientRequestCard request={mockRequest} />);
		expect(screen.getByTestId("card-title")).toBeInTheDocument();
		expect(screen.getByTestId("card-description")).toBeInTheDocument();
	});
});
