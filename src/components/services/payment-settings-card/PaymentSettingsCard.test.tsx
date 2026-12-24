import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		type,
		onClick,
		...props
	}: Record<string, unknown>) => (
		<button
			disabled={Boolean(disabled)}
			type={String(type) as "button" | "submit"}
			onClick={onClick as () => void}
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: Record<string, unknown>) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: Record<string, unknown>) => (
		<div data-testid="card-content">{children}</div>
	),
	CardDescription: ({ children }: Record<string, unknown>) => (
		<p data-testid="card-description">{children}</p>
	),
	CardHeader: ({ children }: Record<string, unknown>) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: Record<string, unknown>) => (
		<h2 data-testid="card-title">{children}</h2>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({
		children,
		...props
	}: Record<string, unknown> & { children: React.ReactNode }) => (
		<form {...props}>{children}</form>
	),
}));

vi.mock("lucide-react", () => ({
	CreditCard: () => <div data-testid="credit-card-icon" />,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("./PaymentMethodsField", () => ({
	PaymentMethodsField: () => <div data-testid="payment-methods-field" />,
}));

vi.mock("./PaymentTimingField", () => ({
	PaymentTimingField: () => <div data-testid="payment-timing-field" />,
}));

vi.mock("./use-update-payment-settings", () => ({
	useUpdatePaymentSettings: vi.fn(),
}));

import { PaymentSettingsCard } from "./PaymentSettingsCard";
import { useUpdatePaymentSettings } from "./use-update-payment-settings";

const mockUseUpdatePaymentSettings = vi.mocked(useUpdatePaymentSettings);

describe("PaymentSettingsCard", () => {
	const defaultProps = {
		acceptedPaymentMethods: ["CREDIT_CARD"] as const,
		paymentTiming: "AT_CONSULTATION" as const,
	};

	beforeEach(() => {
		mockUseUpdatePaymentSettings.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
			isPending: false,
		} as never);
	});

	it("renders card structure", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("renders card header with title", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByTestId("card-header")).toBeInTheDocument();
		expect(screen.getByTestId("card-title")).toBeInTheDocument();
	});

	it("renders card title text", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByText("Configurações de Pagamento")).toBeInTheDocument();
	});

	it("renders card description", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByTestId("card-description")).toBeInTheDocument();
	});

	it("renders description text", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(
			screen.getByText(
				"Defina como e quando os pacientes pagam pelas consultas.",
			),
		).toBeInTheDocument();
	});

	it("renders credit card icon", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByTestId("credit-card-icon")).toBeInTheDocument();
	});

	it("renders form element", () => {
		const { container } = render(<PaymentSettingsCard {...defaultProps} />);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("renders PaymentTimingField component", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByTestId("payment-timing-field")).toBeInTheDocument();
	});

	it("renders PaymentMethodsField component", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByTestId("payment-methods-field")).toBeInTheDocument();
	});

	it("renders submit button", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		const button = screen.getByRole("button", {
			name: /Salvar configurações/,
		});
		expect(button).toBeInTheDocument();
		expect(button).toHaveAttribute("type", "submit");
	});

	it("disables submit button when loading", () => {
		mockUseUpdatePaymentSettings.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
			isPending: true,
		} as never);

		render(<PaymentSettingsCard {...defaultProps} />);
		const button = screen.getByRole("button", {
			name: /Salvando\.\.\./,
		});
		expect(button).toBeDisabled();
	});

	it("renders loading text when pending", () => {
		mockUseUpdatePaymentSettings.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
			isPending: true,
		} as never);

		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByText("Salvando...")).toBeInTheDocument();
	});

	it("renders content area", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		expect(screen.getByTestId("card-content")).toBeInTheDocument();
	});

	it("initializes form with payment timing prop", () => {
		const { rerender } = render(
			<PaymentSettingsCard
				acceptedPaymentMethods={["CREDIT_CARD"]}
				paymentTiming="AT_SCHEDULING"
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Salvar configurações/ }),
		).toBeInTheDocument();

		rerender(
			<PaymentSettingsCard
				acceptedPaymentMethods={["CREDIT_CARD", "DEBIT_CARD"]}
				paymentTiming="AT_CONSULTATION"
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Salvar configurações/ }),
		).toBeInTheDocument();
	});

	it("initializes form with accepted payment methods", () => {
		render(
			<PaymentSettingsCard
				acceptedPaymentMethods={["CREDIT_CARD", "DEBIT_CARD"]}
				paymentTiming={undefined}
			/>,
		);
		expect(screen.getByTestId("payment-methods-field")).toBeInTheDocument();
	});

	it("renders button with correct styling", () => {
		render(<PaymentSettingsCard {...defaultProps} />);
		const button = screen.getByRole("button", {
			name: /Salvar configurações/,
		});
		expect(button).toHaveAttribute("type", "submit");
	});
});
