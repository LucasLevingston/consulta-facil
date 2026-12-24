import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Clock: () => <span data-testid="clock-icon">🕐</span>,
	DollarSign: () => <span data-testid="dollar-icon">$</span>,
	X: () => <span data-testid="x-icon">✕</span>,
}));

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

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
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
		<p data-testid="card-description">{children}</p>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h3 data-testid="card-title">{children}</h3>
	),
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value.toFixed(2)}`,
}));

import { ProfessionalRequestCard } from "./ProfessionalRequestCard";

describe("ProfessionalRequestCard", () => {
	const mockRequest = {
		id: "req-123",
		serviceName: "Consulta Geral",
		patientName: "Maria Silva",
		patientId: "pat-456",
		status: "PENDING" as const,
		servicePrice: 150.0,
		serviceDurationMinutes: 30,
		notes: "Paciente com histórico de alergias",
	};

	it("renders card with service name", () => {
		render(<ProfessionalRequestCard request={mockRequest} />);
		expect(screen.getByTestId("card-title")).toHaveTextContent(
			"Consulta Geral",
		);
	});

	it("displays patient name in description", () => {
		render(<ProfessionalRequestCard request={mockRequest} />);
		expect(screen.getByTestId("card-description")).toHaveTextContent(
			"Paciente: Maria Silva",
		);
	});

	it("displays patient ID when patient name is null", () => {
		const request = { ...mockRequest, patientName: null };
		render(<ProfessionalRequestCard request={request} />);
		expect(screen.getByTestId("card-description")).toHaveTextContent(
			"Paciente: pat-456",
		);
	});

	it("renders status badge", () => {
		render(<ProfessionalRequestCard request={mockRequest} />);
		expect(screen.getByTestId("status-badge")).toHaveTextContent("PENDING");
	});

	it("displays service price with BRL format", () => {
		render(<ProfessionalRequestCard request={mockRequest} />);
		expect(screen.getByText("R$ 150.00")).toBeInTheDocument();
	});

	it("displays service duration in minutes", () => {
		render(<ProfessionalRequestCard request={mockRequest} />);
		expect(screen.getByText("30 min")).toBeInTheDocument();
	});

	it("displays notes when present", () => {
		render(<ProfessionalRequestCard request={mockRequest} />);
		expect(
			screen.getByText("Paciente com histórico de alergias"),
		).toBeInTheDocument();
	});

	it("does not display notes when empty", () => {
		const request = { ...mockRequest, notes: null };
		render(<ProfessionalRequestCard request={request} />);
		expect(
			screen.queryByText("Paciente com histórico de alergias"),
		).not.toBeInTheDocument();
	});

	it("shows cancel button when status is PENDING", () => {
		render(<ProfessionalRequestCard request={mockRequest} />);
		expect(
			screen.getByRole("button", { name: /Cancelar/ }),
		).toBeInTheDocument();
	});

	it("shows cancel button when status is SCHEDULED", () => {
		const request = { ...mockRequest, status: "SCHEDULED" as const };
		render(<ProfessionalRequestCard request={request} />);
		expect(
			screen.getByRole("button", { name: /Cancelar/ }),
		).toBeInTheDocument();
	});

	it("hides cancel button when status is COMPLETED", () => {
		const request = { ...mockRequest, status: "COMPLETED" as const };
		render(<ProfessionalRequestCard request={request} />);
		expect(
			screen.queryByRole("button", { name: /Cancelar/ }),
		).not.toBeInTheDocument();
	});

	it("hides cancel button when status is CANCELED", () => {
		const request = { ...mockRequest, status: "CANCELED" as const };
		render(<ProfessionalRequestCard request={request} />);
		expect(
			screen.queryByRole("button", { name: /Cancelar/ }),
		).not.toBeInTheDocument();
	});

	it("displays clock and dollar icons", () => {
		render(<ProfessionalRequestCard request={mockRequest} />);
		expect(screen.getByTestId("clock-icon")).toBeInTheDocument();
		expect(screen.getByTestId("dollar-icon")).toBeInTheDocument();
	});
});
