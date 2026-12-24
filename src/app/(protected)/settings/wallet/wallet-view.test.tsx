import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { WalletSettingsView } from "./wallet-view";

vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<div>{icon}</div>
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/wallet/WalletCard", () => ({
	WalletCard: ({ wallet }: never) => (
		<div data-testid="wallet-card">
			Wallet: {(wallet as unknown as Record<string, unknown>).balance}
		</div>
	),
}));

vi.mock("@/components/wallet/WalletHistoryTable", () => ({
	WalletHistoryTable: ({ transactions }: { transactions: unknown[] }) => (
		<div data-testid="wallet-history-table">
			{(transactions as never[]).length} transactions
		</div>
	),
}));

vi.mock("./use-my-wallet", () => ({
	useMyWallet: vi.fn(() => ({
		data: { balance: 100 },
	})),
}));

vi.mock("./use-my-wallet-transactions", () => ({
	useMyWalletTransactions: vi.fn(() => ({
		data: [],
	})),
}));

describe("WalletSettingsView", () => {
	it("renders page header with correct title", () => {
		render(<WalletSettingsView />);
		expect(
			screen.getByRole("heading", { name: /Minha Carteira/i }),
		).toBeInTheDocument();
	});

	it("displays wallet card when wallet data exists", () => {
		render(<WalletSettingsView />);
		expect(screen.getByTestId("wallet-card")).toBeInTheDocument();
	});

	it("displays wallet history table", () => {
		render(<WalletSettingsView />);
		expect(screen.getByTestId("wallet-history-table")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		render(<WalletSettingsView />);
		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("displays page description", () => {
		render(<WalletSettingsView />);
		expect(
			screen.getByText(/Saldo e histórico de transações da sua carteira/i),
		).toBeInTheDocument();
	});
});
