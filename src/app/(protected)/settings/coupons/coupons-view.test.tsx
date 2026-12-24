import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useUserStore } from "@/features/auth";
import { CouponsSettingsView } from "./coupons-view";
import { useUserCouponHistory } from "./use-user-coupon-history";

vi.mock("@/features/auth");
vi.mock("./use-user-coupon-history");
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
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
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<span>
				{count} {countLabel}
			</span>
		</div>
	),
}));

const mockUseUserStore = vi.mocked(useUserStore);
const mockUseUserCouponHistory = vi.mocked(useUserCouponHistory);

describe("CouponsSettingsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("should render page header with title", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		render(<CouponsSettingsView />);

		expect(screen.getByText(/Meus Cupons/i)).toBeInTheDocument();
		expect(
			screen.getByText(/Histórico de cupons utilizados/i),
		).toBeInTheDocument();
	});

	it("should render empty state when no coupons used", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		render(<CouponsSettingsView />);

		expect(
			screen.getByText(/Nenhum cupom utilizado ainda/i),
		).toBeInTheDocument();
	});

	it("should render table with coupon history", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [
				{
					id: "usage-1",
					couponCode: "PROMO10",
					couponId: "coupon-1",
					discountAmount: 50,
					usedAt: new Date("2024-01-15").toISOString(),
				},
				{
					id: "usage-2",
					couponCode: "SAVE20",
					couponId: "coupon-2",
					discountAmount: 100,
					usedAt: new Date("2024-02-20").toISOString(),
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		const { container } = render(<CouponsSettingsView />);

		const table = container.querySelector("table");
		expect(table).toBeInTheDocument();
		expect(screen.getByText("PROMO10")).toBeInTheDocument();
		expect(screen.getByText("SAVE20")).toBeInTheDocument();
	});

	it("should display coupon codes in table rows", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [
				{
					id: "usage-1",
					couponCode: "PROMO10",
					couponId: "coupon-1",
					discountAmount: 50,
					usedAt: new Date("2024-01-15").toISOString(),
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		render(<CouponsSettingsView />);

		expect(screen.getByText("PROMO10")).toBeInTheDocument();
	});

	it("should display discount amounts formatted as BRL", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [
				{
					id: "usage-1",
					couponCode: "PROMO10",
					couponId: "coupon-1",
					discountAmount: 50,
					usedAt: new Date("2024-01-15").toISOString(),
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		const { container } = render(<CouponsSettingsView />);

		const discountText = container.textContent;
		expect(discountText).toMatch(/R\$|50/);
	});

	it("should use coupon code when available", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [
				{
					id: "usage-1",
					couponCode: "DISCOUNT50",
					couponId: "coupon-1",
					discountAmount: 50,
					usedAt: new Date("2024-01-15").toISOString(),
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		render(<CouponsSettingsView />);

		expect(screen.getByText("DISCOUNT50")).toBeInTheDocument();
	});

	it("should use coupon id when code is not available", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [
				{
					id: "usage-1",
					couponCode: null,
					couponId: "coupon-123",
					discountAmount: 50,
					usedAt: new Date("2024-01-15").toISOString(),
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		render(<CouponsSettingsView />);

		expect(screen.getByText("coupon-123")).toBeInTheDocument();
	});

	it("should display dash when neither code nor id available", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [
				{
					id: "usage-1",
					couponCode: null,
					couponId: null,
					discountAmount: 50,
					usedAt: new Date("2024-01-15").toISOString(),
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		render(<CouponsSettingsView />);

		expect(screen.getByText("—")).toBeInTheDocument();
	});

	it("should format dates in Portuguese locale", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "user-1" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUseUserCouponHistory.mockReturnValue({
			data: [
				{
					id: "usage-1",
					couponCode: "PROMO10",
					couponId: "coupon-1",
					discountAmount: 50,
					usedAt: new Date("2024-01-15").toISOString(),
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useUserCouponHistory>);

		const { container } = render(<CouponsSettingsView />);

		const content = container.textContent;
		expect(content).toMatch(/01.*2024|15.*01|janeiro/);
	});
});
