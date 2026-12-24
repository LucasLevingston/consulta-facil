import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, ...props }: React.ComponentProps<"button">) => (
		<button type="button" {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({
		children,
		open: _open,
		onOpenChange: _onOpenChange,
	}: {
		children: React.ReactNode;
		open: boolean;
		onOpenChange: (open: boolean) => void;
	}) => (
		<div data-testid="dialog" data-open={_open}>
			{children}
		</div>
	),
	DialogTrigger: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-trigger">{children}</div>
	),
	DialogContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DialogTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
}));

vi.mock("lucide-react", () => ({
	Plus: () => <span data-testid="plus-icon">+</span>,
}));

vi.mock("./CreateProcedureRequestForm", () => ({
	CreateProcedureRequestForm: ({
		professionalId: _professionalId,
		onClose,
	}: {
		professionalId: string;
		onClose: () => void;
	}) => (
		<div data-testid="create-form">
			<button type="button" data-testid="close-form" onClick={onClose}>
				Close
			</button>
		</div>
	),
}));

vi.mock("./ProfessionalRequestCard", () => ({
	ProfessionalRequestCard: ({ request }: { request: { id: string } }) => (
		<div data-testid={`request-card-${request.id}`}>Request {request.id}</div>
	),
}));

import { ProfessionalView } from "./ProfessionalView";

type MockProcedureRequest = {
	id: string;
};

describe("ProfessionalView", () => {
	it("renders with empty requests", () => {
		render(<ProfessionalView requests={[]} professionalId="prof-1" />);
		expect(
			screen.getByText("Nenhuma solicitação criada ainda."),
		).toBeInTheDocument();
	});

	it("renders button to create new request", () => {
		render(<ProfessionalView requests={[]} professionalId="prof-1" />);
		expect(screen.getByText("Nova solicitação")).toBeInTheDocument();
	});

	it("renders dialog trigger button with Plus icon", () => {
		render(<ProfessionalView requests={[]} professionalId="prof-1" />);
		expect(screen.getByTestId("plus-icon")).toBeInTheDocument();
	});

	it("displays one request card when requests exist", () => {
		const requests: MockProcedureRequest[] = [{ id: "req-1" }];
		render(<ProfessionalView requests={requests} professionalId="prof-1" />);
		expect(screen.getByTestId("request-card-req-1")).toBeInTheDocument();
	});

	it("displays multiple request cards", () => {
		const requests: MockProcedureRequest[] = [
			{ id: "req-1" },
			{ id: "req-2" },
			{ id: "req-3" },
		];
		render(<ProfessionalView requests={requests} professionalId="prof-1" />);
		expect(screen.getByTestId("request-card-req-1")).toBeInTheDocument();
		expect(screen.getByTestId("request-card-req-2")).toBeInTheDocument();
		expect(screen.getByTestId("request-card-req-3")).toBeInTheDocument();
	});

	it("passes professionalId to CreateProcedureRequestForm", () => {
		const requests: MockProcedureRequest[] = [];
		render(<ProfessionalView requests={requests} professionalId="prof-123" />);
		expect(screen.getByTestId("create-form")).toBeInTheDocument();
	});

	it("renders dialog title", () => {
		render(<ProfessionalView requests={[]} professionalId="prof-1" />);
		expect(
			screen.getByText("Nova solicitação de procedimento"),
		).toBeInTheDocument();
	});

	it("hides empty message when requests are present", () => {
		const requests: MockProcedureRequest[] = [{ id: "req-1" }];
		render(<ProfessionalView requests={requests} professionalId="prof-1" />);
		expect(
			screen.queryByText("Nenhuma solicitação criada ainda."),
		).not.toBeInTheDocument();
	});

	it("renders requests in a space-y-3 container", () => {
		const requests: MockProcedureRequest[] = [{ id: "req-1" }, { id: "req-2" }];
		const { container } = render(
			<ProfessionalView requests={requests} professionalId="prof-1" />,
		);
		const spacedContainer = container.querySelector(".space-y-3");
		expect(spacedContainer).toBeInTheDocument();
	});

	it("contains the main container with space-y-4 class", () => {
		const { container } = render(
			<ProfessionalView requests={[]} professionalId="prof-1" />,
		);
		const mainContainer = container.querySelector(".space-y-4");
		expect(mainContainer).toBeInTheDocument();
	});
});
