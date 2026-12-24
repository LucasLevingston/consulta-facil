import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<form>{children}</form>
	),
	FormField: ({
		render,
	}: {
		render: (arg: {
			field: { value: string; onChange: () => void };
		}) => React.ReactNode;
	}) =>
		render({
			field: { value: "", onChange: vi.fn() },
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));
vi.mock("@/components/ui/textarea", () => ({
	Textarea: vi.fn(
		(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
			<textarea {...props} />
		),
	),
}));
vi.mock("./steps/PaymentStep", () => ({
	PaymentStep: vi.fn(() => <div data-testid="payment-step" />),
}));

import { AppointmentCancelStep } from "./AppointmentCancelStep";

describe("AppointmentCancelStep", () => {
	const mockOnSubmit = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders 'Motivo do cancelamento' label", () => {
		const hook = {
			form: {
				control: {},
				handleSubmit: (_fn: (data: unknown) => void) => () => {},
			},
			onSubmit: mockOnSubmit,
			isPending: false,
			selectedProfessional: null,
		};

		render(<AppointmentCancelStep hook={hook as never} />);
		expect(screen.getByText("Motivo do cancelamento")).toBeInTheDocument();
	});

	it("renders 'Cancelar Consulta' button", () => {
		const hook = {
			form: {
				control: {},
				handleSubmit: (_fn: (data: unknown) => void) => () => {},
			},
			onSubmit: mockOnSubmit,
			isPending: false,
			selectedProfessional: null,
		};

		render(<AppointmentCancelStep hook={hook as never} />);
		expect(
			screen.getByRole("button", { name: "Cancelar Consulta" }),
		).toBeInTheDocument();
	});

	it("disables button when isPending is true", () => {
		const hook = {
			form: {
				control: {},
				handleSubmit: (_fn: (data: unknown) => void) => () => {},
			},
			onSubmit: mockOnSubmit,
			isPending: true,
			selectedProfessional: null,
		};

		render(<AppointmentCancelStep hook={hook as never} />);
		const button = screen.getByRole("button", { name: "Cancelando..." });
		expect(button).toBeDisabled();
	});

	it("does not render PaymentStep when selectedProfessional is null", () => {
		const hook = {
			form: {
				control: {},
				handleSubmit: (_fn: (data: unknown) => void) => () => {},
			},
			onSubmit: mockOnSubmit,
			isPending: false,
			selectedProfessional: null,
		};

		render(<AppointmentCancelStep hook={hook as never} />);
		expect(screen.queryByTestId("payment-step")).not.toBeInTheDocument();
	});

	it("renders PaymentStep when selectedProfessional is provided", () => {
		const mockProfessional = { id: "prof-123", name: "Dr. Silva" };
		const hook = {
			form: {
				control: {},
				handleSubmit: (_fn: (data: unknown) => void) => () => {},
			},
			onSubmit: mockOnSubmit,
			isPending: false,
			selectedProfessional: mockProfessional,
		};

		render(<AppointmentCancelStep hook={hook as never} />);
		expect(screen.getByTestId("payment-step")).toBeInTheDocument();
	});
});
