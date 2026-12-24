import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/auth", () => ({
	useUserStore: vi.fn(),
}));
vi.mock("./use-my-billing-payments", () => ({
	useMyBillingPayments: vi.fn(),
}));
vi.mock("@/components/billing/payment-table", () => ({
	PaymentTable: ({ payments }: { payments: unknown[] }) => (
		<div data-testid="payment-table">{payments.length} payments</div>
	),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description }: { title: string; description: string }) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: unknown }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

import { useUserStore } from "@/features/auth";
import { PaymentHistoryView } from "./payment-history-view";
import { useMyBillingPayments } from "./use-my-billing-payments";

const mockUseUserStore = vi.mocked(useUserStore);
const mockUseMyBillingPayments = vi.mocked(useMyBillingPayments);

describe("PaymentHistoryView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseUserStore.mockReturnValue({
			user: { id: "user-123", email: "test@example.com" } as never,
			setUser: vi.fn(),
		});
		mockUseMyBillingPayments.mockReturnValue({
			data: [],
		} as never);
	});

	it("renders the page header with title and description", () => {
		render(<PaymentHistoryView />);

		expect(screen.getByText("Histórico de Pagamentos")).toBeInTheDocument();
		expect(
			screen.getByText("Todos os seus pagamentos realizados na plataforma."),
		).toBeInTheDocument();
	});

	it("renders the suspense boundary", () => {
		render(<PaymentHistoryView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders the payment table with empty payments", () => {
		render(<PaymentHistoryView />);

		expect(screen.getByTestId("payment-table")).toBeInTheDocument();
		expect(screen.getByText("0 payments")).toBeInTheDocument();
	});

	it("renders the payment table with multiple payments", () => {
		mockUseMyBillingPayments.mockReturnValue({
			data: [
				{ id: "1", amount: 100 },
				{ id: "2", amount: 200 },
			],
		} as never);

		render(<PaymentHistoryView />);

		expect(screen.getByText("2 payments")).toBeInTheDocument();
	});

	it("passes user id to the payments hook", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-456", email: "other@example.com" } as never,
			setUser: vi.fn(),
		});

		render(<PaymentHistoryView />);

		expect(mockUseMyBillingPayments).toHaveBeenCalledWith("user-456");
	});

	it("calls the hook with empty string when user is not available", () => {
		mockUseUserStore.mockReturnValue({
			user: null,
			setUser: vi.fn(),
		} as never);

		render(<PaymentHistoryView />);

		expect(mockUseMyBillingPayments).toHaveBeenCalledWith("");
	});
});
