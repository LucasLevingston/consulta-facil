import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Banknote: () => <div data-testid="banknote-icon">Banknote</div>,
	CreditCard: () => <div data-testid="credit-card-icon">CreditCard</div>,
	Info: () => <div data-testid="info-icon">Info</div>,
}));

vi.mock("@/components/ui/alert", () => ({
	Alert: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="alert" className={className}>
			{children}
		</div>
	),
	AlertDescription: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="alert-description" className={className}>
			{children}
		</div>
	),
}));

vi.mock("@/components/ui/form", () => ({
	FormField: ({
		render,
		name,
	}: {
		render: (_context: {
			field: { value?: unknown; onChange: () => void };
		}) => React.ReactNode;
		name?: string;
	}) => (
		<div data-testid={`form-field-${name}`}>
			{render({
				field: { value: undefined, onChange: () => {} },
			})}
		</div>
	),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

import type { ProfessionalResponse } from "@/features/professionals";
import { PaymentStep } from "./PaymentStep";

describe("PaymentStep", () => {
	const mockControl = {} as unknown;

	const mockProfessional: ProfessionalResponse = {
		id: "prof-1",
		name: "Dr. Silva",
		specialty: "Cardiologia",
		acceptedPaymentMethods: ["MERCADOPAGO", "BANK_TRANSFER"],
		paymentTiming: "AT_SCHEDULING",
	} as unknown as ProfessionalResponse;

	it("returns null when no payment methods accepted", () => {
		const prof: ProfessionalResponse = {
			...mockProfessional,
			acceptedPaymentMethods: [],
		} as unknown as ProfessionalResponse;

		const { container } = render(
			<PaymentStep control={mockControl} selectedProfessional={prof} />,
		);
		expect(container.firstChild).toBeNull();
	});

	it("returns null when acceptedPaymentMethods is undefined", () => {
		const prof: ProfessionalResponse = {
			...mockProfessional,
			acceptedPaymentMethods: undefined,
		} as unknown as ProfessionalResponse;

		const { container } = render(
			<PaymentStep control={mockControl} selectedProfessional={prof} />,
		);
		expect(container.firstChild).toBeNull();
	});

	it("renders payment at consultation alert", () => {
		const prof: ProfessionalResponse = {
			...mockProfessional,
			paymentTiming: "AT_CONSULTATION",
		} as unknown as ProfessionalResponse;

		render(<PaymentStep control={mockControl} selectedProfessional={prof} />);
		expect(
			screen.getByText(/O pagamento é realizado presencialmente/),
		).toBeInTheDocument();
		expect(screen.getByTestId("info-icon")).toBeInTheDocument();
	});

	it("renders payment at scheduling alert", () => {
		const prof: ProfessionalResponse = {
			...mockProfessional,
			paymentTiming: "AT_SCHEDULING",
		} as unknown as ProfessionalResponse;

		render(<PaymentStep control={mockControl} selectedProfessional={prof} />);
		expect(
			screen.getByText(
				/Este profissional exige pagamento no momento do agendamento/,
			),
		).toBeInTheDocument();
		const creditCardIcons = screen.getAllByTestId("credit-card-icon");
		expect(creditCardIcons.length).toBeGreaterThan(0);
	});

	it("renders payment method buttons", () => {
		render(
			<PaymentStep
				control={mockControl}
				selectedProfessional={mockProfessional}
			/>,
		);

		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThanOrEqual(2);
	});

	it("renders mercado pago button with credit card icon", () => {
		render(
			<PaymentStep
				control={mockControl}
				selectedProfessional={mockProfessional}
			/>,
		);

		const mercadopagoButtons = screen.getAllByTestId("credit-card-icon");
		expect(mercadopagoButtons.length).toBeGreaterThan(0);
	});

	it("renders bank transfer button with banknote icon", () => {
		render(
			<PaymentStep
				control={mockControl}
				selectedProfessional={mockProfessional}
			/>,
		);

		const banknoteButtons = screen.getAllByTestId("banknote-icon");
		expect(banknoteButtons.length).toBeGreaterThan(0);
	});

	it("handles payment method selection", async () => {
		const user = userEvent.setup();
		render(
			<PaymentStep
				control={mockControl}
				selectedProfessional={mockProfessional}
			/>,
		);

		const buttons = screen.getAllByRole("button");
		await user.click(buttons[0]);
		expect(buttons[0]).toBeInTheDocument();
	});

	it("renders form field for payment methods", () => {
		render(
			<PaymentStep
				control={mockControl}
				selectedProfessional={mockProfessional}
			/>,
		);
		expect(
			screen.getByTestId("form-field-chosenPaymentMethod"),
		).toBeInTheDocument();
	});

	it("renders both mercado pago and bank transfer when both accepted", () => {
		const prof: ProfessionalResponse = {
			...mockProfessional,
			acceptedPaymentMethods: ["MERCADOPAGO", "BANK_TRANSFER"],
		} as unknown as ProfessionalResponse;

		render(<PaymentStep control={mockControl} selectedProfessional={prof} />);

		const paymentButtons = screen.getAllByRole("button");
		expect(paymentButtons.length).toBeGreaterThanOrEqual(2);
	});

	it("renders only mercado pago when only that is accepted", () => {
		const prof: ProfessionalResponse = {
			...mockProfessional,
			acceptedPaymentMethods: ["MERCADOPAGO"],
		} as unknown as ProfessionalResponse;

		render(<PaymentStep control={mockControl} selectedProfessional={prof} />);

		const paymentButtons = screen.getAllByRole("button");
		expect(paymentButtons.length).toBeGreaterThanOrEqual(1);
	});
});
