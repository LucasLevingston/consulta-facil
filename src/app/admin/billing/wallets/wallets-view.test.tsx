import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-admin-wallets", () => ({
	useAdminWallets: vi.fn(),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
	}: {
		title: string;
		description: string;
		count: number;
		countLabel: string;
	}) => (
		<div>
			<h1>{title}</h1>
			<p>{description}</p>
			<span>{count}</span>
			<span>{countLabel}</span>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));
vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => <a href={href}>{children}</a>,
}));

import { useAdminWallets } from "./use-admin-wallets";
import { AdminWalletsView } from "./wallets-view";

const mockUseAdminWallets = vi.mocked(useAdminWallets);

const mockWallets = [
	{
		id: "wallet-1",
		userId: "user-123456789",
		balance: 1500.5,
		pendingBalance: 250.0,
		updatedAt: "2024-01-15",
	},
	{
		id: "wallet-2",
		userId: "user-987654321",
		balance: 3000.0,
		pendingBalance: 500.5,
		updatedAt: "2024-01-14",
	},
	{
		id: "wallet-3",
		userId: "user-456789123",
		balance: 0,
		pendingBalance: 0,
		updatedAt: "2024-01-10",
	},
];

describe("AdminWalletsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseAdminWallets.mockReturnValue({
			data: mockWallets,
		} as never);
	});

	it("renders the view with page header", () => {
		render(<AdminWalletsView />);

		expect(screen.getByText("Carteiras")).toBeInTheDocument();
		expect(
			screen.getByText("Carteiras financeiras dos usuários."),
		).toBeInTheDocument();
	});

	it("displays the correct wallet count in the header", () => {
		render(<AdminWalletsView />);

		expect(screen.getByText("3")).toBeInTheDocument();
		expect(screen.getByText("carteira")).toBeInTheDocument();
	});

	it("renders table header with correct columns", () => {
		render(<AdminWalletsView />);

		expect(screen.getByText("Usuário")).toBeInTheDocument();
		expect(screen.getByText("Saldo")).toBeInTheDocument();
		expect(screen.getByText("Pendente")).toBeInTheDocument();
		expect(screen.getByText("Atualizado")).toBeInTheDocument();
	});

	it("renders correct number of wallet rows", () => {
		render(<AdminWalletsView />);

		const links = screen.getAllByRole("link");
		expect(links).toHaveLength(3);
	});

	it("creates links with wallet IDs in href", () => {
		render(<AdminWalletsView />);

		const links = screen.getAllByRole("link");
		links.forEach((link) => {
			expect(link.getAttribute("href")).toMatch(
				/^\/admin\/billing\/wallets\/user-/,
			);
		});
	});

	it("renders table with correct structure", () => {
		render(<AdminWalletsView />);

		const headers = screen.getAllByRole("columnheader");
		expect(headers.length).toBeGreaterThan(0);
	});

	it("renders table body with wallet data rows", () => {
		render(<AdminWalletsView />);

		const rows = screen.getAllByRole("row");
		expect(rows.length).toBeGreaterThan(1);
	});

	it("renders links to wallet detail pages", () => {
		render(<AdminWalletsView />);

		const links = screen.getAllByRole("link");
		expect(links).toHaveLength(3);
		expect(links[0]).toHaveAttribute(
			"href",
			"/admin/billing/wallets/user-123456789",
		);
		expect(links[1]).toHaveAttribute(
			"href",
			"/admin/billing/wallets/user-987654321",
		);
		expect(links[2]).toHaveAttribute(
			"href",
			"/admin/billing/wallets/user-456789123",
		);
	});

	it("calls useAdminWallets hook on render", () => {
		render(<AdminWalletsView />);

		expect(mockUseAdminWallets).toHaveBeenCalled();
	});

	it("renders empty table when no wallets exist", () => {
		mockUseAdminWallets.mockReturnValue({
			data: [],
		} as never);

		render(<AdminWalletsView />);

		expect(screen.getByText("0")).toBeInTheDocument();
	});

	it("renders all three wallets in the table", () => {
		render(<AdminWalletsView />);

		const rows = screen.getAllByRole("row");
		expect(rows.length).toBe(4);
	});
});
