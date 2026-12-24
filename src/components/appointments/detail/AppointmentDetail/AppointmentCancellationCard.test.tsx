import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	XCircle: () => null,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="card" className={className}>
			{children}
		</div>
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

import { AppointmentCancellationCard } from "./AppointmentCancellationCard";

describe("AppointmentCancellationCard", () => {
	it("renders the cancellation title", () => {
		render(<AppointmentCancellationCard reason="Profissional cancelou" />);
		expect(screen.getByText("Motivo do cancelamento")).toBeInTheDocument();
	});

	it("displays the cancellation reason", () => {
		render(<AppointmentCancellationCard reason="Paciente não compareceu" />);
		expect(screen.getByText("Paciente não compareceu")).toBeInTheDocument();
	});

	it("renders card with destructive styling", () => {
		render(<AppointmentCancellationCard reason="Teste" />);
		const card = screen.getByTestId("card");
		expect(card.className).toContain("border-destructive/30");
		expect(card.className).toContain("bg-destructive/5");
	});

	it("renders card header and content", () => {
		render(<AppointmentCancellationCard reason="Motivo teste" />);
		expect(screen.getByTestId("card-header")).toBeInTheDocument();
		expect(screen.getByTestId("card-content")).toBeInTheDocument();
	});

	it("displays different cancellation reasons", () => {
		const { rerender } = render(
			<AppointmentCancellationCard reason="Primeira razão" />,
		);
		expect(screen.getByText("Primeira razão")).toBeInTheDocument();

		rerender(<AppointmentCancellationCard reason="Segunda razão" />);
		expect(screen.getByText("Segunda razão")).toBeInTheDocument();
	});
});
