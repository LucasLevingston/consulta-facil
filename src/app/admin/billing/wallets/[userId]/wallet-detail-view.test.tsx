import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation");
vi.mock("./use-user-wallet");
vi.mock("./use-user-wallet-transactions");
vi.mock("lucide-react", () => ({
	Wallet: () => <div data-testid="wallet-icon" />,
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
		<div data-testid="page-header">
			<div data-testid="header-icon">{icon}</div>
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));
vi.mock("@/components/wallet/WalletCard", () => ({
	WalletCard: ({ wallet }: { wallet: unknown }) => (
		<div data-testid="wallet-card">
			{wallet ? "Wallet data present" : "No wallet"}
		</div>
	),
}));
vi.mock("@/components/wallet/WalletHistoryTable", () => ({
	WalletHistoryTable: ({ transactions }: { transactions: unknown }) => (
		<div data-testid="wallet-history">
			{Array.isArray(transactions)
				? `${transactions.length} transactions`
				: "No transactions"}
		</div>
	),
}));

import { render, screen } from "@testing-library/react";
import { useParams } from "next/navigation";
import { useUserWallet } from "./use-user-wallet";
import { useUserWalletTransactions } from "./use-user-wallet-transactions";
import { WalletDetailView } from "./wallet-detail-view";

describe("WalletDetailView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders suspense boundary", () => {
		vi.mocked(useParams).mockReturnValue({ userId: "user-123" });
		vi.mocked(useUserWallet).mockReturnValue({ data: null });
		vi.mocked(useUserWalletTransactions).mockReturnValue({ data: [] });

		render(<WalletDetailView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders page header with correct title", () => {
		vi.mocked(useParams).mockReturnValue({ userId: "user-456" });
		vi.mocked(useUserWallet).mockReturnValue({ data: null });
		vi.mocked(useUserWalletTransactions).mockReturnValue({ data: [] });

		render(<WalletDetailView />);

		expect(screen.getByText("Carteira do Usuário")).toBeInTheDocument();
	});

	it("displays user id in page header description", () => {
		vi.mocked(useParams).mockReturnValue({ userId: "user-789" });
		vi.mocked(useUserWallet).mockReturnValue({ data: null });
		vi.mocked(useUserWalletTransactions).mockReturnValue({ data: [] });

		render(<WalletDetailView />);

		expect(screen.getByText("ID: user-789")).toBeInTheDocument();
	});

	it("renders wallet card and history table", () => {
		vi.mocked(useParams).mockReturnValue({ userId: "user-123" });
		vi.mocked(useUserWallet).mockReturnValue({
			data: { balance: 100, userId: "user-123" },
		});
		vi.mocked(useUserWalletTransactions).mockReturnValue({ data: [] });

		render(<WalletDetailView />);

		expect(screen.getByTestId("wallet-card")).toBeInTheDocument();
		expect(screen.getByTestId("wallet-history")).toBeInTheDocument();
	});

	it("displays transaction count in history table", () => {
		vi.mocked(useParams).mockReturnValue({ userId: "user-123" });
		vi.mocked(useUserWallet).mockReturnValue({ data: null });
		vi.mocked(useUserWalletTransactions).mockReturnValue({
			data: [
				{ id: "1", amount: 50 },
				{ id: "2", amount: -20 },
			],
		});

		render(<WalletDetailView />);

		expect(screen.getByText("2 transactions")).toBeInTheDocument();
	});

	it("renders wallet icon in header", () => {
		vi.mocked(useParams).mockReturnValue({ userId: "user-123" });
		vi.mocked(useUserWallet).mockReturnValue({ data: null });
		vi.mocked(useUserWalletTransactions).mockReturnValue({ data: [] });

		render(<WalletDetailView />);

		expect(screen.getByTestId("wallet-icon")).toBeInTheDocument();
	});
});
