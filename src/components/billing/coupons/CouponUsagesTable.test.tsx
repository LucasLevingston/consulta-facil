import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CouponUsagesTable } from "./CouponUsagesTable";

function makeUsage(overrides = {}) {
	return {
		id: "1",
		userId: "abcdefgh1234",
		couponCode: "DESC10",
		couponId: "coupon-1",
		discountAmount: 1000,
		usedAt: "2024-03-15T14:00:00",
		...overrides,
	} as any;
}

describe("CouponUsagesTable", () => {
	it("renders table headers", () => {
		render(<CouponUsagesTable usages={[]} />);
		expect(screen.getByText("Usuário")).toBeInTheDocument();
		expect(screen.getByText("Cupom")).toBeInTheDocument();
		expect(screen.getByText("Desconto")).toBeInTheDocument();
		expect(screen.getByText("Data")).toBeInTheDocument();
	});

	it("renders empty state when no usages", () => {
		render(<CouponUsagesTable usages={[]} />);
		expect(screen.getByText("Nenhum uso registrado.")).toBeInTheDocument();
	});

	it("renders coupon code", () => {
		render(<CouponUsagesTable usages={[makeUsage()]} />);
		expect(screen.getByText("DESC10")).toBeInTheDocument();
	});

	it("renders truncated user id", () => {
		render(<CouponUsagesTable usages={[makeUsage()]} />);
		expect(screen.getByText("abcdefgh...")).toBeInTheDocument();
	});
});
