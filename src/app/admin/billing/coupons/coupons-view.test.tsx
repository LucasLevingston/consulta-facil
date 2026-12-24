import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CouponsView } from "./coupons-view";

vi.mock("@/components/billing/coupons/CouponsTable", () => ({
	CouponsTable: ({ coupons }: { coupons: unknown[] }) => (
		<div data-testid="coupons-table">{(coupons as never[]).length} coupons</div>
	),
}));

vi.mock("@/components/billing/coupons/CouponUsagesTable", () => ({
	CouponUsagesTable: ({ usages }: { usages: unknown[] }) => (
		<div data-testid="coupon-usages-table">
			{(usages as never[]).length} usages
		</div>
	),
}));

vi.mock("@/components/billing/coupons/CreateCouponDialog", () => ({
	CreateCouponDialog: () => (
		<button data-testid="create-coupon-btn" type="button">
			Create Coupon
		</button>
	),
}));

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

vi.mock("@/components/ui/tabs", () => ({
	Tabs: ({
		children,
		defaultValue,
	}: {
		children: React.ReactNode;
		defaultValue: string;
	}) => (
		<div data-testid="tabs" data-default-value={defaultValue}>
			{children}
		</div>
	),
	TabsList: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="tabs-list">{children}</div>
	),
	TabsTrigger: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => (
		<button data-testid={`tab-trigger-${value}`} type="button">
			{children}
		</button>
	),
	TabsContent: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => <div data-testid={`tab-content-${value}`}>{children}</div>,
}));

vi.mock("./use-admin-coupon-usages", () => ({
	useAdminCouponUsages: vi.fn(() => ({
		data: [
			{ id: "1", couponCode: "CODE1", usageCount: 5 },
			{ id: "2", couponCode: "CODE2", usageCount: 3 },
		],
	})),
}));

vi.mock("./use-admin-coupons", () => ({
	useAdminCoupons: vi.fn(() => ({
		data: [
			{ id: "1", code: "DISCOUNT10", percentage: 10 },
			{ id: "2", code: "DISCOUNT20", percentage: 20 },
		],
	})),
}));

describe("CouponsView", () => {
	it("renders page header with correct title", () => {
		render(<CouponsView />);
		expect(
			screen.getByRole("heading", { name: /Cupons/i }),
		).toBeInTheDocument();
	});

	it("displays create coupon button", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("create-coupon-btn")).toBeInTheDocument();
	});

	it("renders tabs component", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("tabs")).toBeInTheDocument();
	});

	it("displays coupons tab trigger", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("tab-trigger-codes")).toBeInTheDocument();
	});

	it("displays usages tab trigger", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("tab-trigger-usages")).toBeInTheDocument();
	});

	it("renders coupons table in codes tab", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("coupons-table")).toBeInTheDocument();
	});

	it("renders coupon usages table in usages tab", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("coupon-usages-table")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("displays coupon count in tab trigger", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("tab-trigger-codes")).toHaveTextContent(
			"Cupons (2)",
		);
	});

	it("displays usage count in tab trigger", () => {
		render(<CouponsView />);
		expect(screen.getByTestId("tab-trigger-usages")).toHaveTextContent(
			"Histórico (2)",
		);
	});
});
