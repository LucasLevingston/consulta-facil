import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	useParams: vi.fn(),
}));
vi.mock("./use-user-wallet", () => ({
	useUserWallet: vi.fn(),
}));
vi.mock("./use-user-wallet-transactions", () => ({
	useUserWalletTransactions: vi.fn(),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		icon,
	}: {
		title: string;
		description: string;
		icon: React.ReactNode;
	}) => (
		<div>
			<h1>{title}</h1>
			<p>{description}</p>
			{icon}
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));
vi.mock("@/components/wallet/WalletCard", () => ({
	WalletCard: ({ wallet }: { wallet: unknown }) => (
		<div data-testid="wallet-card">{JSON.stringify(wallet)}</div>
	),
}));
vi.mock("@/components/wallet/WalletHistoryTable", () => ({
	WalletHistoryTable: ({ transactions }: { transactions: unknown[] }) => (
		<div data-testid="wallet-history-table">
			{transactions.length > 0 ? "Transactions" : "No transactions"}
		</div>
	),
}));

import { useParams } from "next/navigation";
import { useUserWallet } from "./use-user-wallet";
import { useUserWalletTransactions } from "./use-user-wallet-transactions";
import { WalletDetailView } from "./wallet-detail-view";

const mockUseParams = vi.mocked(useParams);
const mockUseUserWallet = vi.mocked(useUserWallet);
const mockUseUserWalletTransactions = vi.mocked(useUserWalletTransactions);

const mockWallet = {
	id: "wallet-1",
	userId: "user-123",
	balance: 1500.5,
	pendingBalance: 250.0,
	updatedAt: "2024-01-15",
};

const mockTransactions = [
	{
		id: "txn-1",
		type: "CREDIT",
		amount: 500.0,
		description: "Appointment payment",
		createdAt: "2024-01-15",
	},
	{
		id: "txn-2",
		type: "DEBIT",
		amount: 100.0,
		description: "Withdrawal",
		createdAt: "2024-01-14",
	},
];

describe("WalletDetailView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseParams.mockReturnValue({
			userId: "user-123",
		} as never);
		mockUseUserWallet.mockReturnValue({
			data: mockWallet,
		} as never);
		mockUseUserWalletTransactions.mockReturnValue({
			data: mockTransactions,
		} as never);
	});

	it("renders the view with page header", () => {
		render(<WalletDetailView />);

		expect(screen.getByText("Carteira do Usuário")).toBeInTheDocument();
	});

	it("displays the user ID in the description", () => {
		render(<WalletDetailView />);

		expect(screen.getByText("ID: user-123")).toBeInTheDocument();
	});

	it("renders WalletCard component with wallet data", () => {
		render(<WalletDetailView />);

		expect(screen.getByTestId("wallet-card")).toBeInTheDocument();
	});

	it("renders history section heading", () => {
		render(<WalletDetailView />);

		expect(screen.getByText("Histórico")).toBeInTheDocument();
	});

	it("renders WalletHistoryTable component with transactions", () => {
		render(<WalletDetailView />);

		expect(screen.getByTestId("wallet-history-table")).toBeInTheDocument();
		expect(screen.getByText("Transactions")).toBeInTheDocument();
	});

	it("calls useParams hook on render", () => {
		render(<WalletDetailView />);

		expect(mockUseParams).toHaveBeenCalled();
	});

	it("calls useUserWallet hook with correct userId", () => {
		render(<WalletDetailView />);

		expect(mockUseUserWallet).toHaveBeenCalledWith("user-123");
	});

	it("calls useUserWalletTransactions hook with correct userId", () => {
		render(<WalletDetailView />);

		expect(mockUseUserWalletTransactions).toHaveBeenCalledWith("user-123");
	});

	it("displays wallet data in wallet card", () => {
		render(<WalletDetailView />);

		const walletCard = screen.getByTestId("wallet-card");
		expect(walletCard.textContent).toContain('"balance":1500.5');
		expect(walletCard.textContent).toContain('"pendingBalance":250');
	});

	it("displays transaction history in table", () => {
		render(<WalletDetailView />);

		const historyTable = screen.getByTestId("wallet-history-table");
		expect(historyTable).toHaveTextContent("Transactions");
	});

	it("handles empty transaction history", () => {
		mockUseUserWalletTransactions.mockReturnValue({
			data: [],
		} as never);

		render(<WalletDetailView />);

		expect(screen.getByText("No transactions")).toBeInTheDocument();
	});

	it("renders with different user IDs", () => {
		mockUseParams.mockReturnValue({
			userId: "user-456",
		} as never);

		render(<WalletDetailView />);

		expect(screen.getByText("ID: user-456")).toBeInTheDocument();
		expect(mockUseUserWallet).toHaveBeenCalledWith("user-456");
		expect(mockUseUserWalletTransactions).toHaveBeenCalledWith("user-456");
	});
});
