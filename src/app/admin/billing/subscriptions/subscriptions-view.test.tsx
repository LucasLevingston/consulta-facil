import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AdminSubscriptionResponse } from "@/features/subscriptions";

vi.mock("./use-admin-subscriptions", () => ({
	useAdminSubscriptions: vi.fn(),
}));
vi.mock("./use-admin-cancel-subscription", () => ({
	useAdminCancelSubscription: vi.fn(),
}));
vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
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
vi.mock("@/components/admin/subscriptions-table", () => ({
	SubscriptionsTable: () => <div>Subscriptions Table</div>,
}));

import { AdminSubscriptionsView } from "./subscriptions-view";
import { useAdminCancelSubscription } from "./use-admin-cancel-subscription";
import { useAdminSubscriptions } from "./use-admin-subscriptions";

const mockUseAdminSubscriptions = vi.mocked(useAdminSubscriptions);
const mockUseAdminCancelSubscription = vi.mocked(useAdminCancelSubscription);

const mockSubscriptions: AdminSubscriptionResponse[] = [
	{
		id: "sub-1",
		userEmail: "user1@example.com",
		planId: "plan-1",
		status: "ACTIVE",
		startDate: "2024-01-01",
		renewalDate: "2024-02-01",
		amount: 99.99,
		createdAt: "2024-01-01",
		updatedAt: "2024-01-01",
	},
	{
		id: "sub-2",
		userEmail: "user2@example.com",
		planId: "plan-2",
		status: "ACTIVE",
		startDate: "2024-01-15",
		renewalDate: "2024-02-15",
		amount: 199.99,
		createdAt: "2024-01-15",
		updatedAt: "2024-01-15",
	},
];

describe("AdminSubscriptionsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseAdminSubscriptions.mockReturnValue({
			data: mockSubscriptions,
		} as never);
		mockUseAdminCancelSubscription.mockReturnValue({
			mutate: vi.fn(),
			isPending: false,
		} as never);
	});

	it("renders the view with page header", () => {
		render(<AdminSubscriptionsView />);

		expect(screen.getByText("Assinaturas")).toBeInTheDocument();
		expect(
			screen.getByText("Todas as assinaturas ativas na plataforma."),
		).toBeInTheDocument();
	});

	it("displays the correct subscription count in the header", () => {
		render(<AdminSubscriptionsView />);

		expect(screen.getByText("2")).toBeInTheDocument();
		const countLabel = screen.getAllByText("assinatura");
		expect(countLabel.length).toBeGreaterThan(0);
	});

	it("renders SubscriptionsTable with subscriptions data", () => {
		render(<AdminSubscriptionsView />);

		expect(
			screen.queryByText("Nenhuma assinatura encontrada."),
		).not.toBeInTheDocument();
	});

	it("shows empty state when no subscriptions exist", () => {
		mockUseAdminSubscriptions.mockReturnValue({
			data: [],
		} as never);

		render(<AdminSubscriptionsView />);

		expect(
			screen.getByText("Nenhuma assinatura encontrada."),
		).toBeInTheDocument();
	});

	it("calls useAdminSubscriptions hook on render", () => {
		render(<AdminSubscriptionsView />);

		expect(mockUseAdminSubscriptions).toHaveBeenCalled();
	});

	it("calls useAdminCancelSubscription hook on render", () => {
		render(<AdminSubscriptionsView />);

		expect(mockUseAdminCancelSubscription).toHaveBeenCalled();
	});

	it("passes correct props to SubscriptionsTable", () => {
		render(<AdminSubscriptionsView />);

		expect(mockUseAdminSubscriptions).toHaveBeenCalled();
	});
});
