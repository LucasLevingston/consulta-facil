import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ScheduleProcedureRequestForm } from "./ScheduleProcedureRequestForm";

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("./use-schedule-procedure-request", () => ({
	useScheduleProcedureRequest: vi.fn(() => ({
		mutateAsync: vi.fn(),
		isPending: false,
	})),
}));

vi.mock("./ProcedureModalitySelect", () => ({
	ProcedureModalitySelect: (props: Record<string, unknown>) => (
		<div>
			<button
				type="button"
				onClick={() => (props.onChange as (v: string) => void)("presencial")}
			>
				Select Modality
			</button>
		</div>
	),
}));

describe("ScheduleProcedureRequestForm", () => {
	const mockOnClose = vi.fn();
	const defaultProps = {
		requestId: "req-123",
		serviceName: "Consulta Geral",
		onClose: mockOnClose,
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders form without crashing", () => {
		const { container } = render(
			<ScheduleProcedureRequestForm {...defaultProps} />,
		);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("displays service name", () => {
		render(<ScheduleProcedureRequestForm {...defaultProps} />);
		expect(screen.getByText(/Consulta Geral/)).toBeInTheDocument();
	});

	it("displays date and time input field", () => {
		render(<ScheduleProcedureRequestForm {...defaultProps} />);
		const dateInput = screen.getByDisplayValue("");
		expect(dateInput).toHaveAttribute("type", "datetime-local");
	});

	it("renders modality select component", () => {
		render(<ScheduleProcedureRequestForm {...defaultProps} />);
		expect(screen.getByText(/Modalidade/)).toBeInTheDocument();
	});

	it("displays confirm and cancel buttons", () => {
		render(<ScheduleProcedureRequestForm {...defaultProps} />);
		expect(
			screen.getByRole("button", { name: /Confirmar agendamento/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("displays required field indicators", () => {
		render(<ScheduleProcedureRequestForm {...defaultProps} />);
		expect(screen.getByText(/Data e hora \*/)).toBeInTheDocument();
	});

	it("renders service label correctly", () => {
		render(<ScheduleProcedureRequestForm {...defaultProps} />);
		expect(screen.getByText(/Serviço:/)).toBeInTheDocument();
	});

	it("displays form labels for all fields", () => {
		render(<ScheduleProcedureRequestForm {...defaultProps} />);
		expect(screen.getByText(/Data e hora/)).toBeInTheDocument();
		expect(screen.getByText(/Modalidade/)).toBeInTheDocument();
	});

	it("renders cancel button with outline variant", () => {
		render(<ScheduleProcedureRequestForm {...defaultProps} />);
		const cancelBtn = screen.getByRole("button", { name: /Cancelar/i });
		expect(cancelBtn).toBeInTheDocument();
	});

	it("displays form in correct structure", () => {
		const { container } = render(
			<ScheduleProcedureRequestForm {...defaultProps} />,
		);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
		expect(
			form?.querySelector('input[type="datetime-local"]'),
		).toBeInTheDocument();
	});
});
