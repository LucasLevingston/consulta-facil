import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant,
	}: {
		children: React.ReactNode;
		variant?: string;
	}) => <span data-variant={variant}>{children}</span>,
}));

vi.mock("@/components/ui/table", () => ({
	Table: ({ children }: { children: React.ReactNode }) => (
		<table data-testid="coupons-table">{children}</table>
	),
	TableHeader: ({ children }: { children: React.ReactNode }) => (
		<thead>{children}</thead>
	),
	TableHead: ({ children }: { children: React.ReactNode }) => (
		<th>{children}</th>
	),
	TableRow: ({ children }: { children: React.ReactNode }) => (
		<tr>{children}</tr>
	),
	TableBody: ({ children }: { children: React.ReactNode }) => (
		<tbody>{children}</tbody>
	),
	TableCell: ({
		children,
		colSpan,
	}: {
		children: React.ReactNode;
		colSpan?: number;
	}) => <td colSpan={colSpan}>{children}</td>,
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value.toFixed(2)}`,
}));

vi.mock("./EditCouponDialog", () => ({
	EditCouponDialog: () => <div data-testid="edit-dialog" />,
}));

import { CouponsTable } from "./CouponsTable";

describe("CouponsTable", () => {
	it("renders table headers", () => {
		render(<CouponsTable coupons={[]} />);
		expect(screen.getByText("Código")).toBeInTheDocument();
		expect(screen.getByText("Tipo")).toBeInTheDocument();
		expect(screen.getByText("Valor")).toBeInTheDocument();
		expect(screen.getByText("Usos")).toBeInTheDocument();
		expect(screen.getByText("Expira em")).toBeInTheDocument();
		expect(screen.getByText("Status")).toBeInTheDocument();
	});

	it("renders coupon rows with all data", () => {
		const coupons = [
			{
				id: "coupon-1",
				code: "SAVE20",
				type: "PERCENT" as const,
				value: 20,
				currentUses: 5,
				maxUses: 10,
				expiresAt: "2026-12-31T23:59:59Z",
				status: "ACTIVE" as const,
			},
		];

		render(<CouponsTable coupons={coupons} />);
		expect(screen.getByText("SAVE20")).toBeInTheDocument();
		expect(screen.getByText("%")).toBeInTheDocument();
		expect(screen.getByText("20%")).toBeInTheDocument();
		expect(screen.getByText("5 / 10")).toBeInTheDocument();
		expect(screen.getByText("Ativo")).toBeInTheDocument();
	});

	it("renders BRL formatted amount for fixed value coupons", () => {
		const coupons = [
			{
				id: "coupon-2",
				code: "FLAT50",
				type: "FIXED" as const,
				value: 50,
				currentUses: 2,
				maxUses: null,
				expiresAt: null,
				status: "ACTIVE" as const,
			},
		];

		render(<CouponsTable coupons={coupons} />);
		expect(screen.getByText("R$")).toBeInTheDocument();
		expect(screen.getByText("R$ 50.00")).toBeInTheDocument();
	});

	it("renders empty state when no coupons", () => {
		render(<CouponsTable coupons={[]} />);
		expect(screen.getByText("Nenhum cupom cadastrado.")).toBeInTheDocument();
	});

	it("renders multiple coupons with correct status variants", () => {
		const coupons = [
			{
				id: "coupon-1",
				code: "ACTIVE1",
				type: "PERCENT" as const,
				value: 10,
				currentUses: 0,
				maxUses: 100,
				expiresAt: "2026-12-31T23:59:59Z",
				status: "ACTIVE" as const,
			},
			{
				id: "coupon-2",
				code: "EXPIRED1",
				type: "PERCENT" as const,
				value: 15,
				currentUses: 50,
				maxUses: 50,
				expiresAt: "2024-01-01T23:59:59Z",
				status: "EXPIRED" as const,
			},
		];

		render(<CouponsTable coupons={coupons} />);
		expect(screen.getByText("ACTIVE1")).toBeInTheDocument();
		expect(screen.getByText("EXPIRED1")).toBeInTheDocument();
		expect(screen.getByText("Ativo")).toBeInTheDocument();
		expect(screen.getByText("Expirado")).toBeInTheDocument();
	});
});
