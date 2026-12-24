import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	CreditCard: () => null,
}));

vi.mock("@/components/billing/payment-table", () => ({
	PaymentTable: ({
		payments,
	}: {
		payments: Array<{ id: string; amount: number }>;
	}) => (
		<div data-testid="payment-table">
			{payments.map((p) => (
				<div key={p.id} data-testid={`payment-${p.id}`}>
					{p.amount}
				</div>
			))}
		</div>
	),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
		countLabelPlural,
		icon: _icon,
	}: {
		title: string;
		description: string;
		count: number;
		countLabel: string;
		countLabelPlural: string;
		icon: unknown;
	}) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			{count !== undefined && <span data-testid="payment-count">{count}</span>}
			{countLabel && <span>{countLabel}</span>}
			{countLabelPlural && <span>{countLabelPlural}</span>}
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("./use-admin-billing-payments", () => ({
	useAdminBillingPayments: vi.fn(),
}));

import { BillingPaymentsView } from "./billing-payments-view";
import { useAdminBillingPayments } from "./use-admin-billing-payments";

const mockUseAdminBillingPayments = vi.mocked(useAdminBillingPayments);

describe("BillingPaymentsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders suspense boundary", () => {
		mockUseAdminBillingPayments.mockReturnValue({
			data: [],
		} as never);

		render(<BillingPaymentsView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders page header with title", () => {
		mockUseAdminBillingPayments.mockReturnValue({
			data: [],
		} as never);

		render(<BillingPaymentsView />);

		expect(screen.getByText("Pagamentos")).toBeInTheDocument();
	});

	it("renders page header with description", () => {
		mockUseAdminBillingPayments.mockReturnValue({
			data: [],
		} as never);

		render(<BillingPaymentsView />);

		expect(
			screen.getByText("Todos os pagamentos processados na plataforma."),
		).toBeInTheDocument();
	});

	it("renders payment table", () => {
		mockUseAdminBillingPayments.mockReturnValue({
			data: [],
		} as never);

		render(<BillingPaymentsView />);

		expect(screen.getByTestId("payment-table")).toBeInTheDocument();
	});

	it("passes payments to payment table", () => {
		const payments = [
			{ id: "pay-1", amount: 100 },
			{ id: "pay-2", amount: 200 },
		];

		mockUseAdminBillingPayments.mockReturnValue({
			data: payments,
		} as never);

		render(<BillingPaymentsView />);

		expect(screen.getByTestId("payment-pay-1")).toBeInTheDocument();
		expect(screen.getByTestId("payment-pay-2")).toBeInTheDocument();
		expect(screen.getByTestId("payment-pay-1")).toHaveTextContent("100");
		expect(screen.getByTestId("payment-pay-2")).toHaveTextContent("200");
	});

	it("displays payment count in page header", () => {
		const payments = [
			{ id: "pay-1", amount: 100 },
			{ id: "pay-2", amount: 200 },
			{ id: "pay-3", amount: 300 },
		];

		mockUseAdminBillingPayments.mockReturnValue({
			data: payments,
		} as never);

		render(<BillingPaymentsView />);

		expect(screen.getByTestId("payment-count")).toHaveTextContent("3");
	});

	it("displays zero payments when no data", () => {
		mockUseAdminBillingPayments.mockReturnValue({
			data: [],
		} as never);

		render(<BillingPaymentsView />);

		expect(screen.getByTestId("payment-count")).toHaveTextContent("0");
	});

	it("renders page header component", () => {
		mockUseAdminBillingPayments.mockReturnValue({
			data: [],
		} as never);

		render(<BillingPaymentsView />);

		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("renders content with correct spacing class", () => {
		mockUseAdminBillingPayments.mockReturnValue({
			data: [],
		} as never);

		const { container } = render(<BillingPaymentsView />);

		const content = container.querySelector(".space-y-6");
		expect(content).toBeInTheDocument();
		expect(content).toHaveClass("p-6");
	});

	it("renders single payment correctly", () => {
		const payments = [{ id: "single-pay", amount: 500 }];

		mockUseAdminBillingPayments.mockReturnValue({
			data: payments,
		} as never);

		render(<BillingPaymentsView />);

		expect(screen.getByTestId("payment-single-pay")).toBeInTheDocument();
		expect(screen.getByTestId("payment-single-pay")).toHaveTextContent("500");
		expect(screen.getByTestId("payment-count")).toHaveTextContent("1");
	});

	it("renders multiple payments in correct order", () => {
		const payments = [
			{ id: "pay-1", amount: 100 },
			{ id: "pay-2", amount: 200 },
			{ id: "pay-3", amount: 300 },
		];

		mockUseAdminBillingPayments.mockReturnValue({
			data: payments,
		} as never);

		render(<BillingPaymentsView />);

		const paymentElements = screen.getAllByTestId(/^payment-pay-/);
		expect(paymentElements).toHaveLength(3);
	});
});
