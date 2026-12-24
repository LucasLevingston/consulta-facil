import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppointmentCancellationCard } from "./AppointmentCancellationCard";

vi.mock("lucide-react", () => ({
	XCircle: ({ className }: { className?: string }) => (
		<div className={className} data-testid="x-circle-icon" />
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children, className }: { children: string; className?: string }) => (
		<div className={className}>{children}</div>
	),
	CardHeader: ({ children }: { children: string }) => <div>{children}</div>,
	CardTitle: ({
		children,
		className,
	}: {
		children: string;
		className?: string;
	}) => <h2 className={className}>{children}</h2>,
	CardContent: ({ children }: { children: string }) => <div>{children}</div>,
}));

describe("AppointmentCancellationCard", () => {
	it("renders cancellation reason heading", () => {
		render(<AppointmentCancellationCard reason="Profissional indisponível" />);
		expect(screen.getByText("Motivo do cancelamento")).toBeInTheDocument();
	});

	it("renders the cancellation reason", () => {
		const reason = "Paciente solicitou cancelamento";
		render(<AppointmentCancellationCard reason={reason} />);
		expect(screen.getByText(reason)).toBeInTheDocument();
	});

	it("renders icon", () => {
		render(<AppointmentCancellationCard reason="Some reason" />);
		expect(screen.getByTestId("x-circle-icon")).toBeInTheDocument();
	});

	it("renders different cancellation reasons", () => {
		const { rerender } = render(
			<AppointmentCancellationCard reason="Razão 1" />,
		);
		expect(screen.getByText("Razão 1")).toBeInTheDocument();

		rerender(<AppointmentCancellationCard reason="Razão 2" />);
		expect(screen.getByText("Razão 2")).toBeInTheDocument();
		expect(screen.queryByText("Razão 1")).not.toBeInTheDocument();
	});

	it("renders long cancellation reasons", () => {
		const longReason =
			"Consulta cancelada pelo profissional devido a impossibilidade de comparecimento na data e horário agendados.";
		render(<AppointmentCancellationCard reason={longReason} />);
		expect(screen.getByText(longReason)).toBeInTheDocument();
	});

	it("renders empty cancellation reason", () => {
		render(<AppointmentCancellationCard reason="" />);
		expect(screen.getByText("Motivo do cancelamento")).toBeInTheDocument();
	});
});
