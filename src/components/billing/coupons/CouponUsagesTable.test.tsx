import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/table", () => ({
	Table: ({ children }: { children: React.ReactNode }) => (
		<table data-testid="usages-table">{children}</table>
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
	TableCell: ({ children }: { children: React.ReactNode }) => (
		<td>{children}</td>
	),
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value.toFixed(2)}`,
}));

import type { CouponUsageResponse } from "@/features/billing";
import { CouponUsagesTable } from "./CouponUsagesTable";

describe("CouponUsagesTable", () => {
	it("renderiza os headers da tabela", () => {
		render(<CouponUsagesTable usages={[]} />);
		expect(screen.getByText("Usuário")).toBeInTheDocument();
		expect(screen.getByText("Cupom")).toBeInTheDocument();
		expect(screen.getByText("Desconto")).toBeInTheDocument();
		expect(screen.getByText("Data")).toBeInTheDocument();
	});

	it("renderiza as linhas com dados de uso do cupom", () => {
		const usages: CouponUsageResponse[] = [
			{
				id: "usage-1",
				couponId: "coupon-1",
				couponCode: "PROMO2024",
				userId: "user-123456789",
				paymentId: "payment-1",
				discountAmount: 50,
				usedAt: "2026-06-15T10:30:00Z",
			},
		];

		const { container } = render(<CouponUsagesTable usages={usages} />);

		expect(container.textContent).toContain("user-123");
		expect(screen.getByText("PROMO2024")).toBeInTheDocument();
		expect(screen.getByText("R$ 50.00")).toBeInTheDocument();
		expect(screen.getByText("15/06/2026")).toBeInTheDocument();
	});

	it("renderiza múltiplas linhas de uso de cupom", () => {
		const usages: CouponUsageResponse[] = [
			{
				id: "usage-1",
				couponId: "coupon-1",
				couponCode: "PROMO2024",
				userId: "user-111111111",
				paymentId: "payment-1",
				discountAmount: 50,
				usedAt: "2026-06-15T10:30:00Z",
			},
			{
				id: "usage-2",
				couponId: "coupon-2",
				couponCode: "SAVE50",
				userId: "user-222222222",
				paymentId: "payment-2",
				discountAmount: 100,
				usedAt: "2026-06-16T14:00:00Z",
			},
		];

		render(<CouponUsagesTable usages={usages} />);

		expect(screen.getByText("PROMO2024")).toBeInTheDocument();
		expect(screen.getByText("SAVE50")).toBeInTheDocument();
		expect(screen.getByText("R$ 50.00")).toBeInTheDocument();
		expect(screen.getByText("R$ 100.00")).toBeInTheDocument();
	});

	it("renderiza estado vazio quando não há usos de cupom", () => {
		render(<CouponUsagesTable usages={[]} />);
		expect(screen.getByText("Nenhum uso registrado.")).toBeInTheDocument();
	});

	it("renderiza couponCode quando disponível, senão mostra couponId", () => {
		const usages: CouponUsageResponse[] = [
			{
				id: "usage-1",
				couponId: "coupon-1",
				couponCode: null,
				userId: "user-111111111",
				paymentId: "payment-1",
				discountAmount: 50,
				usedAt: "2026-06-15T10:30:00Z",
			},
		];

		render(<CouponUsagesTable usages={usages} />);
		expect(screen.getByText("coupon-1")).toBeInTheDocument();
	});
});
